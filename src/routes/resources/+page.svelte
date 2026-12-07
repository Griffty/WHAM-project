<!--
	Explore further: links to other websites about each region (spec Part A #9, "suggestions of other websites").
	To add a link, add { title, url, publisher } to a region's list below. `note` is optional and shows
	as a line under the link.
-->
<script lang="ts">
	import Meta from '$lib/components/Meta.svelte';
	import { pageUrl } from '$lib/links';
	import { regions } from '$lib/map/journey';

	interface Link {
		title: string;
		url: string;
		/** Who runs the website, e.g. "UNESCO World Heritage Centre". */
		publisher: string;
		/** Optional one-line description, written by the page owner. */
		note?: string;
	}

	// Keyed by the region ids in $lib/map/journey, so the lists follow the map's order.
	const links: Record<string, Link[]> = {
		cyprus: [
			{
				title: 'Pyla-Koutsopetria Archaeological Project I: Pedestrian Survey',
				url: 'https://opencontext.org/projects/3f6dcd13-a476-488e-ed10-47d25513fcb2',
				publisher: 'Open Context'
			},
			{
				title: 'The Cesnola Collection at The Metropolitan Museum of Art',
				url: 'https://www.metmuseum.org/essays/the-cesnola-collection-at-the-metropolitan-museum-of-art',
				publisher: 'The Metropolitan Museum of Art'
			}
		],
		ephesus: [
			{
				title: 'Ephesus',
				url: 'https://whc.unesco.org/en/list/1018',
				publisher: 'UNESCO World Heritage Centre'
			},
			{
				title: 'Exploring Ephesos: Research History',
				url: 'https://www.oeaw.ac.at/en/oeai/institute/branches/ephesos/research-history',
				publisher: 'Austrian Archaeological Institute'
			}
		],
		galatia: [
			{
				title: 'Pessinus (Ballihisar)',
				url: 'https://www.livius.org/articles/place/pessinus-ballihisar/',
				publisher: 'Livius.org'
			},
			{
				title: 'Hall of the Galatian',
				url: 'https://www.museicapitolini.org/en/node/2517',
				publisher: 'Capitoline Museums'
			}
		],
		'black-sea': [
			{
				title: 'Ancient City of Tauric Chersonese and its Chora',
				url: 'https://whc.unesco.org/en/list/1411',
				publisher: 'UNESCO World Heritage Centre'
			},
			{
				title: 'Olbia',
				url: 'https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CO%5CL%5COlbia.htm',
				publisher: 'Internet Encyclopedia of Ukraine'
			}
		]
	};
</script>

<Meta title="Explore further" description="Websites to explore for each region of Rome's eastern empire." />

<header class="page-header">
	<p class="eyebrow">Resources</p>
	<h1>Explore further</h1>
</header>

{#each regions as region (region.id)}
	{#if links[region.id]?.length}
		<section class="region-links">
			<h2><a href={pageUrl(region.route)}>{region.label}</a></h2>
			<ul>
				{#each links[region.id] as link (link.url)}
					<li>
						<a href={link.url} target="_blank" rel="noopener noreferrer">{link.title}</a>
						<span class="publisher">{link.publisher}</span>
						{#if link.note}<p class="note">{link.note}</p>{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/if}
{/each}

<style>
	.page-header {
		margin-bottom: 2.5rem;
	}

	.eyebrow {
		margin: 0 0 0.25rem;
		font-family: var(--font-display);
		font-size: 0.8rem;
		font-weight: 700;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--color-accent);
	}

	.region-links {
		margin-bottom: 2.5rem;
	}

	h2 a {
		color: inherit;
		text-decoration: none;
	}

	h2 a:hover {
		color: var(--color-primary);
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		padding: 0.75rem 0;
		border-bottom: 1px solid var(--color-border);
	}

	li > a {
		font-size: 1.1rem;
	}

	.publisher {
		display: block;
		font-size: 0.9rem;
		color: var(--color-muted);
	}

	.note {
		margin: 0.35rem 0 0;
	}
</style>
