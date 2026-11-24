<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { interactivity } from '@threlte/extras';
	import { onMount } from 'svelte';
	import { cubicInOut } from 'svelte/easing';
	import { prefersReducedMotion, Tween } from 'svelte/motion';
	import { getCameraView, getFocusAngles, type MobileOverview } from '../scene/camera';
	import { getSceneLayout } from '../scene/layout';
	import { planetIds, planets, type PlanetId } from '../data/planets';
	import Releases from './Releases.svelte';
	import About from './About.svelte';
	import Gigs from './Gigs.svelte';
	import Contact from './Contact.svelte';

	let {
		focused = null,
		overview,
		onfocus
	}: {
		focused?: PlanetId | null;
		overview: MobileOverview;
		onfocus?: (section: PlanetId | null) => void;
	} = $props();

	const { size, renderer } = useThrelte();
	let hasSurfaceHit = false;
	let backgroundPress: PointerEvent | undefined;
	// HTML controls handle their own clicks; only canvas events should pick 3D objects.
	const { clickDistanceThreshold } = interactivity({
		target: renderer.domElement,
		filter(hits, { handlers }) {
			// Raycasting also returns decorative children. Only pick the closest registered surface.
			const front = hits.find((hit) => handlers.has(hit.object));
			hasSurfaceHit = front !== undefined;
			return front ? [front] : [];
		}
	});

	function isBackground(target: EventTarget | null) {
		// The canvas has already raycast the event before it bubbles to the window.
		if (target === renderer.domElement) return !hasSurfaceHit;
		// On mobile, the canvas is clipped below the header while focused.
		return target === document.body || target === document.documentElement;
	}

	function handlePointerDown(event: PointerEvent) {
		backgroundPress =
			focused && event.button === 0 && isBackground(event.target) ? event : undefined;
	}

	function handleBackgroundClick(event: MouseEvent) {
		const press = backgroundPress;
		backgroundPress = undefined;
		if (!focused || !press || !isBackground(event.target)) return;

		const distance = Math.round(
			Math.hypot(event.clientX - press.clientX, event.clientY - press.clientY)
		);
		if (distance <= clickDistanceThreshold) onfocus?.(null);
	}

	const layout = $derived(getSceneLayout($size.width, overview.height || $size.height));
	const planetComponents = { releases: Releases, about: About, gigs: Gigs, contact: Contact };
	const focus = new Tween(
		{ x: 0, y: 0, amount: 0, azimuth: 0, elevation: 0, ringView: 0, detailRadius: 2.9 },
		{ duration: 1400, easing: cubicInOut }
	);
	const view = $derived(getCameraView($size.width, $size.height, focus.current, overview));
	let fontsReady = $state(false);
	let ready = $state(false);

	$effect(() => {
		const position = focused ? layout.positions[focused] : [0, 0, 0];
		const angles = focused
			? getFocusAngles(focused, $size.width / Math.max(1, $size.height))
			: { azimuth: 0, elevation: 0 };
		void focus.set(
			{
				x: position[0],
				y: position[1],
				amount: focused ? 1 : 0,
				ringView: focused === 'gigs' ? 1 : 0,
				detailRadius: focused ? Math.max(...planets[focused].bounds) * 1.5 + 0.12 : 2.9,
				...angles
			},
			{ duration: prefersReducedMotion.current ? 0 : 1400 }
		);
	});

	onMount(() => {
		let mounted = true;
		void document.fonts.ready.then(() => {
			if (mounted) fontsReady = true;
		});
		return () => {
			mounted = false;
		};
	});

	$effect(() => {
		if (fontsReady && $size.width > 0 && $size.height > 0) ready = true;
	});
</script>

<svelte:window onpointerdown={handlePointerDown} onclick={handleBackgroundClick} />

<!-- <T.OrthographicCamera makeDefault zoom={view.zoom} position={[0, 0, 10]} /> -->
<T.PerspectiveCamera
	makeDefault
	fov={view.fov}
	near={0.1}
	far={1000}
	position={view.position}
	quaternion={view.quaternion}
/>

<T.AmbientLight intensity={3} />

{#if ready}
	{#each planetIds as id (id)}
		{@const Planet = planetComponents[id]}
		<Planet
			position={layout.positions[id]}
			baseScale={layout.baseScale}
			focused={focused === id}
			compact={focused !== null && focused !== id}
			onselect={() => onfocus?.(id)}
		/>
	{/each}
{/if}
