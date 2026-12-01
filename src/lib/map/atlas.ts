import { asset } from '$app/paths';
import { regions, voyage, mapLabels, project } from './journey';

export interface AtlasController {
	focus(id: string): Promise<void>;
	hover(id: string | null): void;
	reset(): void;
	zoom(direction: number): void;
	dispose(): void;
}
interface AtlasOptions {
	map: SVGSVGElement;
	layer: HTMLDivElement;
	pins: HTMLElement[];
	intro: HTMLElement;
	onHover(id: string | null): void;
	onSelect(id: string): void;
}
type View = { x: number; y: number; scale: number };
const ns = 'http://www.w3.org/2000/svg';
const basemap = asset('/images/map/eastern-seas-engraved.svg');

/** A fixed, north-up SVG atlas. Only translation and uniform scaling are applied. */
export function createAtlas({ map, layer, pins, intro, onHover, onSelect }: AtlasOptions): AtlasController {
	const viewport = layer.parentElement!;
	function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, parent: SVGElement) {
		const node = document.createElementNS(ns, tag);
		for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
		parent.append(node);
		return node;
	}
	const world = svg('g', { class: 'atlas-world' }, map);
	svg('image', { href: basemap, x: -9.3258, y: -10, width: 18.6515, height: 19, preserveAspectRatio: 'none' }, world);
	const labels: { group: SVGGElement; caption: SVGGElement; bounds: DOMRect }[] = [];
	for (const item of mapLabels) {
		const [x, y] = project(item.position);
		const water = (item.surface ?? (item.sea ? 'water' : 'land')) === 'water';
		const size = item.fontSize ?? (item.sea ? 0.37 : 0.3);
		const group = svg('g', { 'data-map-label': item.text, 'pointer-events': 'none' }, world);
		if (item.feature) {
			const [fx, fy] = project(item.feature);
			svg('line', { x1: fx, y1: fy, x2: x, y2: y - size * 0.95, stroke: '#d4c59d', 'stroke-width': 0.018, opacity: 0.65 }, group);
		}
		const caption = svg('g', {}, group);
		const text = svg('text', { x, y, 'text-anchor': 'middle', 'font-family': 'Georgia, serif', 'font-size': size, 'letter-spacing': 0.055, 'font-style': item.sea ? 'italic' : 'normal', fill: water ? '#eee3c5' : '#6b5739', stroke: water ? '#486d69' : '#e4d2a4', 'stroke-width': 0.055, 'stroke-linejoin': 'round', 'paint-order': 'stroke fill', opacity: 0.94 }, caption);
		if (item.rotation) text.setAttribute('transform', `rotate(${item.rotation * 180 / Math.PI},${x},${y})`);
		if (item.lines) {
			item.lines.forEach((line, i) => {
				svg('tspan', { x, y: y + (i - (item.lines!.length - 1) / 2) * size * 1.35 }, text).textContent = line;
			});
		} else text.textContent = item.text;
		labels.push({ group, caption, bounds: new DOMRect() });
	}
	const path = voyage.map((coordinate, i) => `${i ? 'L' : 'M'}${project(coordinate).join(',')}`).join(' ');
	svg('path', { d: path, fill: 'none', stroke: '#344b49', 'stroke-width': 4, opacity: 0.5, 'vector-effect': 'non-scaling-stroke' }, world);
	svg('path', { d: path, class: 'voyage-line', fill: 'none', stroke: '#f8d59a', 'stroke-width': 1.6, 'stroke-dasharray': '4 6', 'vector-effect': 'non-scaling-stroke' }, world);
	const highlights = new Map<string, SVGEllipseElement>();
	for (const region of regions) {
		const [cx, cy] = project(region.area.center);
		const area = svg('ellipse', { cx, cy, rx: region.area.radius[0] * Math.cos(39 * Math.PI / 180), ry: region.area.radius[1], class: 'atlas-region', 'data-region': region.id, fill: '#edbd75', 'fill-opacity': 0.04, stroke: '#e3ba7e', 'stroke-opacity': 0.2, 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke' }, world);
		highlights.set(region.id, area);
		const [x, y] = project(region.position);
		svg('circle', { cx: x, cy: y, r: 0.2, fill: '#edd4a1', stroke: '#8b623b', 'stroke-width': 0.04, 'pointer-events': 'none' }, world);
		svg('circle', { cx: x, cy: y, r: 0.075, fill: '#a35332', 'pointer-events': 'none' }, world);
	}
	const media = matchMedia('(prefers-reduced-motion: reduce)');
	let width = 1, height = 1, disposed = false, active: string | null = null;
	let view: View = { x: 0, y: 0, scale: 1 };
	let overview: View = { ...view };
	let motion: { from: View; to: View; animations: Animation[]; finish(): void } | null = null;
	const pointers = new Map<number, { x: number; y: number }>();
	let gesture: { view: View; x: number; y: number; distance: number } | null = null;
	let dragged = false;
	const positions = regions.map(region => project(region.position));
	let pinSizes = regions.map(() => ({ width: 180, height: 80 }));
	let fixedOverlays: { x: number; y: number; w: number; h: number }[] = [];
	function labelSide(index: number, at: View) {
		const side = regions[index].labelSide;
		if (!side) return;
		const px = at.x + positions[index][0] * at.scale;
		const { width: w, height: h } = pinSizes[index];
		const x = side === 'left' ? px - 14 - w : px + 14;
		const y = at.y + positions[index][1] * at.scale - h / 2;
		if (x < 8 || x + w > width - 8) return;
		if (fixedOverlays.some(box => x < box.x + box.w + 8 && x + w > box.x - 8 && y < box.y + box.h + 8 && y + h > box.y - 8)) return;
		return side;
	}
	function pinTransform(index: number, at: View) {
		const [x, y] = positions[index];
		const px = at.x + x * at.scale, py = at.y + y * at.scale;
		const side = labelSide(index, at);
		if (side === 'left') return `translate(${px - 14}px,${py}px) translate(-100%,-50%)`;
		if (side === 'right') return `translate(${px + 14}px,${py}px) translate(0,-50%)`;
		return `translate(${px}px,${py - 10}px) translate(-50%,-100%)`;
	}
	function updateLabelVisibility() {
		// Cached text and card sizes keep collision checks free of layout reads.
		// Run only on input/settled views, never on animation frames.
		const cards = positions.map(([x, y], i) => {
			const px = view.x + x * view.scale, py = view.y + y * view.scale;
			const { width: w, height: h } = pinSizes[i];
			const side = labelSide(i, view);
			return { x: side === 'left' ? px - 14 - w : side === 'right' ? px + 14 : px - w / 2, y: side ? py - h / 2 : py - 10 - h, w, h };
		});
		const obstacles = [...cards, ...fixedOverlays];
		for (const { group, bounds: b } of labels) {
			const x = view.x + b.x * view.scale, y = view.y + b.y * view.scale;
			const w = b.width * view.scale, h = b.height * view.scale;
			const obscured = !active && (x < 8 || x + w > width - 8 || y < 12 || y + h > height - 8 || obstacles.some(card => x < card.x + card.w + 8 && x + w > card.x - 8 && y < card.y + card.h + 8 && y + h > card.y - 8));
			group.style.visibility = obscured ? 'hidden' : 'visible';
		}
	}
	function render(measureLabels = false) {
		world.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.scale})`);
		// Measure at the rendered map scale: sub-pixel font metrics before the
		// overview is fitted are too coarse to use for caption clearance.
		if (measureLabels) labels.forEach(label => { label.bounds = label.caption.getBBox(); });
		regions.forEach((region, i) => {
			const [x, y] = positions[i];
			const px = view.x + x * view.scale, py = view.y + y * view.scale;
			pins[i].style.transform = pinTransform(i, view);
			pins[i].dataset.labelSide = labelSide(i, view) ?? 'above';
			pins[i].style.visibility = px >= -40 && px <= width + 40 && py >= 0 && py <= height + 100 ? 'visible' : 'hidden';
		});
		updateLabelVisibility();
	}
	function stop() {
		if (!motion) return;
		const current = motion;
		// Read the browser's actual animated position once when interrupted.
		// There are no per-frame JS reads or SVG/label writes during a zoom.
		if (!disposed) {
			const transform = getComputedStyle(layer).transform;
			const matrix = transform === 'none' ? new DOMMatrixReadOnly() : new DOMMatrixReadOnly(transform);
			view = { scale: current.from.scale * matrix.a, x: current.from.x * matrix.a + matrix.e, y: current.from.y * matrix.a + matrix.f };
		}
		motion = null;
		settle(current);
	}
	function settle(current: NonNullable<typeof motion>) {
		if (!disposed) render();
		current.animations.forEach(animation => animation.cancel());
		layer.classList.remove('animating');
		layer.style.willChange = '';
		current.finish();
	}
	function complete() {
		if (!motion) return;
		const current = motion;
		view = { ...current.to };
		motion = null;
		settle(current);
	}
	function animate(to: View, duration = 1400) {
		stop();
		if (disposed) return Promise.resolve();
		if (media.matches) { view = to; render(); return Promise.resolve(); }
		return new Promise<void>(resolve => {
			const from = { ...view }, ratio = to.scale / from.scale;
			const options: KeyframeAnimationOptions = { duration, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' };
			layer.classList.add('animating');
			layer.style.willChange = 'transform';
			// Animate an HTML layer so the frozen SVG can be composited as one surface.
			// overflow:visible keeps geography available when zooming back out.
			const animation = layer.animate([
				{ transform: 'translate3d(0,0,0) scale(1)' },
				{ transform: `translate3d(${to.x - from.x * ratio}px,${to.y - from.y * ratio}px,0) scale(${ratio})` }
			], options);
			const animations = [animation, ...pins.map((pin, i) => {
				pin.style.visibility = 'visible';
				return pin.animate([{ transform: pinTransform(i, from) }, { transform: pinTransform(i, to) }], options);
			})];
			const current = { from, to, animations, finish: resolve };
			motion = current;
			animation.onfinish = () => { if (motion === current) complete(); };
		});
	}
	function resize() {
		complete();
		const rect = viewport.getBoundingClientRect();
		width = Math.max(1, rect.width); height = Math.max(1, rect.height);
		fixedOverlays = [...viewport.querySelectorAll<HTMLElement>('[data-map-overlay]')].map(element => {
			const box = element.getBoundingClientRect();
			return { x: box.x - rect.x, y: box.y - rect.y, w: box.width, h: box.height };
		}).filter(box => box.w > 0 && box.h > 0);
		map.setAttribute('viewBox', `0 0 ${width} ${height}`);
		const mobile = width <= 700;
		pinSizes = pins.map(pin => ({ width: pin.offsetWidth || (mobile ? 130 : 180), height: pin.offsetHeight || 80 }));
		const points = regions.map(r => project(r.position));
		const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
		const top = mobile ? intro.getBoundingClientRect().bottom - rect.top + 10 : 35;
		const left = mobile ? 12 : width * 0.38, right = width - (mobile ? 12 : 70);
		const bottom = height - (mobile ? 85 : 65);
		const pinWidth = Math.max(...pins.map(p => p.offsetWidth), mobile ? 130 : 180);
		const pinHeight = Math.max(...pins.map(p => p.offsetHeight), mobile && innerHeight <= 700 ? 40 : 80);
		const scale = Math.max(6, Math.min((right - left - pinWidth) / (Math.max(...xs) - Math.min(...xs)), (bottom - top - pinHeight) / (Math.max(...ys) - Math.min(...ys))));
		overview = { scale, x: (left + right) / 2 - (Math.min(...xs) + Math.max(...xs)) / 2 * scale, y: (top + pinHeight + bottom) / 2 - (Math.min(...ys) + Math.max(...ys)) / 2 * scale };
		const selected = regions.find(region => region.id === active);
		if (selected) {
			const [x, y] = project(selected.area.center), scale = overview.scale * selected.cameraZoom;
			view = { scale, x: width / 2 - x * scale, y: height / 2 - y * scale };
		} else view = { ...overview };
		render(true);
	}
	const observer = new ResizeObserver(resize);
	observer.observe(map);
	observer.observe(intro);
	resize();
	function highlight(id: string | null) {
		for (const [key, area] of highlights) {
			area.setAttribute('fill-opacity', key === (active ?? id) ? '0.24' : '0.04');
			area.setAttribute('stroke-opacity', key === (active ?? id) ? '0.8' : '0.2');
		}
	}
	function point(event: PointerEvent | WheelEvent) { const r = viewport.getBoundingClientRect(); return { x: event.clientX - r.left, y: event.clientY - r.top }; }
	function sample() {
		const p = [...pointers.values()];
		return { x: p.reduce((s, v) => s + v.x, 0) / p.length, y: p.reduce((s, v) => s + v.y, 0) / p.length, distance: p.length > 1 ? Math.hypot(p[1].x - p[0].x, p[1].y - p[0].y) : 0 };
	}
	function down(event: PointerEvent) {
		if (active || event.button !== 0) return;
		stop();
		pointers.set(event.pointerId, point(event));
		gesture = { ...sample(), view: { ...view } };
		if (pointers.size === 1) dragged = false;
		map.setPointerCapture(event.pointerId);
		map.classList.add('dragging');
	}
	function clampScale(scale: number) { return Math.max(overview.scale * 0.75, Math.min(overview.scale * 5, scale)); }
	function constrain() {
		view.x = Math.max(-9.3258 * view.scale + width * 0.15, Math.min(width * 0.85 + 9.3258 * view.scale, view.x));
		view.y = Math.max(-9 * view.scale + height * 0.15, Math.min(height * 0.85 + 10 * view.scale, view.y));
	}
	function move(event: PointerEvent) {
		if (pointers.has(event.pointerId) && gesture) {
			pointers.set(event.pointerId, point(event));
			const next = sample();
			if (Math.hypot(next.x - gesture.x, next.y - gesture.y) > 5 || pointers.size > 1) dragged = true;
			const scale = clampScale(gesture.view.scale * (gesture.distance && next.distance ? next.distance / gesture.distance : 1));
			view = { scale, x: next.x - (gesture.x - gesture.view.x) * scale / gesture.view.scale, y: next.y - (gesture.y - gesture.view.y) * scale / gesture.view.scale };
			constrain(); render();
		} else if (!active) {
			const id = (event.target as Element).closest('[data-region]')?.getAttribute('data-region') ?? null;
			highlight(id); onHover(id);
		}
	}
	function up(event: PointerEvent) {
		const tracked = pointers.delete(event.pointerId);
		gesture = pointers.size ? { ...sample(), view: { ...view } } : null;
		if (!pointers.size) map.classList.remove('dragging');
		if (tracked && event.type === 'pointerup' && event.button === 0 && !pointers.size && !dragged && !active) {
			const id = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-region]')?.getAttribute('data-region');
			if (id) onSelect(id);
		}
	}
	function zoomAt(factor: number, x: number, y: number, smooth = false) {
		stop();
		const before = { ...view };
		const scale = clampScale(view.scale * factor), ratio = scale / view.scale;
		view = { scale, x: x - (x - view.x) * ratio, y: y - (y - view.y) * ratio };
		constrain();
		if (smooth) { const target = { ...view }; view = before; void animate(target, 350); }
		else render();
	}
	function wheel(event: WheelEvent) {
		if (active) return;
		event.preventDefault();
		const p = point(event), delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1);
		zoomAt(Math.exp(-Math.max(-100, Math.min(100, delta)) * 0.003), p.x, p.y);
	}
	function leave() { if (!pointers.size) { highlight(null); onHover(null); } }
	function motionChange() { if (media.matches) complete(); }
	map.addEventListener('pointerdown', down);
	map.addEventListener('pointermove', move);
	map.addEventListener('pointerup', up);
	map.addEventListener('pointercancel', up);
	map.addEventListener('lostpointercapture', up);
	map.addEventListener('pointerleave', leave);
	map.addEventListener('wheel', wheel, { passive: false });
	media.addEventListener('change', motionChange);
	return {
		focus(id) {
			const region = regions.find(r => r.id === id);
			if (!region || disposed) return Promise.resolve();
			active = id; highlight(id);
			updateLabelVisibility();
			const [x, y] = project(region.area.center), scale = overview.scale * region.cameraZoom;
			return animate({ scale, x: width / 2 - x * scale, y: height / 2 - y * scale }, 1800);
		},
		hover: highlight,
		reset() { active = null; highlight(null); void animate({ ...overview }); },
		zoom(direction) { if (!active) zoomAt(direction > 0 ? 1.25 : 0.8, width <= 700 ? width / 2 : width * 0.67, height / 2, true); },
		dispose() {
			disposed = true; stop(); observer.disconnect();
			map.removeEventListener('pointerdown', down); map.removeEventListener('pointermove', move);
			map.removeEventListener('pointerup', up); map.removeEventListener('pointercancel', up);
			map.removeEventListener('lostpointercapture', up); map.removeEventListener('pointerleave', leave);
			map.removeEventListener('wheel', wheel);
			media.removeEventListener('change', motionChange); world.remove();
		}
	};
}
