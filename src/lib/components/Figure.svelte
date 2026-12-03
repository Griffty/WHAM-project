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
	}

	let { src, alt, caption, credit, creditUrl, license, licenseUrl, source }: Props = $props();

	const url = $derived(/^https?:\/\//.test(src) ? src : asset(src));
</script>

<figure>
	<img src={url} {alt} loading="lazy" />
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
		margin: 2rem 0;
	}

	img {
		width: 100%;
		height: auto;
		border: 1px solid var(--color-border);
		border-radius: var(--radius);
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

	.credit a {
		color: inherit;
	}
</style>
