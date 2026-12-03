<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import Nav from '#lib/components/Nav.svelte';
	import type { LayoutProps } from './$types';
	import { page } from '$app/state';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Nav />

<main class={page.route.id === '/' ? 'atlas-home' : 'container'}>
	{@render children()}
</main>

<style>
	.atlas-home {
		padding: 0;
		max-width: none;
	}

	@media (max-width: 700px) {
		.atlas-home {
			height: calc(100dvh - var(--nav-height));
			min-height: 0;
		}
	}
</style>
