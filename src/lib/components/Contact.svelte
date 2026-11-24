<script lang="ts">
	import { T, useThrelte } from '@threlte/core';
	import { Edges, HTML } from '@threlte/extras';
	import { cubicInOut } from 'svelte/easing';
	import { prefersReducedMotion, Tween } from 'svelte/motion';
	import type { PlanetProps } from '../data/planets';
	import PlanetFrame from './PlanetFrame.svelte';

	let { position, focused = false, baseScale = 1, onselect }: PlanetProps = $props();

	const { size } = useThrelte();
	const radius = 0.4;
	const restingPitch = Math.PI / 8;
	const focusPitch = -Math.PI / 12;
	const pitch = new Tween(restingPitch, { duration: 1400, easing: cubicInOut });
	const mobilePitchOffset = $derived($size.width <= 700 ? -Math.PI / 18 : 0);

	$effect(() => {
		void pitch.set(focused ? focusPitch : restingPitch, {
			duration: prefersReducedMotion.current ? 0 : 1400
		});
	});
</script>

<PlanetFrame
	id="contact"
	{position}
	{focused}
	showShortcut={false}
	{baseScale}
	{onselect}
	from="top"
	delay={0.9}
	phase={5.2}
	floatAmount={0.06}
>
	{#snippet children(bodyEvents)}
		<T.Mesh {...bodyEvents} rotation.x={pitch.current + mobilePitchOffset} rotation.y={Math.PI / 4}>
			<T.OctahedronGeometry args={[radius, 0]} />
			<T.MeshStandardMaterial color="#ffff00" toneMapped={false} />
			<Edges color="black" />
		</T.Mesh>
		<HTML center position.y={radius + 0.15} zIndexRange={[16777274, 16777274]}>
			<div class="contact-links">
				<button
					type="button"
					class="label"
					aria-label="View contact"
					aria-pressed={focused}
					onclick={bodyEvents.onclick}>Contact</button
				>
				{#if focused}
					<a
						style="--angle: -56deg"
						href="https://x.com/pasmophobia"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="X"
					>
						<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
							<path
								fill="currentColor"
								d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.828L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.491h2.039L6.487 3.24H4.3l13.31 17.404Z"
							/>
						</svg>
					</a>
					<a
						style="--angle: -34deg"
						href="https://instagram.com/pasmokyouhusyo"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Instagram"
					>
						<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
							<g fill="none" stroke="currentColor" stroke-width="2">
								<rect x="2" y="2" width="20" height="20" rx="5.5" />
								<circle cx="12" cy="12" r="4.7" />
							</g>
							<circle cx="18" cy="6" r="1.3" fill="currentColor" />
						</svg>
					</a>
					<a style="--angle: 50deg" href="mailto:contact@pasmophobia.xyz" aria-label="Email">
						<svg
							viewBox="0 0 24 24"
							width="24"
							height="24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<rect x="2" y="4" width="20" height="16" rx="2" />
							<path d="m2 6 10 7 10-7" />
						</svg>
					</a>
				{/if}
			</div>
		</HTML>
	{/snippet}
</PlanetFrame>

<style>
	.contact-links {
		position: relative;
		transform: translateY(-32px);
		--menu-radius: min(190px, 39vw);
	}

	.contact-links a {
		position: absolute;
		left: calc(50% + var(--menu-radius) * sin(var(--angle)));
		top: calc(50% + var(--menu-radius) * (1 - cos(var(--angle))));
		transform: translate(-50%, -50%);
		display: grid;
		place-items: center;
		width: 52px;
		height: 44px;
		color: #111;
	}

	.contact-links a:hover svg {
		transform: scale(1.1);
	}

	.contact-links :is(a, button):focus-visible {
		outline: 2px solid transparent;
		box-shadow: 0 2px currentColor;
	}

	.label {
		min-height: 24px;
		padding: 0;
		border: 0;
		background: none;
		color: #111;
		cursor: pointer;
		font-weight: 100;
		font-size: clamp(20px, 2.8vw, 32px);
		line-height: 1;
		white-space: nowrap;
		user-select: none;
	}

	@media (max-width: 700px) {
		.label {
			font-size: 22px;
		}
	}
</style>
