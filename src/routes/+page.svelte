<script lang="ts">
	import { Canvas } from '@threlte/core';
	import { devicePixelRatio, scrollY } from 'svelte/reactivity/window';
	import Scene from '#lib/components/Scene.svelte';
	import { createRenderer } from '#lib/scene/renderer.ts';
	import type { PlanetId } from '#lib/data/planets.ts';

	const supersamplingScale = 2;
	let focused = $state<PlanetId | null>(null);
	let overviewHeight = $state(0);
	let scrollAreaHeight = $state(0);
	const overview = {
		get height() {
			return overviewHeight;
		},
		get top() {
			return scrollAreaHeight - overviewHeight;
		},
		get scroll() {
			return scrollY.current ?? 0;
		}
	};

	function goBack() {
		focused = null;
	}

	function revealOverviewControl(event: FocusEvent & { currentTarget: HTMLDivElement }) {
		const control = event.target;
		if (focused || !overviewHeight || !(control instanceof HTMLElement)) return;
		if (!control.matches(':focus-visible')) return;

		// The browser can scroll the clipped HTML layers when Tab reaches an offscreen label.
		for (let layer = control.parentElement; layer; layer = layer.parentElement) {
			layer.scrollTop = 0;
			layer.scrollLeft = 0;
			if (layer === event.currentTarget) break;
		}
		const { top, bottom } = control.getBoundingClientRect();
		const height = event.currentTarget.clientHeight;
		if (top < 0 || bottom > height) {
			window.scrollBy({ top: (top + bottom - height) / 2, behavior: 'instant' });
		}
	}
</script>

<svelte:window
	onkeydown={(event) => {
		if (event.key === 'Escape' && focused) goBack();
	}}
/>

<header class:focused={focused !== null}>
	<h1>pasmophobia</h1>
	<p>dj & producer based in Tokyo</p>
</header>

<div class="scroll-area" bind:clientHeight={scrollAreaHeight} aria-hidden="true">
	<div bind:clientHeight={overviewHeight}></div>
</div>

<div class="scene" class:focused={focused !== null} onfocusin={revealOverviewControl}>
	<Canvas {createRenderer} dpr={(devicePixelRatio.current ?? 1) * supersamplingScale}>
		<Scene {focused} {overview} onfocus={(section) => (focused = section)} />
	</Canvas>
</div>

{#if focused}
	<button class="back" type="button" onclick={goBack}> ← Back </button>
{/if}

<small class="copyright">(c) 2026 pasmophobia</small>

<style>
	.copyright {
		position: fixed;
		right: max(12px, env(safe-area-inset-right));
		bottom: max(12px, env(safe-area-inset-bottom));
		z-index: 1;
		font-size: 11px;
		pointer-events: none;
	}

	header {
		position: relative;
		z-index: 1;
		width: fit-content;
	}

	.scene {
		position: absolute;
		inset: 0;
		z-index: 0;
		overflow: hidden;
	}

	.scroll-area {
		display: none;
	}

	.back {
		position: absolute;
		bottom: 24px;
		left: 24px;
		z-index: 1;
		padding: 0.6rem 1rem;
		border: 1px solid currentColor;
		border-radius: 999px;
		background: white;
		color: #111;
		font: inherit;
		cursor: pointer;
	}

	@media (max-width: 700px) {
		:global(html:has(.scene.focused)) {
			overflow: hidden;
		}
		header.focused {
			position: fixed;
			top: 0;
		}
		.scroll-area {
			/* Keep the overview's scroll range while the canvas stays fixed. */
			position: absolute;
			inset: 0 0 auto;
			display: block;
			/* Place Releases just above the viewport midpoint while keeping the scene's scale. */
			padding-top: max(0px, calc(42svh - 32vw - 85px));
			pointer-events: none;
		}
		.scroll-area > div {
			height: max(100svh, calc(300vw + 100px));
		}
		.scene {
			position: fixed;
			touch-action: pan-y pinch-zoom;
		}
		.scene.focused {
			clip-path: inset(110px 0 0);
		}
		.back {
			position: fixed;
		}
	}
</style>
