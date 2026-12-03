export interface BasemapCache {
	url: string;
	dispose(): void;
}

const MAX_TEXTURE_EDGE = 4096;
const MAX_TEXTURE_PIXELS = 8_000_000;

/** Rasterize the decorative SVG once, rather than at every new camera scale. */
export async function createBasemapCache(
	source: HTMLImageElement,
	pixelWidth: number,
	pixelHeight: number
): Promise<BasemapCache | null> {
	let url: string | undefined;
	const canvas = document.createElement('canvas');
	try {
		// Bound both texture dimensions and memory on large/high-DPI screens.
		const ratio = Math.min(
			1,
			MAX_TEXTURE_EDGE / pixelWidth,
			MAX_TEXTURE_EDGE / pixelHeight,
			Math.sqrt(MAX_TEXTURE_PIXELS / (pixelWidth * pixelHeight))
		);
		canvas.width = Math.max(1, Math.floor(pixelWidth * ratio));
		canvas.height = Math.max(1, Math.floor(pixelHeight * ratio));
		const context = canvas.getContext('2d');
		if (!context) return null;
		context.drawImage(source, 0, 0, canvas.width, canvas.height);
		const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
		if (!blob) return null;
		url = URL.createObjectURL(blob);
		const image = new Image();
		image.src = url;
		await image.decode();
		const decodedUrl = url;
		return {
			url: decodedUrl,
			dispose() {
				image.src = '';
				URL.revokeObjectURL(decodedUrl);
			}
		};
	} catch {
		if (url) URL.revokeObjectURL(url);
		// Canvas/image decoding may be unavailable; retain the original SVG.
		return null;
	} finally {
		canvas.width = canvas.height = 1;
	}
}
