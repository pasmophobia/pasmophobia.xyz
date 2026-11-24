<script lang="ts">
	import { T } from '@threlte/core';
	import { Edges } from '@threlte/extras';
	import type { PlanetProps } from '../data/planets';
	import MeshLabel from './MeshLabel.svelte';
	import PlanetFrame from './PlanetFrame.svelte';
	import ReleaseSatellites from './ReleaseSatellites.svelte';

	let {
		position,
		focused = false,
		compact = false,
		baseScale = 1,
		onselect
	}: PlanetProps = $props();
</script>

<PlanetFrame
	id="releases"
	{position}
	{focused}
	{compact}
	{baseScale}
	showShortcut={false}
	{onselect}
	from="left"
	delay={0.15}
	phase={0.4}
>
	{#snippet children(bodyEvents)}
		<T.Mesh {...bodyEvents} rotation.x={Math.PI / 16} rotation.y={-Math.PI / 16}>
			<T.BoxGeometry args={[1, 1, 1]} />
			<T.MeshStandardMaterial color="#0000ff" toneMapped={false} />
			<!-- Decorative lines must not intercept clicks on the surrounding covers. -->
			<Edges color="black" raycast={() => undefined} />
			<MeshLabel
				text="Releases"
				position={[0, -0.35, 0.501]}
				fontSize={90}
				{focused}
				onselect={bodyEvents.onclick}
			/>
		</T.Mesh>
		<ReleaseSatellites {focused} {onselect} />
	{/snippet}
</PlanetFrame>
