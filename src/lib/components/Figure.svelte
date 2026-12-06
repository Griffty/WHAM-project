<!--
	An image with a caption and a required credit line.

		<Figure
			src="/images/cyprus/kourion-theatre.jpg"
			alt="The Roman theatre at Kourion, seen from the top rows"
			caption="The theatre at Kourion."
			credit="Photo: Jane Doe"
			creditUrl="https://commons.wikimedia.org/wiki/File:…"
			license="CC BY-SA 4.0"
			licenseUrl="https://creativecommons.org/licenses/by-sa/4.0"
			source="Wikimedia Commons"
		/>

	Shows: "Photo: Jane Doe, CC BY-SA 4.0, via Wikimedia Commons", with the name linking to
	creditUrl and the license linking to licenseUrl. license, licenseUrl and source are optional;
	credit can also hold the whole line as plain text.

	Optional layout props:
		width="420px"   shrinks the figure (any CSS width; centered when smaller than the column)
		rotate={90}     turns the image clockwise by 90, 180 or 270 degrees

	`src` is either a file in the static/ folder (starting with "/") or a full https:// URL.
-->
<script lang="ts">
	import { asset } from '$app/paths';

	interface Props {
		/** "/images/<region>/<file>.jpg" for files in static/, or a full https:// URL. */
		src: string;
		/** What the image shows, for screen readers. */
		alt: string;
		caption?: string;
		/** Who made it, e.g. "Photo: Jane Doe" (or the whole credit line as plain text). */
		credit: string;
		/** Link to the image's source page; makes `credit` a link. */
		creditUrl?: string;
		/** License name, e.g. "CC BY-SA 4.0". */
		license?: string;
		/** Link to the license; makes `license` a link. */
		licenseUrl?: string;
		/** Where the image came from, e.g. "Wikimedia Commons" (shown as "via …"). */
		source?: string;
		/** Maximum width of the figure, e.g. "420px" or "60%". Defaults to the full column. */
		width?: string;
		/** Clockwise rotation in degrees. */
		rotate?: 0 | 90 | 180 | 270;
	}

	let {
		src,
		alt,
		caption,
		credit,
		creditUrl,
		license,
		licenseUrl,
		source,
		width,
		rotate = 0
	}: Props = $props();

	const url = $derived(/^https?:\/\//.test(src) ? src : asset(src));

	let naturalWidth = $state(0);
	let naturalHeight = $state(0);

	const sideways = $derived(rotate === 90 || rotate === 270);
	// A sideways image takes the space of its rotated shape, which needs its real size,
	// so it stays hidden until that is known instead of jumping after it loads.
	const measured = $derived(naturalWidth > 0 && naturalHeight > 0);
	/** Width divided by height, as the image appears after rotating. */
	const shownRatio = $derived(
		measured ? (sideways ? naturalHeight / naturalWidth : naturalWidth / naturalHeight) : 0
	);

	let dialog: HTMLDialogElement | undefined = $state();
	let open = $state(false);

	function enlarge() {
		open = true;
		dialog?.showModal();
	}
</script>

{#snippet picture(enlarged: boolean)}
	<div
		class="frame"
		class:sideways={sideways && measured}
		class:pending={sideways && !measured}
		style:aspect-ratio={(sideways || enlarged) && measured ? shownRatio : undefined}
		style:width={enlarged && measured ? `min(92vw, calc((100dvh - 8rem) * ${shownRatio}))` : undefined}
		style:--turned-width={sideways && measured ? `${(naturalWidth / naturalHeight) * 100}%` : undefined}
	>
		{#if enlarged}
			<img src={url} {alt} style:rotate={rotate ? `${rotate}deg` : undefined} />
		{:else}
			<img
				src={url}
				{alt}
				loading="lazy"
				bind:naturalWidth
				bind:naturalHeight
				style:rotate={rotate ? `${rotate}deg` : undefined}
			/>
		{/if}
	</div>
{/snippet}

<figure style:max-width={width}>
	<button
		type="button"
		class="enlarge"
		aria-haspopup="dialog"
		title="Click to enlarge"
		onclick={enlarge}
	>
		{@render picture(false)}
	</button>

	<!-- Closes with Escape, the close button, or a click on the dark area around the image. -->
	<dialog
		bind:this={dialog}
		class="lightbox"
		aria-label={alt}
		onclose={() => (open = false)}
		onclick={(event) => {
			if (event.target === event.currentTarget) dialog?.close();
		}}
	>
		<button type="button" class="close" aria-label="Close" onclick={() => dialog?.close()}>
			<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
				<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
			</svg>
		</button>
		{#if open}
			{@render picture(true)}
			<a class="original" href={url} target="_blank" rel="noopener noreferrer">Open original</a>
		{/if}
	</dialog>

	<figcaption>
		{#if caption}<span class="caption">{caption}</span>{/if}

    <!-- Kept on few lines on purpose: line breaks here would add spaces before the commas. -->
		<span class="credit"
			>{#if creditUrl}<a href={creditUrl} target="_blank" rel="noopener noreferrer">{credit}</a
				>{:else}{credit}{/if}{#if license}, {#if licenseUrl}<a
						href={licenseUrl}
						target="_blank"
						rel="noopener noreferrer license">{license}</a
					>{:else}{license}{/if}{/if}{#if source}, via {source}{/if}</span
		>
	</figcaption>
</figure>

<style>
	figure {
		margin: 2rem auto;
	}

	img {
		display: block;
		width: 100%;
		height: auto;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
		box-shadow: var(--shadow-sm);
	}

	.frame.sideways {
		position: relative;
	}

	/* The unrotated image is as wide as the frame is tall, then turned into place. */
	.sideways img {
		position: absolute;
		top: 50%;
		left: 50%;
		width: var(--turned-width);
		translate: -50% -50%;
	}

	.pending {
		visibility: hidden;
	}

	.enlarge {
		display: block;
		width: 100%;
		padding: 0;
		border: none;
		background: none;
		cursor: zoom-in;
	}

	.enlarge:focus-visible {
		outline: 2px solid var(--color-accent);
		outline-offset: 4px;
		border-radius: var(--radius);
	}

	.lightbox {
		max-width: 100vw;
		max-height: 100dvh;
		padding: 3.5rem 1rem 1rem;
		border: none;
		background: transparent;
		overflow: visible;
	}

	.lightbox[open] {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
	}

	.lightbox::backdrop {
		background: rgb(0 0 0 / 0.85);
	}

	.lightbox img {
		box-shadow: none;
	}

	.close {
		position: fixed;
		top: 1rem;
		right: 1rem;
		display: grid;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		padding: 0;
		border: none;
		border-radius: 50%;
		background: rgb(255 255 255 / 0.12);
		color: #fff;
		cursor: pointer;
	}

	.close:hover {
		background: rgb(255 255 255 / 0.25);
	}

	.original {
		color: var(--color-accent);
		font-size: 0.95rem;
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

	.credit a {
		color: inherit;
	}
</style>
