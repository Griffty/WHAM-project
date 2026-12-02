import type { RouteId } from '$app/types';

export type Coordinate = readonly [longitude: number, latitude: number];

export interface JourneyRegion {
	id: string;
	/** Rename these two fields to change the map and itinerary labels. */
	label: string;
	subtitle: string;
	description: string;
	route: RouteId;
	position: Coordinate;
	/** Approximate selectable area, not a historical political boundary. */
	area: { center: Coordinate; radius: readonly [longitude: number, latitude: number] };
	cameraZoom: number;
	/** Place a label beside its marker when neighboring labels are close. */
	labelSide?: 'left' | 'right';
}

// The array order is the journey order. Page URLs are resolved by pageUrl().
export const regions: readonly JourneyRegion[] = [
	{
		id: 'cyprus',
		label: 'Cyprus',
		subtitle: 'The island crossing',
		labelSide: 'right',
		description:
			'Begin on Cyprus, where coastal settlements connected the island to the wider Roman world.',
		route: '/cyprus',
		position: [33.7, 34.95],
		area: { center: [33.2, 35.1], radius: [1.5, 0.75] },
		cameraZoom: 2.5
	},
	{
		id: 'turkey-a',
		label: 'Turkey A',
		subtitle: 'Southwestern Anatolia',
		labelSide: 'left',
		description:
			'Follow the southern coast of Anatolia, through the harbors and landscapes of Lycia and Caria.',
		route: '/turkey-a',
		position: [29.3, 36.3],
		area: { center: [28.9, 37], radius: [2.1, 1.25] },
		cameraZoom: 2.1
	},
	{
		id: 'turkey-b',
		label: 'Turkey B',
		subtitle: 'Northwestern Anatolia',
		labelSide: 'left',
		description:
			'Turn north along the Aegean coast toward the straits that connect two ancient seas.',
		route: '/turkey-b',
		position: [26.2, 39.9],
		area: { center: [27.5, 39.8], radius: [2, 1.6] },
		cameraZoom: 2.1
	},
	{
		id: 'black-sea',
		label: 'Black Sea',
		subtitle: 'The coast of southern Ukraine',
		labelSide: 'left',
		description:
			'Cross the Pontus Euxinus to Olbia and the northern coastal cities of present-day Ukraine.',
		route: '/black-sea',
		position: [31.9, 46.7],
		area: { center: [31.3, 46.3], radius: [2, 0.9] },
		cameraZoom: 2.3
	}
];

// An illustrative voyage, not a reconstruction of a documented Roman itinerary.
// Intermediate points keep the voyage offshore and lead through both Turkish straits.
export const voyage: readonly Coordinate[] = [
	[33.7, 34.95],
	[33.9, 34.5],
	[32.6, 34.3],
	[31.4, 34.5],
	[30.1, 35.1],
	[29.3, 36.3],
	[29.25, 36.15],
	[28.09, 36.51],
	[27.81, 36.51],
	[27.35, 36.67],
	[27.34, 36.73],
	[27.37, 36.87],
	[27.3, 36.94],
	[27.25, 36.95],
	[26.57, 37.69],
	[26.22, 38.27],
	[26.25, 38.42],
	[26.31, 38.49],
	[25.97, 39.01],
	[25.82, 39.17],
	[25.85, 39.37],
	[26.1, 39.8],
	[26.1, 39.9],
	[26.2, 39.9],
	[26.1, 39.95],
	[26.05, 39.99],
	[26.254, 40.074],
	[26.382, 40.156],
	[26.412, 40.202],
	[26.98, 40.55],
	[27.1, 40.56],
	[27.3, 40.63],
	[27.7, 40.72],
	[28.73, 40.868],
	[28.95, 40.9],
	[29.008, 41.032],
	[29.068, 41.092],
	[29.071, 41.134],
	[29.069, 41.152],
	[29.069, 41.154],
	[29.2, 41.35],
	[29.3, 41.8],
	[29.7, 42.8],
	[30.4, 44],
	[31, 45.3],
	[31.45, 46.3],
	[31.506, 46.592],
	[31.896, 46.626],
	[31.95, 46.65],
	[31.9, 46.7]
];

export interface MapLabel {
	text: string;
	position: Coordinate;
	width: number;
	sea?: boolean;
	rotation?: number;
	fontSize?: number;
	lines?: readonly string[];
	/** Offshore island captions use water-colored ink/halo and a short leader. */
	surface?: 'land' | 'water';
	feature?: Coordinate;
}

export const mapLabels: readonly MapLabel[] = [
	{ text: 'PONTUS EUXINUS', position: [34.1, 43.2], width: 4.5, sea: true },
	{ text: 'MARE INTERNUM', position: [30.3, 33.2], width: 5.5, sea: true },
	{
		text: 'MARE AEGAEUM',
		position: [25.05, 38.05],
		width: 3.7,
		sea: true,
		fontSize: 0.27,
		lines: ['MARE', 'AEGAEUM']
	},
	{ text: 'ASIA MINOR', position: [32.1, 39.1], width: 4.5 },
	{ text: 'THRACIA', position: [26.0, 41.65], width: 2.6 },
	{
		text: 'TAURICA',
		position: [36.4, 45.95],
		width: 2.5,
		fontSize: 0.27,
		surface: 'water',
		feature: [35.4, 45.3]
	},
	{ text: 'CRETA', position: [25.0, 34.6], width: 1.7, surface: 'water', feature: [24.8, 35.15] },
	{ text: 'RHODUS', position: [28.0, 34.65], width: 1.3, surface: 'water', feature: [27.95, 36.15] }
];

export const mapBounds = { west: 18, east: 42, south: 30, north: 49 };
export function project([longitude, latitude]: Coordinate): [number, number] {
	return [(longitude - 30) * Math.cos((39 * Math.PI) / 180), 39 - latitude];
}
