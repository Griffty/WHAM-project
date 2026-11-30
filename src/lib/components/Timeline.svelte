<!--
	Events appear in the order provided. Dates can be BCE, CE, or ranges.
	The first event opens by default; selecting another date replaces the visible details.
	Optional images accept a static/ path or https:// URL, with alt text and a credit.
	Example: <Timeline title="Regional history" events={historyEvents} />
-->
<script lang="ts" module>
	export interface TimelineImage {
		src: string;
		alt: string;
		caption?: string;
		credit: string;
		creditUrl?: string;
		width?: number;
		height?: number;
	}

	export interface TimelineEvent {
		id: string;
		date: string;
		title: string;
		description: string;
		image?: TimelineImage;
		source?: { label: string; href: string };
	}
</script>

<script lang="ts">
	import { asset } from '$app/paths';
	import { onDestroy, tick } from 'svelte';

	interface Props {
		events: readonly TimelineEvent[];
		title?: string;
		intro?: string;
	}

	let { events, title = 'Through the centuries', intro }: Props = $props();
	const uid = $props.id();
	let selectedId = $state<string | null>(null);
	let eventList: HTMLDivElement | undefined = $state();
	let detailContainer: HTMLDivElement | undefined = $state();
	let panelAnimation: Animation | undefined;
	let selectionVersion = 0;
	const selectedIndex = $derived(Math.max(0, events.findIndex((event) => event.id === selectedId)));
	let lightbox: HTMLDialogElement | undefined = $state();
	let activeImage: TimelineImage | null = $state(null);
	const imageUrl = (src: string) => /^https?:\/\//.test(src) ? src : asset(src);

	onDestroy(() => {
		selectionVersion++;
		panelAnimation?.cancel();
	});

	async function select(index: number, focus = false) {
		const event = events[index];
		if (!event) return;
		if (focus) eventList?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index]?.focus();
		if (index === selectedIndex) return;

		// Measure the current animated height so rapid selections continue smoothly.
		const version = ++selectionVersion;
		const previousHeight = detailContainer?.getBoundingClientRect().height;
		panelAnimation?.cancel();
		selectedId = event.id;
		await tick();
		if (version !== selectionVersion || !detailContainer || previousHeight === undefined) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		panelAnimation = detailContainer.animate(
			[{ height: `${previousHeight}px` }, { height: `${detailContainer.getBoundingClientRect().height}px` }],
			{ duration: 300, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
		);
	}

	function handleKeydown(event: KeyboardEvent, index: number) {
		let next: number;
		switch (event.key) {
			case 'ArrowDown':
				next = (index + 1) % events.length;
				break;
			case 'ArrowUp':
				next = (index - 1 + events.length) % events.length;
				break;
			case 'Home':
				next = 0;
				break;
			case 'End':
				next = events.length - 1;
				break;
			default:
				return;
		}
		event.preventDefault();
		select(next, true);
	}

	function openImage(image: TimelineImage) {
		activeImage = image;
		lightbox?.showModal();
	}
</script>

