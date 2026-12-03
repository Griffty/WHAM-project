import { basemapBounds } from './basemap';
import { createAtlasScene } from './atlas-scene';
import { createBasemapCache } from './basemap-cache';
import { regions, project, type JourneyRegion } from './journey';

export interface AtlasController {
	focus(id: string, options?: { immediate?: boolean }): Promise<void>;
	hover(id: string | null): void;
	reset(): Promise<void>;
	zoom(direction: number): void;
	dispose(): void;
}

interface AtlasOptions {
	map: SVGSVGElement;
	layer: HTMLDivElement;
	basemapSource: HTMLImageElement;
	pins: HTMLElement[];
	intro: HTMLElement;
	onHover(id: string | null): void;
	onSelect(id: string): void;
}

type Point = { x: number; y: number };
type View = Point & { scale: number };
type Bounds = Point & { width: number; height: number };
type Gesture = Point & { view: View; distance: number };
interface Motion {
	from: View;
	to: View;
	animations: Animation[];
	finish(): void;
}

const EDGE_PADDING = 8;
const PIN_GAP = 14;
const PIN_OFFSET = 10;
const FOCUS_DURATION = 1800;
const RESET_DURATION = 1400;
const CONTROL_ZOOM_DURATION = 350;
const ZOOM_EASING = 'cubic-bezier(0.65, 0, 0.35, 1)';

function overlaps(a: Bounds, b: Bounds, padding = EDGE_PADDING) {
	return (
		a.x < b.x + b.width + padding &&
		a.x + a.width > b.x - padding &&
		a.y < b.y + b.height + padding &&
		a.y + a.height > b.y - padding
	);
}

function screenPoint([x, y]: readonly [number, number], at: View): Point {
	return { x: at.x + x * at.scale, y: at.y + y * at.scale };
}

