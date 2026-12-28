<script lang="ts">
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg" />
</svelte:head>

{@render children()}

<style>
	:global(body) {
		font-family: 'Noto Sans', 'Noto Sans JP', sans-serif;
	}

	:global(button) {
		font-family: inherit;
	}
</style>
