# Using Timeline on region pages

`Timeline` shows a selectable list of dates and titles beside one event's details.
The first event opens automatically. Add it inside any `RegionPage` snippet.

## Add a timeline

In a region's `+page.svelte`, import the component and define its events in the
existing `<script lang="ts">` block:

```svelte
<script lang="ts">
  import RegionPage from '$lib/components/RegionPage.svelte';
  import Timeline, { type TimelineEvent } from '$lib/components/Timeline.svelte';

  const events: TimelineEvent[] = [
    {
      id: 'first-event',
      date: '1st century BCE',
      title: 'Your first event',
      description: 'Explain what happened and why it matters.'
    },
    {
      id: 'second-event',
      date: '1st century CE',
      title: 'Your next event',
      description: 'Add your researched details here.'
    }
  ];
</script>

<RegionPage region="Your region" author="Your name">
  {#snippet history()}
    <p>Your introduction to the region's history.</p>
    <Timeline title="Regional history" intro="Select a date to explore." {events} />
  {/snippet}
</RegionPage>
```

If the page already has a script, `RegionPage`, and a `history` snippet, add the
import, event array, and `<Timeline>` to those existing blocks.

## Event fields

| Field | Required | What to put here |
| --- | --- | --- |
| `id` | Yes | A unique, stable name such as `'roman-garrison'`. |
| `date` | Yes | A readable date, approximate date, or range. |
| `title` | Yes | A short label for the date list and detail heading. |
| `description` | Yes | Plain text. Use `\n\n` inside a string for paragraph breaks. |
| `source` | No | `{ label: 'Source name', href: 'https://…' }`. |
| `image` | No | The image object shown below. |

Keep events in chronological order yourself. The component displays your array
in its existing order; it does not parse or sort BCE/CE dates. The first array
item is the initial selection. An empty array shows “Timeline events coming soon.”

## Add an image and source

Add these optional fields to an event. Put the image in `static/images/cyprus/`
first, or use a full HTTPS image URL:

```ts
image: {
  src: '/images/cyprus/your-photo.jpg',
  alt: 'Describe what the photograph shows',
  caption: 'A short caption explaining the image.',
  credit: 'Photo: Photographer name, CC BY-SA 4.0',
  creditUrl: 'https://example.com/original-image-page',
  width: 1200,
  height: 800
},
source: {
  label: 'Author, article title',
  href: 'https://example.com/article'
}
```

An image requires `src`, `alt`, and `credit`. Caption, credit link, width, and
height are optional. Use the image's real dimensions to reserve space while it
loads. Static paths start with `/images/…`; the component adds the site's hosting
base path automatically. Do not add `/eastmedfall2026` yourself.

Clicking the image opens a larger view. Close it with the Close button or Escape.

## Behavior and styling

- Selecting a date replaces the open details; clicking it again keeps it open.
- Up/Down arrows move between dates; Home/End select the first/last event.
- On narrow phones, the date list appears above the selected details.
- Colors and fonts come from `src/app.css`, including light and dark themes.
- Animations respect the reader's reduced-motion preference.

See `src/routes/black-sea/+page.svelte` for the researched six-event example.
Run `pnpm dev` to preview the page and `pnpm build` to check the production build.
