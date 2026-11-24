<script lang="ts">
	import { T } from '@threlte/core';
	import { HTML } from '@threlte/extras';
	import { CanvasTexture, type Vector3Tuple } from 'three';

	let {
		text,
		position = [0, 0, 0],
		fontSize,
		sphereRadius,
		focused,
		onselect
	}: {
		text: string;
		position?: Vector3Tuple;
		fontSize: number;
		sphereRadius?: number;
		focused: boolean;
		onselect: (event: { stopPropagation(): void }) => void;
	} = $props();

	const textureFontSize = 256;
	const textureHeight = 352;
	let label = $state.raw<{ map: CanvasTexture; widthInEms: number }>();
	// Keep the original scale of 400 CSS pixels per world unit.
	const height = $derived((fontSize * textureHeight) / (400 * textureFontSize));

	$effect(() => {
		const value = text;
		const fontFamily = getComputedStyle(document.body).fontFamily;
		const font = `100 ${textureFontSize}px ${fontFamily}`;
		let active = true;
		let map: CanvasTexture | undefined;

		function drawLabel() {
			if (!active) return;
			const canvas = document.createElement('canvas');
			canvas.height = textureHeight;
			const context = canvas.getContext('2d')!;
			context.font = font;
			const metrics = context.measureText(value);
			canvas.width = Math.ceil(metrics.width) + 8;
			context.font = font;
			context.fillStyle = 'black';
			context.fillRect(0, 0, canvas.width, canvas.height);
			context.fillStyle = 'white';
			context.textAlign = 'center';
			const baseline =
				(textureHeight + metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
			context.fillText(value, canvas.width / 2, baseline);

			map = new CanvasTexture(canvas);
			label = { map, widthInEms: canvas.width / textureFontSize };
		}

		void document.fonts.load(font, value).then(drawLabel, drawLabel);
		return () => {
			active = false;
			map?.dispose();
		};
	});
</script>

{#if label}
	{@const width = (fontSize * label.widthInEms) / 400}
	<T.Mesh name={`label:${text.toLowerCase()}`} {position} raycast={() => undefined}>
		{#if sphereRadius}
			{@const widthAngle = width / sphereRadius}
			{@const heightAngle = height / sphereRadius}
			<T.SphereGeometry
				args={[
					sphereRadius,
					24,
					8,
					(Math.PI - widthAngle) / 2,
					widthAngle,
					(Math.PI - heightAngle) / 2,
					heightAngle
				]}
			/>
		{:else}
			<T.PlaneGeometry args={[width, height]} />
		{/if}
		<T.MeshBasicMaterial alphaMap={label.map} transparent alphaTest={0.02} toneMapped={false} />
	</T.Mesh>
{/if}

<!-- Keep the surface selectable for keyboard and screen reader users. -->
<HTML
	transform
	position={[position[0], position[1], position[2] + (sphereRadius ?? 0)]}
	distanceFactor={1}
	pointerEvents="none"
>
	<button
		type="button"
		aria-label={`View ${text.toLowerCase()}`}
		aria-pressed={focused}
		style:width={`${fontSize * (label?.widthInEms ?? 1)}px`}
		style:height={`${fontSize}px`}
		onclick={onselect}
	></button>
</HTML>

<style>
	button {
		display: block;
		padding: 0;
		border: 0;
		background: none;
		pointer-events: none;
	}

	button:focus-visible {
		outline: 3px solid white;
		outline-offset: 8px;
	}
</style>
