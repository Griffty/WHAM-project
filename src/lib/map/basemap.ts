// The static HTML export must contain the map itself, not just its URL.
// Force a data URI for both the fallback <img> and the interactive SVG <image>.
// A plain asset import can emit a separate file even with inline JS/CSS enabled.
// Imported assets belong in src/; static/ files are served directly by URL.
export { default as basemap } from '../assets/map/eastern-seas-engraved.svg?inline';

/** The SVG's viewBox in the map's projected coordinates. */
export const basemapBounds = { x: -9.3258, y: -10, width: 18.6515, height: 19 } as const;
