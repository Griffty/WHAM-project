<script lang="ts">
	import { page } from '$app/state';
	import { pageUrl } from '$lib/links';
	import { regions, type JourneyRegion } from '$lib/map/journey';

	const index = $derived(regions.findIndex(region => region.route === page.route.id));
	const current = $derived(regions[index]);
	const previous = $derived(index > 0 ? regions[index - 1] : undefined);
	const next = $derived(index >= 0 ? regions[index + 1] : undefined);

	// The map consumes these IDs, animates the journey, and opens the preview.
	function journeyUrl(destination: JourneyRegion) {
		const params = new URLSearchParams({ from: current.id, to: destination.id });
		return `${pageUrl('/')}?${params}`;
	}
</script>

{#if current}
	<nav id="journey-navigation" class="journey-pager" aria-label="Continue the journey">
		<div class="pager-heading">
			<div>
				<p class="eyebrow">The voyage</p>
				<h2>Continue the journey</h2>
			</div>
			<a class="atlas-link" href={pageUrl('/')}>Return to the atlas</a>
		</div>
		<p class="pager-intro">Follow the route on the map to discover your next shore.</p>
		<div class="pager-stops">
			{#if previous}
				<a
					class="journey-stop previous"
					href={journeyUrl(previous)}
					aria-label="Previous stop: {previous.label}, via the atlas"
				>
					<span class="stop-direction">Previous stop</span>
					<span class="stop-name">{previous.label}</span>
					<span class="stop-place">{previous.subtitle}</span>
				</a>
			{/if}
			{#if next}
				<a
					class="journey-stop next"
					href={journeyUrl(next)}
					aria-label="Next stop: {next.label}, via the atlas"
				>
					<span class="stop-direction">Next stop</span>
					<span class="stop-name">{next.label}</span>
					<span class="stop-place">{next.subtitle}</span>
				</a>
			{/if}
		</div>
	</nav>
{/if}

<style>
	.journey-pager {
		position: relative;
		margin-top: 3rem;
		padding-top: 2.25rem;
	}

	.journey-pager::before {
		content: '';
		position: absolute;
		inset: 0 0 auto;
		height: 12px;
		background: var(--pattern-meander) repeat-x;
		opacity: 0.45;
	}

	.pager-heading {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.eyebrow,
	.stop-direction {
		font-family: var(--font-display);
		font-size: 0.8rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--color-accent);
	}

	.eyebrow {
		margin: 0 0 0.3rem;
	}
	h2 {
		margin: 0;
		font-size: 1.5rem;
	}
	.atlas-link {
		font-size: 1rem;
	}
	.pager-intro {
		margin: 0.75rem 0 1.5rem;
		color: var(--color-muted);
	}

	.pager-stops {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	.journey-stop {
		display: grid;
		align-content: start;
		gap: 0.4rem;
		padding: 1.25rem;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: var(--color-surface);
		color: var(--color-text);
		text-decoration: none;
		transition:
			transform 180ms ease,
			border-color 180ms ease,
			background-color 180ms ease;
	}

	.journey-stop:hover {
		transform: translateY(-3px);
		border-color: var(--color-accent);
		background: var(--color-primary-soft);
	}

	.stop-name {
		font-family: var(--font-display);
		font-size: clamp(1.1rem, 3vw, 1.4rem);
	}

	.stop-place {
		color: var(--color-muted);
		font-size: 1rem;
		line-height: 1.4;
	}
	.next {
		grid-column: 2;
		text-align: right;
	}

	@media (max-width: 560px) {
		.pager-stops {
			grid-template-columns: 1fr;
		}
		.next {
			grid-column: auto;
			text-align: left;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.journey-stop {
			transition: none;
		}
		.journey-stop:hover {
			transform: none;
		}
	}
</style>