/** Own the camera and gestures for a fixed, north-up atlas. Dispose on unmount. */
export async function createAtlas({
	map,
	layer,
	basemapSource,
	pins,
	intro,
	onHover,
	onSelect
}: AtlasOptions): Promise<AtlasController> {
	const viewport = layer.parentElement!;
	const { world, artwork, labels, highlights } = createAtlasScene(map);
	const media = matchMedia('(prefers-reduced-motion: reduce)');
	let width = 1;
	let height = 1;
	let disposed = false;
	let active: string | null = null;
	let view: View = { x: 0, y: 0, scale: 1 };
	let overview: View = { ...view };
	let motion: Motion | null = null;
	let layoutDirty = false;
	const pointers = new Map<number, Point>();
	let gesture: Gesture | null = null;
	let dragged = false;
	const positions = regions.map(region => project(region.position));
	const xs = positions.map(([x]) => x);
	const ys = positions.map(([, y]) => y);
	const regionBounds = {
		minX: Math.min(...xs),
		maxX: Math.max(...xs),
		minY: Math.min(...ys),
		maxY: Math.max(...ys)
	};
	let pinSizes = regions.map(() => ({ width: 180, height: 80 }));
	let fixedOverlays: Bounds[] = [];

	// Labels use cached sizes; animation frames never measure the DOM.
	function labelSide(index: number, at: View) {
		const side = regions[index].labelSide;
		if (!side) return;

		const point = screenPoint(positions[index], at);
		const size = pinSizes[index];
		const box: Bounds = {
			x: side === 'left' ? point.x - PIN_GAP - size.width : point.x + PIN_GAP,
			y: point.y - size.height / 2,
			...size
		};
		if (box.x < EDGE_PADDING || box.x + box.width > width - EDGE_PADDING) return;
		if (fixedOverlays.some(overlay => overlaps(box, overlay))) return;
		return side;
	}

	function pinTransform(index: number, at: View) {
		const { x, y } = screenPoint(positions[index], at);
		const side = labelSide(index, at);
		if (side === 'left') return `translate(${x - PIN_GAP}px,${y}px) translate(-100%,-50%)`;
		if (side === 'right') return `translate(${x + PIN_GAP}px,${y}px) translate(0,-50%)`;
		return `translate(${x}px,${y - PIN_OFFSET}px) translate(-50%,-100%)`;
	}

	function pinBounds(index: number, at: View): Bounds {
		const { x, y } = screenPoint(positions[index], at);
		const size = pinSizes[index];
		const side = labelSide(index, at);
		let left = x - size.width / 2;
		if (side === 'left') left = x - PIN_GAP - size.width;
		if (side === 'right') left = x + PIN_GAP;
		return {
			x: left,
			y: side ? y - size.height / 2 : y - PIN_OFFSET - size.height,
			...size
		};
	}

	function updateLabelVisibility() {
		const cards = positions.map((_, index) => pinBounds(index, view));
		const obstacles = [...cards, ...fixedOverlays];

		for (const { group, bounds } of labels) {
			const box: Bounds = {
				x: view.x + bounds.x * view.scale,
				y: view.y + bounds.y * view.scale,
				width: bounds.width * view.scale,
				height: bounds.height * view.scale
			};
			const outsideViewport =
				box.x < EDGE_PADDING ||
				box.x + box.width > width - EDGE_PADDING ||
				box.y < 12 ||
				box.y + box.height > height - EDGE_PADDING;
			const obscured =
				!active && (outsideViewport || obstacles.some(obstacle => overlaps(box, obstacle)));
			group.style.visibility = obscured ? 'hidden' : 'visible';
		}
	}

	function render(measureLabels = false) {
		world.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.scale})`);
		// Measure at the rendered map scale: sub-pixel font metrics before the
		// overview is fitted are too coarse to use for caption clearance.
		if (measureLabels) {
			labels.forEach(label => {
				label.bounds = label.caption.getBBox();
			});
		}
		pins.forEach((pin, index) => {
			const { x, y } = screenPoint(positions[index], view);
			pin.style.transform = pinTransform(index, view);
			pin.dataset.labelSide = labelSide(index, view) ?? 'above';
			pin.style.visibility =
				x >= -40 && x <= width + 40 && y >= 0 && y <= height + 100 ? 'visible' : 'hidden';
		});
		updateLabelVisibility();
	}

	// Commit the SVG only when motion ends; the browser handles animation frames.
	function stopMotion() {
		if (!motion) return;
		const current = motion;
		// Read the browser's actual animated position once when interrupted.
		// There are no per-frame JS reads or SVG/label writes during a zoom.
		if (!disposed) {
			const transform = getComputedStyle(layer).transform;
			const matrix =
				transform === 'none' ? new DOMMatrixReadOnly() : new DOMMatrixReadOnly(transform);
			view = {
				scale: current.from.scale * matrix.a,
				x: current.from.x * matrix.a + matrix.e,
				y: current.from.y * matrix.a + matrix.f
			};
		}
		motion = null;
		settleMotion(current);
	}

	function settleMotion(current: Motion) {
		if (!disposed) {
			if (layoutDirty) {
				layoutDirty = false;
				measureLayout(viewport.getBoundingClientRect());
			}
			render();
		}
		current.animations.forEach(animation => animation.cancel());
		layer.classList.remove('animating');
		layer.style.willChange = '';
		current.finish();
	}

	function completeMotion() {
		if (!motion) return;
		const current = motion;
		view = { ...current.to };
		motion = null;
		settleMotion(current);
	}

	function animateTo(to: View, duration = RESET_DURATION) {
		stopMotion();
		if (disposed) return Promise.resolve();
		if (media.matches) {
			view = to;
			render();
			return Promise.resolve();
		}
		return new Promise<void>(resolve => {
			const from = { ...view };
			const ratio = to.scale / from.scale;
			const options: KeyframeAnimationOptions = { duration, easing: ZOOM_EASING, fill: 'forwards' };
			layer.classList.add('animating');
			layer.style.willChange = 'transform';
			// Animate an HTML layer so the frozen SVG can be composited as one surface.
			// overflow:visible keeps geography available when zooming back out.
			const animation = layer.animate(
				[
					{ transform: 'translate3d(0,0,0) scale(1)' },
					{
						transform: `translate3d(${to.x - from.x * ratio}px,${to.y - from.y * ratio}px,0) scale(${ratio})`
					}
				],
				options
			);
			const animations = [
				animation,
				...pins.map((pin, i) => {
					pin.style.visibility = 'visible';
					return pin.animate(
						[{ transform: pinTransform(i, from) }, { transform: pinTransform(i, to) }],
						options
					);
				})
			];
			const current = { from, to, animations, finish: resolve };
			motion = current;
			animation.onfinish = () => {
				if (motion === current) completeMotion();
			};
		});
	}

	// Batch layout reads for fitting and collision checks.
	function measureLayout(rect: DOMRect) {
		fixedOverlays = [...viewport.querySelectorAll<HTMLElement>('[data-map-overlay]')]
			.map(element => {
				const box = element.getBoundingClientRect();
				return { x: box.x - rect.x, y: box.y - rect.y, width: box.width, height: box.height };
			})
			.filter(box => box.width > 0 && box.height > 0);
		const mobile = width <= 700;
		const measuredPins = pins.map(pin => ({ width: pin.offsetWidth, height: pin.offsetHeight }));
		pinSizes = measuredPins.map(size => ({
			width: size.width || (mobile ? 130 : 180),
			height: size.height || 80
		}));
		const { minX, maxX, minY, maxY } = regionBounds;
		const top = mobile ? intro.getBoundingClientRect().bottom - rect.top + 10 : 35;
		const left = mobile ? 12 : width * 0.38;
		const right = width - (mobile ? 12 : 70);
		const bottom = height - (mobile ? 85 : 65);
		const pinWidth = Math.max(...measuredPins.map(size => size.width), mobile ? 130 : 180);
		const pinHeight = Math.max(
			...measuredPins.map(size => size.height),
			mobile && innerHeight <= 700 ? 40 : 80
		);
		const horizontalScale = (right - left - pinWidth) / (maxX - minX);
		const verticalScale = (bottom - top - pinHeight) / (maxY - minY);
		const scale = Math.max(6, Math.min(horizontalScale, verticalScale));
		overview = {
			scale,
			x: (left + right) / 2 - ((minX + maxX) / 2) * scale,
			y: (top + pinHeight + bottom) / 2 - ((minY + maxY) / 2) * scale
		};
	}

	function focusedView(region: JourneyRegion): View {
		const [x, y] = project(region.area.center);
		const scale = overview.scale * region.cameraZoom;
		return { scale, x: width / 2 - x * scale, y: height / 2 - y * scale };
	}

	function resize() {
		if (disposed) return;
		const rect = viewport.getBoundingClientRect();
		const nextWidth = Math.max(1, rect.width);
		const nextHeight = Math.max(1, rect.height);
		// Font swaps and hover copy can resize only the intro. They must not
		// complete an in-flight zoom or open its popup ahead of schedule.
		if (motion && nextWidth === width && nextHeight === height) {
			layoutDirty = true;
			return;
		}
		completeMotion();
		width = nextWidth;
		height = nextHeight;
		measureLayout(rect);
		map.setAttribute('viewBox', `0 0 ${width} ${height}`);
		const selected = regions.find(region => region.id === active);
		if (selected) {
			view = focusedView(selected);
		} else {
			view = { ...overview };
		}
		render(true);
	}

	function highlight(id: string | null) {
		for (const [key, area] of highlights) {
			area.setAttribute('fill-opacity', key === (active ?? id) ? '0.24' : '0.04');
			area.setAttribute('stroke-opacity', key === (active ?? id) ? '0.8' : '0.2');
		}
	}

	// Pointer coordinates are relative to the viewport, not the transformed map.
	function eventPoint(event: PointerEvent | WheelEvent): Point {
		const rect = viewport.getBoundingClientRect();
		return { x: event.clientX - rect.left, y: event.clientY - rect.top };
	}

	function samplePointers() {
		const points = [...pointers.values()];
		return {
			x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
			y: points.reduce((sum, point) => sum + point.y, 0) / points.length,
			distance:
				points.length > 1 ? Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y) : 0
		};
	}

	function handlePointerDown(event: PointerEvent) {
		if (active || event.button !== 0) return;
		stopMotion();
		pointers.set(event.pointerId, eventPoint(event));
		gesture = { ...samplePointers(), view: { ...view } };
		if (pointers.size === 1) dragged = false;
		map.setPointerCapture(event.pointerId);
		map.classList.add('dragging');
	}

	function clampScale(scale: number) {
		return Math.max(overview.scale * 0.75, Math.min(overview.scale * 5, scale));
	}

	function constrain() {
		view.x = Math.max(
			basemapBounds.x * view.scale + width * 0.15,
			Math.min(width * 0.85 - basemapBounds.x * view.scale, view.x)
		);
		view.y = Math.max(
			-(basemapBounds.y + basemapBounds.height) * view.scale + height * 0.15,
			Math.min(height * 0.85 - basemapBounds.y * view.scale, view.y)
		);
	}

	function handlePointerMove(event: PointerEvent) {
		if (pointers.has(event.pointerId) && gesture) {
			pointers.set(event.pointerId, eventPoint(event));
			const next = samplePointers();
			if (Math.hypot(next.x - gesture.x, next.y - gesture.y) > 5 || pointers.size > 1) {
				dragged = true;
			}
			const pinchRatio = gesture.distance && next.distance ? next.distance / gesture.distance : 1;
			const scale = clampScale(gesture.view.scale * pinchRatio);
			view = {
				scale,
				x: next.x - ((gesture.x - gesture.view.x) * scale) / gesture.view.scale,
				y: next.y - ((gesture.y - gesture.view.y) * scale) / gesture.view.scale
			};
			constrain();
			render();
		} else if (!active) {
			const id =
				(event.target as Element).closest('[data-region]')?.getAttribute('data-region') ?? null;
			highlight(id);
			onHover(id);
		}
	}

	function handlePointerUp(event: PointerEvent) {
		const tracked = pointers.delete(event.pointerId);
		gesture = pointers.size ? { ...samplePointers(), view: { ...view } } : null;
		if (!pointers.size) map.classList.remove('dragging');
		if (
			tracked &&
			event.type === 'pointerup' &&
			event.button === 0 &&
			!pointers.size &&
			!dragged &&
			!active
		) {
			const id = document
				.elementFromPoint(event.clientX, event.clientY)
				?.closest('[data-region]')
				?.getAttribute('data-region');
			if (id) onSelect(id);
		}
	}

	function zoomAt(factor: number, x: number, y: number, smooth = false) {
		stopMotion();
		const before = { ...view };
		const scale = clampScale(view.scale * factor);
		const ratio = scale / view.scale;
		view = { scale, x: x - (x - view.x) * ratio, y: y - (y - view.y) * ratio };
		constrain();
		if (smooth) {
			const target = { ...view };
			view = before;
			void animateTo(target, CONTROL_ZOOM_DURATION);
		} else {
			render();
		}
	}

	function handleWheel(event: WheelEvent) {
		if (active) return;
		event.preventDefault();
		const { x, y } = eventPoint(event);
		const deltaUnit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1;
		const delta = event.deltaY * deltaUnit;
		zoomAt(Math.exp(-Math.max(-100, Math.min(100, delta)) * 0.003), x, y);
	}

	function handlePointerLeave() {
		if (!pointers.size) {
			highlight(null);
			onHover(null);
		}
	}

	function handleMotionChange() {
		if (media.matches) completeMotion();
	}

	// Fit and cache the scene before exposing the controller to the page.
	const observer = new ResizeObserver(resize);
	observer.observe(map);
	observer.observe(intro);
	resize();
	// Decode the image at the largest region-focus scale before enabling input.
	// In Firefox, changing the scale of an SVG-as-image can otherwise rasterize
	// its paths and repeating patterns for the first time at the zoom's end.
	const pixelScale =
		overview.scale *
		Math.max(...regions.map(region => region.cameraZoom)) *
		Math.min(devicePixelRatio || 1, 2);
	const cachedArtwork = await createBasemapCache(
		basemapSource,
		basemapBounds.width * pixelScale,
		basemapBounds.height * pixelScale
	);
	if (cachedArtwork) artwork.setAttribute('href', cachedArtwork.url);

	map.addEventListener('pointerdown', handlePointerDown);
	map.addEventListener('pointermove', handlePointerMove);
	map.addEventListener('pointerup', handlePointerUp);
	map.addEventListener('pointercancel', handlePointerUp);
	map.addEventListener('lostpointercapture', handlePointerUp);
	map.addEventListener('pointerleave', handlePointerLeave);
	map.addEventListener('wheel', handleWheel, { passive: false });
	media.addEventListener('change', handleMotionChange);

	return {
		focus(id, options = {}) {
			const region = regions.find(r => r.id === id);
			if (!region || disposed) return Promise.resolve();
			active = id;
			highlight(id);
			updateLabelVisibility();
			if (options.immediate) {
				stopMotion();
				view = focusedView(region);
				render();
				return Promise.resolve();
			}
			return animateTo(focusedView(region), FOCUS_DURATION);
		},
		hover: highlight,
		reset() {
			active = null;
			highlight(null);
			return animateTo({ ...overview });
		},
		zoom(direction) {
			if (!active) {
				zoomAt(
					direction > 0 ? 1.25 : 0.8,
					width <= 700 ? width / 2 : width * 0.67,
					height / 2,
					true
				);
			}
		},
		dispose() {
			disposed = true;
			stopMotion();
			observer.disconnect();
			cachedArtwork?.dispose();
			map.removeEventListener('pointerdown', handlePointerDown);
			map.removeEventListener('pointermove', handlePointerMove);
			map.removeEventListener('pointerup', handlePointerUp);
			map.removeEventListener('pointercancel', handlePointerUp);
			map.removeEventListener('lostpointercapture', handlePointerUp);
			map.removeEventListener('pointerleave', handlePointerLeave);
			map.removeEventListener('wheel', handleWheel);
			media.removeEventListener('change', handleMotionChange);
			world.remove();
		}
	};
}
