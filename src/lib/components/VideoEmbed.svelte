<!--
	Shows a YouTube video inside the page, with an optional caption and credit line.

		<VideoEmbed
			id="yGxqEyFMgTQ"
			title="Survey on Cyprus: a documentary of the Pyla-Koutsopetria Archaeological Project"
			caption="A documentary about the PKAP survey (27 min)."
			credit="David Pettegrew, via YouTube"
		/>

	`id` is the part after "v=" in a YouTube link (youtube.com/watch?v=<id>).
-->
<script lang="ts">
	interface Props {
		/** The YouTube video id. */
		id: string;
		/** What the video is, for screen readers. */
		title: string;
		caption?: string;
		/** Who made it, e.g. "David Pettegrew, via YouTube". */
		credit?: string;
		/** Second to start playing from. */
		start?: number;
	}

	let { id, title, caption, credit, start }: Props = $props();

	// The youtube-nocookie.com domain does not set YouTube cookies until the visitor plays the video.
	const src = $derived(
		`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}${start ? `?start=${start}` : ''}`
	);
</script>

<figure>
	<iframe
		{src}
		{title}
		loading="lazy"
		allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
		referrerpolicy="strict-origin-when-cross-origin"
		allowfullscreen
	></iframe>
	{#if caption || credit}
		<figcaption>
			{#if caption}<span class="caption">{caption}</span>{/if}
			{#if credit}<span class="credit">{credit}</span>{/if}
		</figcaption>
	{/if}
</figure>

<style>
	figure {
		margin: 2rem 0;
	}

	iframe {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		background: #000;
		box-shadow: var(--shadow-sm);
	}

	figcaption {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		margin-top: 0.6rem;
		font-size: 0.95rem;
		line-height: 1.4;
	}

	.caption {
		font-style: italic;
	}

	.credit {
		font-size: 0.85rem;
		color: var(--color-muted);
	}
</style>
