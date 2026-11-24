<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { Billboard, Edges, HTML, useTexture, type IntersectionEvent } from '@threlte/extras';
	import { prefersReducedMotion, Spring } from 'svelte/motion';
	import { releaseCovers, releasePlatforms, type ReleasePlatform } from '../data/releases';

	let {
		focused = false,
		onselect
	}: {
		focused?: boolean;
		onselect?: () => void;
	} = $props();

	let activeIndex = $state(0);
	let hoveredIndex = $state<number | null>(null);
	const scales = new Spring(releaseCovers.map(() => 1));
	$effect(() => {
		void scales.set(
			releaseCovers.map((_, index) =>
				hoveredIndex === index || (focused && activeIndex === index) ? 1.2 : 1
			),
			{ instant: prefersReducedMotion.current }
		);
	});
	const activeRelease = $derived(releaseCovers[activeIndex]);
	const platformLabels: Record<ReleasePlatform, string> = {
		soundcloud: 'SoundCloud',
		bandcamp: 'Bandcamp'
	};
	const textures = useTexture(releaseCovers.map((release) => release.cover));
	const orbitRadius = 1.2;
	const orbitDuration = 60;
	const orbitInclination = (7 * Math.PI) / 12;
	// Keep each cover's orbit stable while varying its radius, plane and speed.
	const orbits = releaseCovers.map((_, index) => ({
		radius: orbitRadius * (1.1 + Math.sin(index * 2.4 + 0.6) * 0.14),
		inclination: orbitInclination + Math.sin(index * 1.7 + 0.6) * 0.3,
		roll: Math.sin(index * 2.1) * 0.25,
		duration: orbitDuration + Math.sin(index * 1.3) * 10,
		phase: (index / releaseCovers.length) * Math.PI * 2 + 0.4 + Math.sin(index * 1.9) * 0.18
	}));
	let elapsed = $state(0);

	useTask(
		(delta) => {
			if (!document.hidden) elapsed += Math.min(delta, 0.05);
		},
		{ running: () => !prefersReducedMotion.current }
	);
</script>

{#if $textures}
	{#each releaseCovers as release, index (release.cover)}
		{@const orbit = orbits[index]}
		{@const angle = (elapsed / orbit.duration) * Math.PI * 2 + orbit.phase}
		{@const highlighted = hoveredIndex === index || (focused && activeIndex === index)}
		<T.Group rotation={[orbit.inclination, 0, orbit.roll]}>
			<Billboard position={[Math.cos(angle) * orbit.radius, Math.sin(angle) * orbit.radius, 0]}>
				<T.Mesh
					name={`release-cover:${release.title}`}
					rotation.z={Math.sin(angle) * 0.08}
					scale={scales.current[index]}
					onpointerenter={() => (hoveredIndex = index)}
					onpointerleave={() => {
						if (hoveredIndex === index) hoveredIndex = null;
					}}
					onclick={(event: IntersectionEvent<MouseEvent>) => {
						event.stopPropagation();
						activeIndex = index;
						onselect?.();
					}}
				>
					<T.PlaneGeometry args={[0.3, 0.3]} />
					<T.MeshBasicMaterial map={$textures[index]} toneMapped={false} />
					{#if highlighted}
						<Edges color="#0000ff" raycast={() => undefined} />
					{/if}
				</T.Mesh>
			</Billboard>
		</T.Group>
	{/each}
{/if}

{#if focused}
	<HTML
		fullscreen
		calculatePosition={(_object, _camera, size) => [size.width / 2, size.height / 2]}
		zIndexRange={[16777272, 16777272]}
		style="pointer-events: none"
	>
		<section class="reading-panel" aria-label="Release details">
			<button
				class="previous"
				type="button"
				aria-label="Previous release"
				onclick={(event) => {
					event.stopPropagation();
					activeIndex = (activeIndex + releaseCovers.length - 1) % releaseCovers.length;
				}}>←</button
			>
			<div class="release-details" aria-live="polite" aria-atomic="true">
				<img
					src={activeRelease.cover}
					alt={`${activeRelease.title} cover`}
					width="72"
					height="72"
				/>
				<div class="release-info">
					<p><strong>{activeRelease.title}</strong></p>
					<p>{activeRelease.artist}</p>
					<div class="release-links">
						{#each releasePlatforms as platform (platform)}
							{@const url = activeRelease.url[platform]}
							{#if url}
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- Store URLs are external. -->
								<a href={url} target="_blank" rel="noopener noreferrer">
									Listen on {platformLabels[platform]} ↗
								</a>
							{/if}
						{/each}
					</div>
					<p class="count">{activeIndex + 1} / {releaseCovers.length}</p>
				</div>
			</div>
			<button
				class="next"
				type="button"
				aria-label="Next release"
				onclick={(event) => {
					event.stopPropagation();
					activeIndex = (activeIndex + 1) % releaseCovers.length;
				}}>→</button
			>
		</section>
	</HTML>
{/if}

<style>
	.reading-panel {
		position: absolute;
		bottom: 76px;
		left: 50%;
		box-sizing: border-box;
		width: min(500px, calc(100% - 24px));
		padding: 12px 44px;
		background: rgb(255 255 255 / 94%);
		transform: translateX(-50%);
		color: #171717;
		font:
			13px / 1.5 system-ui,
			sans-serif;
		pointer-events: auto;
	}
	.release-details {
		display: flex;
		align-items: center;
		gap: 16px;
	}
	.release-details img {
		flex: 0 0 auto;
		object-fit: cover;
	}
	.release-info {
		min-width: 0;
		overflow-wrap: anywhere;
	}
	.reading-panel p {
		margin: 2px 0;
	}
	.reading-panel strong {
		font-weight: 500;
	}
	.reading-panel a {
		display: inline-block;
		padding: 4px 0;
		color: #0000ff;
		text-underline-offset: 3px;
	}
	.release-links {
		display: flex;
		flex-wrap: wrap;
		column-gap: 12px;
	}
	.count {
		font-size: 11px;
	}
	.reading-panel button {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		width: 44px;
		height: 44px;
		border: 0;
		background: none;
		color: #171717;
		font-size: 22px;
		cursor: pointer;
	}
	.reading-panel :is(button, a):focus-visible {
		outline: 2px solid #0000ff;
		outline-offset: 2px;
	}
	.previous {
		left: 0;
	}
	.next {
		right: 0;
	}
	@media (max-height: 600px) {
		.reading-panel {
			bottom: 12px;
			font-size: 11px;
		}
	}
	@media (max-width: 700px) {
		.reading-panel {
			bottom: 78px;
			font-size: 16px;
		}
		.release-details {
			gap: 12px;
		}
		.release-details img {
			width: 56px;
			height: 56px;
		}
		.count {
			font-size: 12px;
		}
	}
</style>
