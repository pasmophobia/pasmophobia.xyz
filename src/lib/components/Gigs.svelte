<script lang="ts">
	import { T } from '@threlte/core';
	import { HTML, Outlines } from '@threlte/extras';
	import { onMount } from 'svelte';
	import type { PlanetProps } from '../data/planets';
	import PlanetFrame from './PlanetFrame.svelte';
	import GigRings from './GigRings.svelte';

	let {
		position,
		focused = false,
		compact = false,
		baseScale = 1,
		onselect
	}: PlanetProps = $props();

	const radius = 0.7;
	const labelRadius = radius + 0.002;
	const label = 'Gigs';
	const letters = Array.from(label);
	let letterElements = $state<HTMLElement[]>([]);
	let angles = $state(letters.map((_, index) => (index - (letters.length - 1) / 2) * 0.2));

	onMount(() => {
		let mounted = true;
		const measureLetters = () => {
			if (!mounted) return;
			// HTML's distanceFactor=1 maps 400 CSS pixels to one world unit.
			const widths = letterElements.map((element) => element.offsetWidth / 400);
			let offset = -widths.reduce((total, width) => total + width, 0) / 2;
			angles = widths.map((width) => {
				const angle = (offset + width / 2) / labelRadius;
				offset += width;
				return angle;
			});
		};
		void document.fonts.load('100 110px "Noto Sans"', label).then(measureLetters, measureLetters);
		return () => {
			mounted = false;
		};
	});
</script>

<PlanetFrame
	id="gigs"
	{position}
	{focused}
	{compact}
	{baseScale}
	{onselect}
	rotation={[0, -Math.PI / 16, 0]}
	from="right"
	delay={0.4}
	phase={3.7}
>
	{#snippet children(bodyEvents)}
		<GigRings {focused} {onselect} />
		{#if focused}
			<HTML center>
				<button
					class="focused-label"
					type="button"
					aria-label="View gigs"
					aria-pressed="true"
					onclick={onselect}>Gigs</button
				>
			</HTML>
		{/if}
		<T.Mesh {...bodyEvents} rotation.x={Math.PI / 5}>
			<T.SphereGeometry args={[radius, 96, 64]} />
			<T.MeshStandardMaterial color="#00ff00" toneMapped={false} />
			<Outlines color="black" thickness={0.01} />
			{#each letters as letter, index (index)}
				<HTML
					transform
					position={[
						Math.sin(angles[index]) * labelRadius,
						0,
						Math.cos(angles[index]) * labelRadius
					]}
					rotation.y={angles[index]}
					distanceFactor={1}
					pointerEvents={!compact && !focused ? 'auto' : 'none'}
				>
					<svelte:element
						this={index === 0 ? 'button' : 'span'}
						bind:this={letterElements[index]}
						class="label-letter"
						type={index === 0 ? 'button' : undefined}
						style:visibility={compact || focused ? 'hidden' : 'visible'}
						aria-label={index === 0 ? 'View gigs' : undefined}
						aria-pressed={index === 0 ? focused : undefined}
						aria-hidden={compact || focused || index > 0 ? true : undefined}
						tabindex={index === 0 ? (compact || focused ? -1 : 0) : undefined}
						{...bodyEvents}>{letter}</svelte:element
					>
				</HTML>
			{/each}
		</T.Mesh>
	{/snippet}
</PlanetFrame>

<style>
	.focused-label {
		padding: 0;
		border: 0;
		background: none;
		color: white;
		font-weight: 100;
		font-size: clamp(22px, 3.5vw, 42px);
		line-height: 1;
		cursor: pointer;
	}
	.label-letter {
		display: block;
		padding: 0;
		border: 0;
		background: none;
		color: white;
		cursor: pointer;
		font-weight: 100;
		font-size: 110px;
		line-height: 1;
		white-space: nowrap;
		user-select: none;
	}
</style>
