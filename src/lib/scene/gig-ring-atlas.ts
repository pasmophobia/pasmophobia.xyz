import { CanvasTexture, SRGBColorSpace } from 'three';

const glyphSize = 64;
// Leave a gutter around the 1.36 em tall quads for mipmap filtering.
const cellSize = 112;

export function createGigRingAtlas(characters: string[], font: string, anisotropy: number) {
	const columns = Math.ceil(Math.sqrt(characters.length * 2));
	const rows = Math.ceil(characters.length / columns);
	const canvas = document.createElement('canvas');
	canvas.width = columns * cellSize;
	canvas.height = 2 * rows * cellSize;
	const context = canvas.getContext('2d')!;
	context.textAlign = 'center';
	context.textBaseline = 'middle';
	context.fillStyle = 'white';

	const glyphs = new Map<string, { x: number; y: number; advance: number }>();
	context.font = `400 ${glyphSize}px ${font}`;
	for (const [index, character] of characters.entries()) {
		const x = ((index % columns) + 0.5) * cellSize;
		const y = (Math.floor(index / columns) + 0.5) * cellSize;
		const advance = context.measureText(character).width / glyphSize;
		glyphs.set(character, { x, y, advance });
		context.fillText(character, x, y);
	}
	context.font = `700 ${glyphSize}px ${font}`;
	for (const [character, { x, y }] of glyphs) {
		context.fillText(character, x, y + canvas.height / 2);
	}

	// Both weights share the same GPU texture. Only the UV offset changes on hover.
	const regular = new CanvasTexture(canvas);
	regular.colorSpace = SRGBColorSpace;
	regular.anisotropy = Math.min(8, anisotropy);
	const bold = regular.clone();
	bold.offset.y = -0.5;

	return { regular, bold, glyphs, glyphSize, width: canvas.width, height: canvas.height };
}

export type GigRingAtlas = ReturnType<typeof createGigRingAtlas>;