<div class="timeline" role="region" aria-labelledby="{uid}-title">
	<header class="timeline-header">
		<p class="eyebrow">Chronology</p>
		<h3 id="{uid}-title">{title}</h3>
		{#if intro}<p class="intro">{intro}</p>{/if}
	</header>

	{#if events.length}
		<div class="timeline-body">
			<div bind:this={eventList} class="events" role="tablist" aria-label={title} aria-orientation="vertical">
				{#each events as event, index (event.id)}
					<button
						type="button"
						class="event-tab"
						style:--event-index={index}
						role="tab"
						id="{uid}-tab-{index}"
						aria-selected={selectedIndex === index}
						aria-controls="{uid}-event-{index}"
						tabindex={selectedIndex === index ? 0 : -1}
						onclick={() => select(index)}
						onkeydown={(keyboardEvent) => handleKeydown(keyboardEvent, index)}
					>
						<span class="marker" aria-hidden="true"></span>
						<span class="date">{event.date}</span>
						<span class="event-title">{event.title}</span>
					</button>
				{/each}
			</div>
			<div bind:this={detailContainer} class="details">
				{#each events as event, index (event.id)}
					<div
						class="event-panel"
						role="tabpanel"
						id="{uid}-event-{index}"
						aria-labelledby="{uid}-tab-{index}"
						hidden={selectedIndex !== index}
						tabindex="0"
					>
						<p class="detail-date">{event.date}</p>
						<h4>{event.title}</h4>
						<p class="description">{event.description}</p>
						{#if event.image}
							<figure>
								<button
									type="button"
									class="image-button"
									aria-label="Enlarge image: {event.image.alt}"
									aria-haspopup="dialog"
									onclick={() => event.image && openImage(event.image)}
								>
									<img src={imageUrl(event.image.src)} alt={event.image.alt} width={event.image.width} height={event.image.height} loading="lazy" />
									<span class="image-hint" aria-hidden="true">View image <span>↗</span></span>
								</button>
								<figcaption>
									{#if event.image.caption}<span class="caption">{event.image.caption}</span>{/if}
									<span class="credit">
										{#if event.image.creditUrl}
											<a href={event.image.creditUrl}>{event.image.credit}</a>
										{:else}
											{event.image.credit}
										{/if}
									</span>
								</figcaption>
							</figure>
						{/if}
						{#if event.source}
							<a class="source" href={event.source.href}>Source: {event.source.label} <span aria-hidden="true">↗</span></a>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	{:else}
		<p class="empty">Timeline events coming soon.</p>
	{/if}
</div>

<dialog bind:this={lightbox} class="lightbox" aria-label="Expanded timeline image" onclose={() => activeImage = null}>
	<div class="lightbox-toolbar">
		<span>Image detail</span>
		<button type="button" class="close" onclick={() => lightbox?.close()}>Close <span aria-hidden="true">×</span></button>
	</div>
	{#if activeImage}
		<figure class="expanded-figure">
			<img src={imageUrl(activeImage.src)} alt={activeImage.alt} width={activeImage.width} height={activeImage.height} />
			<figcaption>
				{#if activeImage.caption}<span class="caption">{activeImage.caption}</span>{/if}
				<span class="credit">
					{#if activeImage.creditUrl}
						<a href={activeImage.creditUrl}>{activeImage.credit}</a>
					{:else}
						{activeImage.credit}
					{/if}
				</span>
			</figcaption>
		</figure>
	{/if}
</dialog>

<style>
	.timeline {
		min-width: 0;
		margin-block: 2rem;
		overflow-wrap: anywhere;
	}

	.timeline-header {
		margin-bottom: 2rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--color-border);
	}

	.eyebrow {
		margin: 0 0 0.5rem;
		font-family: var(--font-display);
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--color-primary);
	}

	h3 { margin: 0; font-size: 1.45rem; }

	.intro {
		max-width: 55ch;
		margin: 0.75rem 0 0;
		font-size: 1rem;
		color: var(--color-muted);
	}

	.timeline-body {
		display: grid;
		grid-template-columns: minmax(10rem, 1fr) minmax(0, 2fr);
		gap: 1.5rem;
	}

	.events {
		position: relative;
		align-self: start;
		min-width: 0;
	}

	.events::before {
		content: '';
		position: absolute;
		left: 1.1rem;
		top: 1.2rem;
		bottom: 2rem;
		width: 1px;
		background: var(--color-border);
		transform-origin: top;
		animation: line-grow 0.55s cubic-bezier(0.22, 1, 0.36, 1) backwards;
	}

	.event-tab {
		position: relative;
		display: grid;
		gap: 0.3rem;
		width: 100%;
		min-height: 64px;
		padding: 0.8rem 0.8rem 0.8rem 2.25rem;
		border: 0;
		border-radius: var(--radius);
		background: transparent;
		text-align: left;
		overflow-wrap: anywhere;
		cursor: pointer;
		transition: transform 0.2s ease;
		animation: event-enter 0.38s ease backwards;
		animation-delay: calc(var(--event-index) * 55ms);
	}

	.event-tab + .event-tab {
		margin-top: 0.4rem;
	}

	.event-tab:hover,
	.event-tab[aria-selected='true'] {
		background: var(--color-primary-soft);
	}

	.event-tab:hover {
		transform: translateX(2px);
	}

	.date {
		font-family: var(--font-display);
		font-size: 0.7rem;
		font-weight: 700;
		line-height: 1.5;
		color: var(--color-muted);
	}

	.event-title {
		font-size: 0.9rem;
		line-height: 1.35;
	}

	.event-tab[aria-selected='true'] .date {
		color: var(--color-primary);
	}

	.event-tab[aria-selected='true'] .event-title {
		font-weight: 600;
	}

	.marker {
		position: absolute;
		left: 0.75rem;
		top: 1.1rem;
		width: 0.7rem;
		height: 0.7rem;
		border: 2px solid var(--color-primary);
		border-radius: 50%;
		background: var(--color-bg);
		transition: background 0.2s ease, transform 0.2s ease;
	}

	.event-tab[aria-selected='true'] .marker {
		background: var(--color-primary);
		animation: marker-pulse 0.45s ease;
	}

	.details {
		min-width: 0;
		align-self: start;
		overflow: hidden;
		border-radius: var(--radius);
	}

	.event-panel {
		min-height: 18rem;
		padding: 1.25rem;
		border: 1px solid var(--color-border);
		border-top: 3px solid var(--color-primary);
		border-radius: var(--radius);
		background: var(--color-surface) var(--texture-paper);
		box-shadow: var(--shadow-sm);
	}

	.event-panel[hidden] {
		display: none;
	}

	.event-panel:focus-visible {
		outline-offset: -4px;
	}

	.event-panel:not([hidden]) {
		animation: detail-reveal 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
	}

	.detail-date {
		margin: 0 0 0.75rem;
		font-family: var(--font-display);
		font-size: 0.75rem;
		font-weight: 700;
		color: var(--color-primary);
	}

	h4 { margin: 0 0 0.75rem; font-size: 1.2rem; line-height: 1.4; }
	.description { margin: 0; font-size: 1.05rem; white-space: pre-line; }
	figure { margin: 1.25rem 0 0; }

	.image-button {
		position: relative;
		display: block;
		width: 100%;
		padding: 0;
		overflow: hidden;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: var(--color-surface);
		cursor: zoom-in;
	}

	img { display: block; width: 100%; height: auto; }

	.image-hint {
		position: absolute;
		right: 0.5rem;
		bottom: 0.5rem;
		padding: 0.2rem 0.5rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: var(--color-surface);
		font-size: 0.8rem;
	}

	.image-hint span { margin-left: 0.35rem; color: var(--color-primary); }

	figcaption {
		display: grid;
		gap: 0.2rem;
		margin-top: 0.6rem;
		font-size: 0.9rem;
		line-height: 1.4;
		color: var(--color-muted);
	}

	.caption { font-style: italic; }
	.credit { font-size: 0.8rem; }
	.credit a { color: inherit; }
	.source { display: inline-block; margin-top: 0.75rem; font-size: 0.9rem; }
	.empty { color: var(--color-muted); font-style: italic; }

	.lightbox {
		width: min(960px, calc(100% - 2rem));
		max-width: none;
		max-height: calc(100dvh - 2rem);
		padding: 1rem;
		overflow-y: auto;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: var(--color-surface);
		color: var(--color-text);
		box-shadow: var(--shadow-md);
		overflow-wrap: anywhere;
	}

	.lightbox::backdrop { background: rgb(20 15 10 / 0.8); }

	.lightbox-toolbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 0.75rem;
		font-family: var(--font-display);
		font-size: 0.8rem;
	}

	.close {
		min-height: 44px;
		padding: 0.4rem 0.75rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: var(--color-bg);
		cursor: pointer;
	}

	.close:hover { border-color: var(--color-primary); color: var(--color-primary); }
	.expanded-figure { margin: 0; }
	.expanded-figure img { max-height: 70dvh; object-fit: contain; }

	@media (max-width: 600px) {
		.timeline-body {
			grid-template-columns: 1fr;
			gap: 1rem;
		}

		.event-tab {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
			align-items: center;
			column-gap: 0.75rem;
			min-height: 48px;
			padding-block: 0.65rem;
		}

		.events::before {
			bottom: 1.5rem;
		}

		.marker {
			top: 1rem;
		}
	}

	@keyframes line-grow {
		from { transform: scaleY(0); }
		to { transform: scaleY(1); }
	}

	@keyframes event-enter {
		from { opacity: 0; transform: translateY(6px); }
		to { opacity: 1; transform: translateY(0); }
	}

	@keyframes marker-pulse {
		0% { transform: scale(1); }
		50% { transform: scale(1.15); }
		100% { transform: scale(1); }
	}

	@keyframes detail-reveal {
		from { opacity: 0; transform: translateY(8px); }
		to { opacity: 1; transform: translateY(0); }
	}

	@media (prefers-reduced-motion: reduce) {
		.events::before,
		.event-tab,
		.marker,
		.event-tab[aria-selected='true'] .marker,
		.event-panel:not([hidden]) {
			animation: none;
			transition: none;
		}

		.event-tab:hover {
			transform: none;
		}
	}
</style>
