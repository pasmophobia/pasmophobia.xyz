<script lang="ts">
	import { T } from '@threlte/core';
	import { Edges, HTML } from '@threlte/extras';
	import type { PlanetProps } from '../data/planets';
	import PlanetFrame from './PlanetFrame.svelte';

	let {
		position,
		focused = false,
		compact = false,
		baseScale = 1,
		onselect
	}: PlanetProps = $props();

	const radius = 0.4;
</script>

<PlanetFrame
	id="contact"
	{position}
	{focused}
	{compact}
	{baseScale}
	{onselect}
	from="top"
	delay={0.9}
	phase={5.2}
	floatAmount={0.06}
>
	{#snippet children(bodyEvents)}
		{#snippet label()}
			<button
				type="button"
				class="label"
				aria-label="View contact"
				aria-pressed={focused}
				onclick={bodyEvents.onclick}>Contact</button
			>
		{/snippet}

		<T.Mesh {...bodyEvents} rotation.x={Math.PI / 8} rotation.y={Math.PI / 4}>
			<T.OctahedronGeometry args={[radius, 0]} />
			<T.MeshStandardMaterial color="#ffff00" toneMapped={false} />
			<Edges color="black" />
		</T.Mesh>
		{#if focused}
			<HTML center position.y={radius + 0.15} zIndexRange={[16777274, 16777274]}>
				<div class="contact-links">
					<div class="socials">
						<a href="https://x.com/pasmophobia" aria-label="X">
							<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
								<path
									fill="currentColor"
									d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.828L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.491h2.039L6.487 3.24H4.3l13.31 17.404Z"
								/>
							</svg>
						</a>
						<a href="https://instagram.com/pasmokyouhusyo" aria-label="Instagram">
							<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
								<g fill="none" stroke="currentColor" stroke-width="2">
									<rect x="2" y="2" width="20" height="20" rx="5.5" />
									<circle cx="12" cy="12" r="4.7" />
								</g>
								<circle cx="18" cy="6" r="1.3" fill="currentColor" />
							</svg>
						</a>
					</div>
					{@render label()}
					<a href="mailto:contact@pasmophobia.xyz" aria-label="Email">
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
				</div>
			</HTML>
		{:else if !compact}
			<HTML transform position.y={radius + 0.2} distanceFactor={1}>
				{@render label()}
			</HTML>
		{/if}
	{/snippet}
</PlanetFrame>

<style>
	.contact-links {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		column-gap: 8px;
		width: max-content;
	}

	.socials {
		display: flex;
	}

	.contact-links .label {
		font-size: clamp(24px, 3.5vw, 40px);
	}

	.contact-links a {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		color: #111;
		transform: translateY(32px);
	}

	.socials a:last-child {
		transform: translateY(11px);
	}

	.contact-links > a {
		justify-self: end;
	}

	.contact-links a:focus-visible {
		outline: 1px solid currentColor;
		outline-offset: -4px;
	}

	.label {
		padding: 0;
		border: 0;
		background: none;
		color: #111;
		cursor: pointer;
		font:
			100 45px / 1 system-ui,
			sans-serif;
		white-space: nowrap;
		user-select: none;
	}

	@media (max-width: 700px) {
		.label {
			font-size: 72px;
		}
	}
</style>
