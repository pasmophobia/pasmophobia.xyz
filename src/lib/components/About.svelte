<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { Edges } from '@threlte/extras';
	import { Quaternion, TetrahedronGeometry, Vector3 } from 'three';
	import type { PlanetProps } from '../data/planets';
	import MeshLabel from './MeshLabel.svelte';
	import PlanetFrame from './PlanetFrame.svelte';
	import AboutTextOrbits from './AboutTextOrbits.svelte';

	let {
		position,
		focused = false,
		compact = false,
		baseScale = 1,
		onselect
	}: PlanetProps = $props();

	const { size } = useThrelte();
	const radius = 0.9;
	// Orient the geometry before Edges reads it: face +Z, tip pointing up.
	const geometry = new TetrahedronGeometry(radius, 0)
		.rotateX(Math.PI / 4)
		.rotateY(Math.atan(1 / Math.sqrt(2)))
		.rotateZ(Math.PI / 2);
	// The geometry's top vertex is tilted away from local Y. Its axis passes
	// through the origin and the opposite face's center in a regular tetrahedron.
	const vertices = geometry.getAttribute('position');
	const apex = new Vector3().fromBufferAttribute(vertices, 0);
	for (let index = 1; index < vertices.count; index++) {
		if (vertices.getY(index) > apex.y) apex.fromBufferAttribute(vertices, index);
	}
	const bodyOrientation = new Quaternion()
		.setFromUnitVectors(apex.normalize(), new Vector3(0, 1, 0))
		.toArray();
</script>

<PlanetFrame
	id="about"
	{position}
	{focused}
	{compact}
	{baseScale}
	showShortcut={false}
	{onselect}
	from="bottom"
	delay={0.65}
	phase={2.1}
	floatAmount={0.04}
	upright
>
	{#snippet children(bodyEvents)}
		<T.Group rotation={[0, -Math.PI / 4, 0]}>
			<T.Group quaternion={bodyOrientation}>
				<T.Mesh {...bodyEvents}>
					<T is={geometry} />
					<T.MeshStandardMaterial color="#ff0000" toneMapped={false} />
					<Edges color="black" />
					<MeshLabel
						text="About"
						position={[0, -0.27, radius / 3 + 0.001]}
						fontSize={$size.width <= 700 ? 100 : 90}
						{focused}
						onselect={bodyEvents.onclick}
					/>
				</T.Mesh>
			</T.Group>
			<AboutTextOrbits />
		</T.Group>
	{/snippet}
</PlanetFrame>
