<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { fly } from 'svelte/transition';
	import { goto, replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { basemap } from '$lib/map/basemap';
	import { pageUrl } from '$lib/links';
	import { regions, type JourneyRegion } from '$lib/map/journey';
	import type { AtlasController } from '$lib/map/atlas';

	let map: SVGSVGElement;
	let fallbackMap: HTMLImageElement;
	let mapLayer: HTMLDivElement;
	let intro: HTMLElement;
	let pinLayer: HTMLDivElement;
	let atlas: AtlasController | undefined;
	let regionDialog: HTMLDialogElement;
	let status = $state<'loading' | 'ready' | 'flat'>('loading');
	let hovered = $state<string | null>(null);
	let departing = $state<string | null>(null);
	let navigating = $state(false);
	let journeyFrom = $state<JourneyRegion | undefined>();
	let reducedMotion = $state(false);
	let navigationVersion = 0;
	const destination = $derived(regions.find(region => region.id === departing));
	const preview = $derived(regions.find(region => region.id === hovered));

	onMount(() => {
		let cancelled = false;
		const from = regions.find(region => region.id === page.url.searchParams.get('from'));
		const to = regions.find(region => region.id === page.url.searchParams.get('to'));
		const motion = matchMedia('(prefers-reduced-motion: reduce)');
		const updateMotion = () => {
			reducedMotion = motion.matches;
		};
		updateMotion();
		motion.addEventListener('change', updateMotion);
		import('$lib/map/atlas')
			.then(async ({ createAtlas }) => {
				// A cold font swap changes the intro's size. Finish initial loading
				// before fitting the map so that it cannot interrupt the first zoom.
				await Promise.allSettled([document.fonts.ready, fallbackMap.decode()]);
				if (cancelled) return;
				const controller = await createAtlas({
					map,
					layer: mapLayer,
					basemapSource: fallbackMap,
					intro,
					pins: [...pinLayer.querySelectorAll<HTMLElement>('.map-pin')],
					onHover: id => {
						hovered = id;
					},
					onSelect: id => {
						const region = regions.find(r => r.id === id);
						if (region) void enter(region);
					}
				});
				if (cancelled) {
					controller.dispose();
					return;
				}
				atlas = controller;
				status = 'ready';
				await tick();
				if (cancelled) return;
				if (page.url.searchParams.has('from') || page.url.searchParams.has('to')) {
					// Consume the request so reload/back navigation does not replay it.
					const url = new URL(page.url);
					url.searchParams.delete('from');
					url.searchParams.delete('to');
					replaceState(url, page.state);
				}
				if (to) void enter(to, undefined, from);
			})
			.catch(() => {
				if (!cancelled) status = 'flat';
			});
		return () => {
			cancelled = true;
			navigationVersion++;
			motion.removeEventListener('change', updateMotion);
			atlas?.dispose();
		};
	});

	function hover(id: string | null) {
		if (departing) return;
		hovered = id;
		atlas?.hover(id);
	}

	async function enter(region: JourneyRegion, event?: MouseEvent, from?: JourneyRegion) {
		if (
			event &&
			(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
		)
			return;
		if (event && status !== 'ready') return;
		event?.preventDefault();
		if (departing) return;
		const version = ++navigationVersion;
		departing = region.id;
		if (from && from.id !== region.id) {
			journeyFrom = from;
			await atlas?.focus(from.id, { immediate: true });
			if (version !== navigationVersion) return;
			await atlas?.reset();
			if (version !== navigationVersion) return;
		}
		await atlas?.focus(region.id);
		if (version !== navigationVersion) return;
		journeyFrom = undefined;
		await tick();
		if (version === navigationVersion && !navigating) regionDialog.showModal();
	}

	async function visit() {
		if (!destination || navigating) return;
		const route = destination.route;
		navigating = true;
		try {
			await goto(pageUrl(route));
		} catch {
			window.location.assign(pageUrl(route));
		}
	}

	function cancel() {
		if (navigating) return;
		navigationVersion++;
		regionDialog.close();
		departing = null;
		journeyFrom = undefined;
		hovered = null;
		void atlas?.reset();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!destination || event.isComposing) return;
		if (event.key === 'Escape') {
			event.preventDefault();
			cancel();
		} else if (
			event.key === 'Enter' &&
			!event.repeat &&
			!event.metaKey &&
			!event.ctrlKey &&
			!event.altKey
		) {
			// Let the popup buttons handle their own keyboard activation.
			if (regionDialog.open && event.target instanceof Element && event.target.closest('button, a'))
				return;
			event.preventDefault();
			void visit();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="atlas" class:leaving={departing !== null} class:ready={status === 'ready'}>
	<div class="map-stage">
		<img
			bind:this={fallbackMap}
			class="flat-map"
			src={basemap}
			alt="Antique-style map of the eastern Mediterranean, Anatolia, and the northern Black Sea coast"
		/>
		<div bind:this={mapLayer} class="map-layer">
			<svg bind:this={map} class="map-svg" role="img" aria-labelledby="atlas-map-title">
				<title id="atlas-map-title">
					Map of the eastern Mediterranean and Black Sea. Drag to pan, scroll or pinch to zoom, or
					use the region links.
				</title>
			</svg>
		</div>
		<div class="map-shade"></div>

		{#if journeyFrom && destination}
			<div
				class="journey-transfer"
				role="status"
				in:fly={{ y: 10, duration: reducedMotion ? 0 : 300 }}
				out:fly={{ y: -6, duration: reducedMotion ? 0 : 180 }}
			>
				<p class="eyebrow">Following the voyage</p>
				<p class="transfer-stops">{journeyFrom.label} <span>to</span> {destination.label}</p>
			</div>
		{/if}

		<div class="map-pins" bind:this={pinLayer}>
			{#each regions as region (region.id)}
				<a
					class="map-pin"
					class:highlighted={hovered === region.id || departing === region.id}
					href={pageUrl(region.route)}
					aria-label="Explore {region.label}"
					onclick={event => enter(region, event)}
					onmouseenter={() => hover(region.id)}
					onmouseleave={() => hover(null)}
					onfocus={() => hover(region.id)}
					onblur={() => hover(null)}
				>
					<span class="pin-name">{region.label}</span>
					<span class="pin-place">{region.subtitle}</span>
				</a>
			{/each}
		</div>

		<header class="atlas-intro" bind:this={intro} data-map-overlay>
			<p class="eyebrow"><span class="intro-rule"></span> An interactive atlas</p>
			<h1>Across the<br /> Eastern Empire</h1>
			<p class="introduction">Four regions. Two ancient seas.<br />A world connected by water.</p>
			<div class="intro-ornament" aria-hidden="true"><span></span>✧<span></span></div>
			<div class="legend-copy">
				{#key preview?.id ?? 'overview'}
					<p
						class="invitation"
						in:fly={{ y: 8, duration: reducedMotion ? 0 : 220, delay: reducedMotion ? 0 : 100 }}
						out:fly={{ y: -6, duration: reducedMotion ? 0 : 140 }}
					>
						{preview?.description ??
							'Follow a voyage from Cyprus to the northern Black Sea. Choose a region to discover its story.'}
					</p>
				{/key}
			</div>
		</header>

		<div class="atlas-edition" aria-hidden="true" data-map-overlay>
			<span>MARE INTERNUM</span><span>◆</span><span>PONTUS EUXINUS</span>
		</div>

		<div class="map-controls" aria-label="Map controls" data-map-overlay>
			<button
				type="button"
				onclick={() => atlas?.zoom(1)}
				disabled={status !== 'ready' || !!departing}
				aria-label="Zoom in"
			>
				+
			</button>
			<button
				type="button"
				onclick={() => atlas?.zoom(-1)}
				disabled={status !== 'ready' || !!departing}
				aria-label="Zoom out"
			>
				−
			</button>
			<button
				type="button"
				class="reset"
				onclick={() => atlas?.reset()}
				disabled={status !== 'ready' || !!departing}
				aria-label="Reset map view"
			>
				<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" /></svg>
			</button>
		</div>

		<div class="compass" aria-hidden="true" data-map-overlay>
			<span>N</span>
			<svg viewBox="0 0 80 80">
				<circle cx="40" cy="40" r="25" /><circle cx="40" cy="40" r="29" /><path
					d="m40 5 7 28 28 7-28 7-7 28-7-28-28-7 28-7Z"
				/><path class="needle" d="m40 5 7 28-7 7-7-7Z" /><path d="m40 40 7 7-7 28-7-28Z" />
			</svg>
		</div>

		<div class="map-instructions" aria-live="polite" data-map-overlay>
			{#if status === 'loading'}Unfolding the atlas…
			{:else if status === 'flat'}Choose a region to begin
			{:else}<span class="mouse-icon" aria-hidden="true"></span> Drag to explore
				<span class="separator">·</span> <span class="desktop-gesture">Scroll to zoom</span><span
					class="mobile-gesture"
				>
					Pinch to zoom
				</span>{/if}
		</div>
		<a
			class="map-source"
			href="https://www.naturalearthdata.com/about/terms-of-use/"
			target="_blank"
			rel="noreferrer"
			data-map-overlay
		>
			Coastlines: Natural Earth
		</a>

		<dialog
			bind:this={regionDialog}
			class="departure"
			aria-labelledby="destination-title"
			aria-describedby="destination-description"
			oncancel={event => {
				event.preventDefault();
				cancel();
			}}
		>
			{#if destination}
				<p class="eyebrow">Your next chapter</p>
				<h2 class="destination-name" id="destination-title">{destination.label}</h2>
				<p class="destination-place">{destination.subtitle}</p>
				<p class="destination-description" id="destination-description">
					{destination.description}
				</p>
				<div class="destination-actions">
					<button type="button" class="visit-region" onclick={() => visit()} disabled={navigating}>
						Explore {destination.label}
					</button>
					<button type="button" class="stay-on-map" onclick={cancel} disabled={navigating}>
						Stay on the map
					</button>
				</div>
				<p class="destination-keys">
					Enter to explore <span aria-hidden="true">·</span> Esc to return
				</p>
			{/if}
		</dialog>
	</div>

	<nav class="itinerary" aria-label="Journey regions">
		<div class="itinerary-heading">
			<span class="eyebrow">The voyage</span><span class="itinerary-note">
				Choose your next shore
			</span>
		</div>
		<p class="swipe-hint" id="region-strip-hint">Swipe to explore all four regions</p>
		<div class="stops" aria-describedby="region-strip-hint">
			{#each regions as region, index (region.id)}
				<a
					class="stop"
					class:active={hovered === region.id || departing === region.id}
					href={pageUrl(region.route)}
					aria-label="Open {region.label}"
					onclick={event => enter(region, event)}
					onmouseenter={() => hover(region.id)}
					onmouseleave={() => hover(null)}
					onfocus={() => hover(region.id)}
					onblur={() => hover(null)}
				>
					<span class="stop-order">{String(index + 1).padStart(2, '0')}</span>
					<span class="stop-copy">
						<span class="stop-title">{region.label}</span><span class="stop-subtitle">
							{region.subtitle}
						</span>
					</span>
					<svg class="stop-icon" viewBox="0 0 24 24" aria-hidden="true">
						<path d="M4 20h16M6 20V9m4 11V9m4 11V9m4 11V9M3 9h18L12 3Z" />
					</svg>
				</a>
			{/each}
		</div>
	</nav>
</div>

<style>
	.atlas {
		--atlas-ink: #f3e7c9;
		--atlas-muted: #c7baa0;
		--atlas-gold: #d9b477;
		--atlas-deep: #28271d;
		position: relative;
		display: flex;
		flex-direction: column;
		height: calc(100svh - var(--nav-height));
		background: #22271f;
		color: var(--atlas-ink);
		isolation: isolate;
	}

	.map-stage {
		position: relative;
		flex: 1;
		min-height: 480px;
		overflow: hidden;
		background: radial-gradient(ellipse at 60% 45%, #6f806c, #303f35 82%);
	}

	.flat-map,
	.map-layer,
	.map-svg,
	.map-shade,
	.map-pins {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.flat-map {
		object-fit: contain;
		opacity: 0.7;
		transition: opacity 0.8s ease;
	}
	.map-layer {
		transform-origin: 0 0;
	}
	.map-svg {
		display: block;
		overflow: visible;
		touch-action: none;
		cursor: grab;
		user-select: none;
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.8s ease;
	}
	.ready .map-svg {
		opacity: 1;
		pointer-events: auto;
	}
	.ready .flat-map {
		opacity: 0;
		pointer-events: none;
	}
	.map-svg:global(.dragging) {
		cursor: grabbing;
	}
	:global(.atlas-region) {
		cursor: pointer;
		transition:
			fill-opacity 0.2s,
			stroke-opacity 0.2s;
	}
	:global(.voyage-line) {
		animation: voyage-drift 24s linear infinite;
	}
	.map-layer:global(.animating) :global(.voyage-line) {
		animation-play-state: paused;
	}
	.map-layer:global(.animating) :global(.atlas-region) {
		transition: none;
	}
	@keyframes voyage-drift {
		to {
			stroke-dashoffset: -120;
		}
	}
	.map-shade {
		pointer-events: none;
		background:
			linear-gradient(90deg, rgb(27 29 22 / 0.94), rgb(27 29 22 / 0.74) 19%, transparent 48%),
			linear-gradient(0deg, rgb(27 29 22 / 0.55), transparent 18%),
			radial-gradient(ellipse at center, transparent 40%, rgb(23 29 23 / 0.2));
	}

	.atlas-intro {
		position: absolute;
		top: clamp(2.5rem, 5vh, 4rem);
		left: clamp(1.5rem, 4vw, 4.5rem);
		width: min(28vw, 350px);
		pointer-events: none;
	}

	.journey-transfer {
		position: absolute;
		top: clamp(2.5rem, 5vh, 4rem);
		left: clamp(1.5rem, 4vw, 4.5rem);
		max-width: calc(100% - 6rem);
		pointer-events: none;
	}

	.transfer-stops {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.25rem, 3vw, 2rem);
		line-height: 1.4;
	}

	.transfer-stops span {
		font-family: var(--font-sans);
		font-style: italic;
		font-size: 0.8em;
		color: var(--atlas-muted);
	}

	.eyebrow {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		margin: 0 0 1.1rem;
		font-family: var(--font-display);
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--atlas-gold);
	}

	.intro-rule {
		width: 1.7rem;
		height: 1px;
		background: var(--atlas-gold);
	}
	h1 {
		margin: 0 0 1rem;
		font-size: clamp(1.8rem, 3.25vw, 3.25rem);
		line-height: 1.15;
		font-weight: 500;
		letter-spacing: -0.015em;
		color: var(--atlas-ink);
	}
	h1::after {
		display: none;
	}
	.introduction {
		margin: 0 0 1rem;
		font-size: 1.2rem;
		line-height: 1.5;
		color: var(--atlas-ink);
	}
	.legend-copy {
		display: grid;
		min-height: 6.6rem;
	}
	.invitation {
		grid-area: 1 / 1;
		align-self: start;
		max-width: 28ch;
		margin: 0;
		font-size: 1rem;
		line-height: 1.65;
		color: var(--atlas-muted);
	}
	.intro-ornament {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		width: 120px;
		margin-block: 1.25rem;
		color: var(--atlas-gold);
	}
	.intro-ornament span {
		flex: 1;
		height: 1px;
		background: rgb(217 180 119 / 0.4);
	}
	.atlas-edition {
		position: absolute;
		top: 1.8rem;
		right: 2rem;
		display: flex;
		gap: 0.8rem;
		font-family: var(--font-display);
		font-size: 0.75rem;
		letter-spacing: 0.12em;
		color: #e8dfba;
		opacity: 0.8;
		pointer-events: none;
	}

	.map-pins {
		display: none;
		pointer-events: none;
	}
	.ready .map-pins {
		display: block;
	}
	.map-pin {
		position: absolute;
		top: 0;
		left: 0;
		display: grid;
		gap: 0.12rem;
		width: max-content;
		max-width: 180px;
		padding: 0.55rem 0.8rem;
		border: 1px solid rgb(225 194 142 / 0.7);
		border-radius: 2px;
		background: rgb(43 43 30 / 0.9);
		box-shadow: 0 3px 12px rgb(20 20 10 / 0.22);
		text-align: center;
		text-decoration: none;
		color: var(--atlas-ink);
		pointer-events: auto;
		transition:
			background 0.2s,
			border-color 0.2s;
		will-change: transform;
	}
	.map-pin::after {
		content: '';
		position: absolute;
		left: 50%;
		bottom: -6px;
		width: 10px;
		height: 10px;
		border-right: 1px solid rgb(225 194 142 / 0.7);
		border-bottom: 1px solid rgb(225 194 142 / 0.7);
		background: #302f23;
		transform: translateX(-50%) rotate(45deg);
	}
	.map-pin:global([data-label-side='left'])::after {
		left: auto;
		right: -6px;
		bottom: calc(50% - 5px);
		transform: rotate(-45deg);
	}
	.map-pin:global([data-label-side='right'])::after {
		left: -6px;
		bottom: calc(50% - 5px);
		transform: rotate(135deg);
	}
	.pin-name {
		font-family: var(--font-display);
		font-size: 0.9rem;
		font-weight: 600;
		letter-spacing: 0.04em;
	}
	.pin-place {
		font-size: 0.8rem;
		color: var(--atlas-muted);
	}
	.map-pin:hover,
	.map-pin.highlighted {
		background: #6b412d;
		border-color: #efc98a;
		color: #fff0d4;
		z-index: 2;
	}
	.map-pin.highlighted::after {
		background: #6b412d;
	}

	.map-controls {
		position: absolute;
		right: 1.8rem;
		top: 5rem;
		display: grid;
		gap: 1px;
		border: 1px solid rgb(221 196 151 / 0.4);
		border-radius: 3px;
		overflow: hidden;
	}
	.map-controls button {
		display: grid;
		place-items: center;
		width: 42px;
		height: 42px;
		border: none;
		background: rgb(40 43 31 / 0.85);
		color: var(--atlas-ink);
		font-family: Georgia, serif;
		font-size: 1.65rem;
		cursor: pointer;
	}
	.map-controls button:hover:not(:disabled) {
		background: #614b31;
	}
	.map-controls button:disabled {
		opacity: 0.4;
		cursor: default;
	}
	.map-controls svg {
		width: 19px;
		height: 19px;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.5;
	}
	.compass {
		position: absolute;
		bottom: 2rem;
		right: 1.2rem;
		width: 90px;
		pointer-events: none;
		text-align: center;
		color: var(--atlas-gold);
	}
	.compass span {
		font-family: var(--font-display);
		font-size: 0.75rem;
	}
	.compass svg {
		width: 80px;
		fill: none;
		stroke: currentColor;
		stroke-width: 0.65;
	}
	.compass .needle {
		fill: currentColor;
	}
	.map-instructions {
		position: absolute;
		bottom: 1.2rem;
		left: 42%;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.875rem;
		color: #e1d9bd;
		pointer-events: none;
	}
	.mouse-icon {
		display: inline-block;
		width: 12px;
		height: 17px;
		border: 1px solid currentColor;
		border-radius: 7px;
	}
	.mouse-icon::after {
		content: '';
		display: block;
		width: 2px;
		height: 4px;
		margin: 3px auto;
		background: currentColor;
	}
	.separator {
		padding-inline: 0.25rem;
	}
	.mobile-gesture {
		display: none;
	}
	.map-source {
		position: absolute;
		bottom: 0.55rem;
		right: 1.5rem;
		font-size: 0.8125rem;
		color: var(--atlas-muted);
		text-decoration-color: #6c6749;
	}
	.map-source:hover {
		color: var(--atlas-ink);
	}

	.itinerary {
		position: relative;
		display: flex;
		flex: 0 0 auto;
		align-items: center;
		min-height: 112px;
		padding: 1rem clamp(1.5rem, 4vw, 4.5rem);
		border-top: 1px solid #6c6749;
		border-bottom: 1px solid #504c37;
		background: #252a21 var(--texture-paper);
		gap: 2.5rem;
	}
	.itinerary-heading {
		flex: 0 0 auto;
	}
	.itinerary-heading .eyebrow {
		margin: 0 0 0.3rem;
		font-size: 0.7rem;
	}
	.itinerary-note {
		font-size: 0.9rem;
		font-style: italic;
		color: var(--atlas-muted);
	}
	.swipe-hint {
		display: none;
	}
	.stops {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		flex: 1;
	}
	.stop {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		min-width: 0;
		padding: 0.7rem 1rem;
		border-left: 1px solid #5d5b43;
		text-decoration: none;
		color: var(--atlas-ink);
		transition: background 0.2s;
	}
	.stop-order {
		align-self: start;
		margin-top: 0.15rem;
		font-family: var(--font-display);
		font-size: 0.75rem;
		color: var(--atlas-gold);
	}
	.stop-copy {
		display: grid;
		gap: 0.2rem;
		min-width: 0;
	}
	.stop-title {
		font-family: var(--font-display);
		font-size: 0.95rem;
		font-weight: 600;
	}
	.stop-subtitle {
		font-size: 0.85rem;
		line-height: 1.3;
		color: var(--atlas-muted);
	}
	.stop-icon {
		flex-shrink: 0;
		width: 23px;
		height: 23px;
		margin-left: auto;
		fill: none;
		stroke: var(--atlas-gold);
		stroke-width: 0.9;
		opacity: 0.65;
	}
	.stop:hover,
	.stop.active {
		background: #484230;
		color: var(--atlas-ink);
	}
	.departure {
		width: min(460px, calc(100% - 2.5rem));
		max-height: calc(100dvh - 3rem);
		padding: clamp(1.5rem, 4vw, 2.5rem);
		overflow-y: auto;
		border: 1px solid #b39865;
		border-radius: 3px;
		background: #282b21 var(--texture-paper);
		color: var(--atlas-ink);
		box-shadow: 0 20px 80px rgb(0 0 0 / 0.4);
		text-align: center;
	}
	.departure[open] {
		animation: departure-in 0.35s ease-out both;
	}
	.departure::backdrop {
		background: rgb(18 23 19 / 0.45);
	}
	.departure .eyebrow {
		justify-content: center;
		margin-bottom: 0.75rem;
	}
	.destination-name {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.75rem, 5vw, 2.5rem);
		color: var(--atlas-ink);
	}
	.destination-place {
		margin: 0.5rem 0 1.25rem;
		color: var(--atlas-gold);
		font-style: italic;
	}
	.destination-description {
		margin: 0 0 1.5rem;
		font-size: 1.125rem;
		line-height: 1.5;
		color: var(--atlas-muted);
	}
	.destination-actions {
		display: grid;
		gap: 0.75rem;
	}
	.departure button {
		min-height: 44px;
		border-radius: 2px;
		padding: 0.6rem 1rem;
		font-size: 1rem;
		cursor: pointer;
	}
	.visit-region {
		border: 1px solid #d9b477;
		background: #d9b477;
		color: #28271d;
		font-weight: 600;
	}
	.visit-region:hover {
		background: #edc993;
	}
	.stay-on-map {
		border: 1px solid #76694e;
		background: transparent;
		color: var(--atlas-ink);
	}
	.stay-on-map:hover {
		background: #3b3c2e;
	}
	.departure button:disabled {
		opacity: 0.5;
		cursor: default;
	}
	.destination-keys {
		margin: 1rem 0 0;
		font-size: 0.8125rem;
		color: var(--atlas-muted);
	}
	.leaving .atlas-intro,
	.leaving .map-pins {
		opacity: 0;
		transition: opacity 0.35s;
	}
	.leaving .map-pin {
		pointer-events: none;
	}
	@keyframes departure-in {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (min-width: 1600px) {
		.atlas-intro {
			top: 4.5rem;
		}
	}
	@media (max-width: 1100px) {
		.atlas-intro {
			width: 28vw;
		}
		h1 {
			font-size: 2rem;
		}
		.introduction {
			font-size: 1.05rem;
		}
		.invitation {
			font-size: 0.95rem;
		}
		.intro-ornament {
			margin-block: 1rem;
		}
		.itinerary {
			gap: 1rem;
		}
		.itinerary-heading {
			display: none;
		}
		.stop {
			padding-inline: 0.8rem;
		}
		.stop:first-child {
			border-left: 0;
		}
		.stop-icon {
			display: none;
		}
	}
	@media (max-width: 700px) {
		.atlas {
			display: flex;
			flex-direction: column;
			height: 100%;
			min-height: 0;
		}
		.map-stage {
			flex: 1;
			height: auto;
			min-height: 0;
		}
		.atlas-intro {
			top: 2rem;
			left: 1.5rem;
			width: calc(100% - 6rem);
		}
		h1 {
			font-size: clamp(1.75rem, 6vw, 2.4rem);
		}
		h1 br {
			display: none;
		}
		.eyebrow {
			margin-bottom: 0.75rem;
			font-size: 0.75rem;
		}
		.introduction {
			font-size: 1rem;
		}
		.legend-copy,
		.intro-ornament {
			display: none;
		}
		.map-shade {
			background: linear-gradient(
				180deg,
				rgb(27 29 22 / 0.96),
				rgb(27 29 22 / 0.8) 24%,
				transparent 43%,
				transparent 80%,
				rgb(27 29 22 / 0.65)
			);
		}
		.atlas-edition {
			display: none;
		}
		.map-controls {
			top: 2rem;
			right: 0.75rem;
		}
		.compass {
			bottom: 1rem;
			right: 0.75rem;
			width: 55px;
		}
		.compass svg {
			width: 50px;
		}
		.map-instructions {
			left: 1rem;
			bottom: 2rem;
			gap: 0.35rem;
			font-size: 0.875rem;
		}
		.desktop-gesture {
			display: none;
		}
		.mobile-gesture {
			display: inline;
		}
		.map-source {
			left: 1rem;
			right: auto;
			bottom: 0.5rem;
		}
		.map-pin {
			max-width: 130px;
			padding: 0.45rem 0.6rem;
		}
		.pin-name {
			font-size: 0.875rem;
		}
		.pin-place {
			font-size: 0.75rem;
		}
		.itinerary {
			display: block;
			flex: 0 0 auto;
			min-height: 0;
			padding: 0.35rem 0 max(0.5rem, env(safe-area-inset-bottom));
		}
		.swipe-hint {
			display: block;
			margin: 0;
			padding: 0 1rem 0.25rem;
			font-size: 0.8125rem;
			color: var(--atlas-muted);
		}
		.stops {
			grid-template-columns: none;
			grid-auto-flow: column;
			grid-auto-columns: 50%;
			gap: 0;
			overflow-x: auto;
			overscroll-behavior-x: contain;
			scroll-snap-type: x mandatory;
			scrollbar-width: thin;
			scrollbar-color: #8a7955 #252a21;
			-webkit-overflow-scrolling: touch;
		}
		.stop {
			min-height: 76px;
			padding: 0.65rem 1rem;
			gap: 0.6rem;
			scroll-snap-align: start;
			scroll-margin: 0;
		}
		.stop:focus-visible {
			outline-offset: -3px;
		}
		.stop-title {
			font-size: 0.875rem;
		}
		.stop-subtitle {
			font-size: 0.875rem;
		}
	}
	@media (max-width: 700px) and (max-height: 700px) {
		.atlas-intro {
			top: 1.5rem;
		}
		.atlas-intro .eyebrow,
		.introduction,
		.pin-place {
			display: none;
		}
		h1 {
			font-size: 1.5rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.map-svg,
		.flat-map,
		.map-pin,
		.stop,
		.leaving .atlas-intro,
		.leaving .map-pins {
			transition: none;
		}
		.departure[open],
		:global(.voyage-line) {
			animation: none;
		}
		:global(.atlas-region) {
			transition: none;
		}
	}
</style>
