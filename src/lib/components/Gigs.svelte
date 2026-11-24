<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { HTML, Outlines } from '@threlte/extras';
	import type { PlanetProps } from '../data/planets';
	import GigRings from './GigRings.svelte';
	import MeshLabel from './MeshLabel.svelte';
	import PlanetFrame from './PlanetFrame.svelte';

	let {
		position,
		focused = false,
		compact = false,
		baseScale = 1,
		onselect
	}: PlanetProps = $props();

	const { size } = useThrelte();
	const radius = 0.7;
	// Keep the surface label clear of the ring that crosses the lower sphere on phones.
	const labelPitch = $derived($size.width <= 700 ? Math.PI / 12 : Math.PI / 5);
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
		<T.Mesh {...bodyEvents} rotation.x={labelPitch}>
			<T.SphereGeometry args={[radius, 96, 64]} />
			<T.MeshStandardMaterial color="#00ff00" toneMapped={false} />
			<Outlines color="black" thickness={0.01} />
			{#if !compact && !focused}
				<MeshLabel
					text="Gigs"
					fontSize={110}
					sphereRadius={radius + 0.002}
					{focused}
					onselect={bodyEvents.onclick}
				/>
			{/if}
		</T.Mesh>
	{/snippet}
</PlanetFrame>

<style>
	.focused-label {
		padding: 0;
		border: 0;
		background: none;
		color: white;
		font-weight: 200;
		font-size: clamp(22px, 3.5vw, 42px);
		line-height: 1;
		cursor: pointer;
	}
</style>
