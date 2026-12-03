import { basemap, basemapBounds } from './basemap';
import { mapLabels, project, regions, voyage } from './journey';

interface AtlasLabel {
	group: SVGGElement;
	caption: SVGGElement;
	bounds: DOMRect;
}

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';

function svg<K extends keyof SVGElementTagNameMap>(
	tag: K,
	attributes: Record<string, string | number>,
	parent: SVGElement
) {
	const element = document.createElementNS(SVG_NAMESPACE, tag);
	for (const [name, value] of Object.entries(attributes)) {
		element.setAttribute(name, String(value));
	}
	parent.append(element);
	return element;
}

/** Build the scene once; the controller owns its transforms and visibility. */
export function createAtlasScene(map: SVGSVGElement) {
	const world = svg('g', { class: 'atlas-world' }, map);
	const artwork = svg(
		'image',
		{
			href: basemap,
			...basemapBounds,
			preserveAspectRatio: 'none'
		},
		world
	);
	const labels = addLabels(world);
	addVoyage(world);
	const highlights = addRegions(world);

	return { world, artwork, labels, highlights };
}

function addLabels(world: SVGGElement): AtlasLabel[] {
	return mapLabels.map(item => {
		const [x, y] = project(item.position);
		const water = (item.surface ?? (item.sea ? 'water' : 'land')) === 'water';
		const size = item.fontSize ?? (item.sea ? 0.37 : 0.3);
		const group = svg('g', { 'data-map-label': item.text, 'pointer-events': 'none' }, world);

		if (item.feature) {
			const [featureX, featureY] = project(item.feature);
			svg(
				'line',
				{
					x1: featureX,
					y1: featureY,
					x2: x,
					y2: y - size * 0.95,
					stroke: '#d4c59d',
					'stroke-width': 0.018,
					opacity: 0.65
				},
				group
			);
		}

		const caption = svg('g', {}, group);
		const text = svg(
			'text',
			{
				x,
				y,
				'text-anchor': 'middle',
				'font-family': 'Georgia, serif',
				'font-size': size,
				'letter-spacing': 0.055,
				'font-style': item.sea ? 'italic' : 'normal',
				fill: water ? '#eee3c5' : '#6b5739',
				stroke: water ? '#486d69' : '#e4d2a4',
				'stroke-width': 0.055,
				'stroke-linejoin': 'round',
				'paint-order': 'stroke fill',
				opacity: 0.94
			},
			caption
		);
		if (item.rotation) {
			text.setAttribute('transform', `rotate(${(item.rotation * 180) / Math.PI},${x},${y})`);
		}

		const lines = item.lines;
		if (lines) {
			lines.forEach((line, index) => {
				svg(
					'tspan',
					{
						x,
						y: y + (index - (lines.length - 1) / 2) * size * 1.35
					},
					text
				).textContent = line;
			});
		} else {
			text.textContent = item.text;
		}

		return { group, caption, bounds: new DOMRect() };
	});
}

function addVoyage(world: SVGGElement) {
	const path = voyage
		.map((coordinate, index) => `${index ? 'L' : 'M'}${project(coordinate).join(',')}`)
		.join(' ');

	svg(
		'path',
		{
			d: path,
			fill: 'none',
			stroke: '#344b49',
			'stroke-width': 4,
			opacity: 0.5,
			'vector-effect': 'non-scaling-stroke'
		},
		world
	);
	svg(
		'path',
		{
			d: path,
			class: 'voyage-line',
			fill: 'none',
			stroke: '#f8d59a',
			'stroke-width': 1.6,
			'stroke-dasharray': '4 6',
			'vector-effect': 'non-scaling-stroke'
		},
		world
	);
}

function addRegions(world: SVGGElement) {
	const highlights = new Map<string, SVGEllipseElement>();
	for (const region of regions) {
		const [cx, cy] = project(region.area.center);
		const area = svg(
			'ellipse',
			{
				cx,
				cy,
				rx: region.area.radius[0] * Math.cos((39 * Math.PI) / 180),
				ry: region.area.radius[1],
				class: 'atlas-region',
				'data-region': region.id,
				fill: '#edbd75',
				'fill-opacity': 0.04,
				stroke: '#e3ba7e',
				'stroke-opacity': 0.2,
				'stroke-width': 1,
				'vector-effect': 'non-scaling-stroke'
			},
			world
		);
		highlights.set(region.id, area);

		const [x, y] = project(region.position);
		svg(
			'circle',
			{
				cx: x,
				cy: y,
				r: 0.2,
				fill: '#edd4a1',
				stroke: '#8b623b',
				'stroke-width': 0.04,
				'pointer-events': 'none'
			},
			world
		);
		svg(
			'circle',
			{
				cx: x,
				cy: y,
				r: 0.075,
				fill: '#a35332',
				'pointer-events': 'none'
			},
			world
		);
	}
	return highlights;
}
