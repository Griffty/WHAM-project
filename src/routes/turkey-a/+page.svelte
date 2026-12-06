<!--
	Ephesus region page, written by Aidan.

	Replace each [bracketed] placeholder with your own text. Use normal HTML inside each section:
	<p> for paragraphs, <h3> for sub-headings, <ul>/<li> for lists, and MLA in-text citations like (Smith 42).

	Images: put the file in static/images/turkey-a/ and add it like this (the credit is required):
		<Figure
			src="/images/turkey-a/my-photo.jpg"
			alt="What the image shows"
			caption="Short caption."
			credit="Photo: Name, CC BY-SA 4.0, via Wikimedia Commons"
			creditUrl="https://link-to-the-source-page"
		/>

	Once you've picked your famous building and artifact, add their names, e.g.
	buildingName="Library of Celsus" — they appear in the section V and VI headings.
-->
<script lang="ts">
	import RegionPage from '$lib/components/RegionPage.svelte';
	import Figure from '$lib/components/Figure.svelte';
    import Timeline, { type TimelineEvent } from '$lib/components/Timeline.svelte';

	const references = {
		library: 'https://www.worldhistory.org/Library_of_Celsus/'

	};

	const historyEvents: TimelineEvent[] = [
		{
			id: 'Beginning of the Library',
			date: '114 CE',
			title: 'Construction of the Library is Commisioned',
			description: 'The Library of Celsus was commissioned by Tiberius Julius Celsus Polemaeanus, a Roman senator and governor of the province of Asia. The library was built to honor his father, Celsus, who had died the same year and was buried in a tomb beneath the library.',
			source: { label: '"Library of Celsus"', href: references.library }
		},
		{
			id: 'Connection to Christianity',
			date: '1st c. CE',
			title: 'Introduction of Christianity',
			description: 'The library became a center for the spread of Christianity when Paul the Apostle came to Ephesus in the 1st century CE. Due to the religions reliability on written texts, the library was a resource for christians continuing the religion through writing being housed in the library.',
			source: { label: '"Library of Celsus"', href: references.library }
		},
		{
			id: 'Gothic Invasion',
			date: '262 CE',
			title: 'Destruction of the Library',
			description: 'During the Gothic invasion of the city, the library was destroyed by a raging fire leaving it in ruin. It was later rebuilt in late 4th century CE and continued to serve its purpose as a tomb and center for written texts.',
			source: { label: '"Library of Celsus"', href: references.library }
		},
		{
			id: 'Rebuilding of the Library',
			date: 'Late 4th c. CE',
			title: 'Rebuilding of the Library and Continued Use',
			description: 'The library was rebuilt in the late 4th century CE with additions being made to the front facade. This iteration of the library continued to serve a role in the spread of Christianity hosting a council of bishops in 431 CE. A basilica was added in 6th century CE. ',
			source: { label: '"Library of Celsus"', href: references.library }
		},
		{
			id: 'Further Destruction',
			date: '10th c. CE',
			title: 'Further Destruction of the Library',
			description: 'In the 10th century CE, the library was destroyed again by an earthquake. The library was not rebuilt after this event and continued to be in ruins until modern excavations began in the 20th century.',
			source: { label: '"Library of Celsus"', href: references.library }
		},
		{
			id: 'Excavation of the Library',
			date: '1904 CE',
			title: 'Modern Excavation of the Library',
			description: 'Modern excavations of the Library of Celsus began in 1904, revealing the structure and artifacts that had been buried for centuries. The facade of the library was partially reassembled and later partially restored. Statues in the library were taken to Vienna and replaced by copies that stand in the ruins today.',
			source: { label: '"Library of Celsus"', href: references.library }
		}
	];
</script>
	
<RegionPage
	region="Ephesus"
	author="Aidan"
	summary="Ephesus served as the administrative and trade hub for the Roman Empire during the 1st-3rd centuries AD."
	buildingName="Library of Celsus"
	artifactName="Statue of Artemis Ephesus"
	>
	{#snippet history()}
		<p>
			Under Roman rule, Ephesus became an administrative center for the Roman Province of Asia. It
			operated as an administrative center being a part of the Roman imperial system while preserving
			the Greek language and ways of life, bringing both cultures together. Because of its massive
			trading economy, Ephesus became very wealthy under Roman rule, enabling trade throughout Europe,
			Asia, and into Africa.
		</p>
	{/snippet}

	{#snippet geography()}
		<p>
			Located in a valley near the Aegean coast, Ephesus had a natural border from the hills and
			mountains while being an epicenter for trade throughout Asia Minor. The climate during the
			different seasons allowed for the cultivation of different crops such as olives, grapes,
			cereals, etc. Timber surrounded the city, making it a valuable resource for building homes
			within the city's walls and also allowing for its trade using the maritime trade routes on the
			Aegean Sea. The fertile ground, coastline access, and important natural resource placement are
			all reasons that Ephesus was able to prosper under the Roman Empire and make the city an
			epicenter for trade, business, and growth.
		</p>
	{/snippet}

	{#snippet sites()}
		<p>
			The Temple of Artemis was one of the most significant religious sites in the easter Roman Empire during the time. 
			Dedicated to Artemis of Ephesus whose worship combined Greek religious traditions with older Anatolian beliefs. 
			During the 1st through 3rd century AD the temple reflected more than just a place of worship and 
			instead was a reflection of the Roman Empires vast range of activity and identity. 
			The construction of the temple predates the Romans however it continued to serve as a symbol of Ephesus bringing 
			travellers from different parts of the ancient world. Its marble architecture 
			represented the artistic achievements of the earlier Greek civilizations and continues to prove the architectural advancements made 
			throughout history. The Temple of Artemis served as a cultural anchor for Ephesus, influencing its religion,
			economy, social life, and identity within the Roman Empire during their occupation.
		</p>
		<p2>	
			Explore the geography and important sites of Ephesus in this interactive map below. Click on 
				different icons to learn about different parts of the ancient city.
			<iframe
				width="838" height="700" data-original-width="838" data-original-height="700"
				src="https://www.thinglink.com/view/scene/2184379995206452068" title="Image of Ephesus Geography" style="border: none;"
				allowfullscreen scrolling="no" allow="gyroscope; accelerometer; magnetometer"
			>
			</iframe>
			<script 
				async src="//cdn.thinglink.me/jse/responsive.js">
			</script>
		</p2>
		 
	{/snippet}

	{#snippet artifactTypes()}
		<p>
			Archaeological excavations in Ephesus have found many artifacts such as ceramics, metal tools, coins, glassware,
			and animal bones. Pottery such as pots, bowls, plates, cups, and oil lamps have been found both made within Ephesus and 
			imported from trades. These antiques reflect the city's trade connections as this was a large part of the economy during 
			this time. The metal tools found include a variety of iron and bronze nails, tools, and household and construction objects. 
			These artifacts demonstrate craftmanship found throughout the Roman Empire during this time and the technological advancements
			made throughout 1st-3rd AD. Roman coins found show evidence of trade and monetary circulation during this time proving that the 
			economy thrived in this area. Animal bones help researchers identify different dietary, livestock, and agricultural practices in 
			the area. Glassware such as religious figurines, oil lamps, and glass vessels show everyday household and religious activities 
			along with different cultural traditions found during this time. These different artifacts found by archaeological excavations
			demonstrate the economic activities, technological development, cultural traditions, and connections to the greater Roman Empire. 
		</p>
	{/snippet}

	{#snippet building()}
		<p>
			The Library of Celsus was built in 114-117 CE after Roman Senator Tiberius Julius Celsus
			Polemaeanus. Aside from being his burial place, it also served as a collection of roughly 12000
			scrolls. Due to this large amount of writing being saved, the library was vital in the rise of
			Christianity during this time. In 262 CE, a fire during the Gothic invasion destroyed the
			library, leaving it in ruins to be rebuilt.
		</p>
		<Timeline
			title="Library of Celsus"
			intro="From Greek foundations to the Eastern Roman period. Century dates mark broader changes rather than a single year."
			events={historyEvents}
		/>
	{/snippet}

	{#snippet artifact()}
		<p>
			A relevant artifact during this time is the statue of Artemis Ephesia representing the Goddess
			Artemis. Made in approximately 98-117 AD and made of marble, this statue stands at 9.6 feet tall
			and is associated with the city's religious and civic identity ("Artemis of Ephesus"). This representation wears an elaborate
			headpiece with her arms extended outward, different than the normal representation of Artemis where she is a
			Greek hunting Goddess associated with a bow. On her clothes are decorative images of animals and symbolic figures
			showing the Goddesses association with nature, animals, and protection of the city. The detailed craftmanship of 
			the statue show the artistic techniques during the time and the technological advancements made to create the statue
			and its elaborate creation. Currently, the statue resides in the Ephesus Archaeological Museum in Selçuk, Turkey.
		</p>
	{/snippet}

	{#snippet ethics()}
		<p>
			The Library of Celsus is one of Turkey's top tourist attractions today, which brings a lot of money into the city. This also means 
			that the foot traffic can affect the historic site and its architectural integrity. The attention this site has brought to the community 
			can be seen as both a good and bad thing through an ethical lens: it brings money and recognition to the city, but the historic place is 
			being worn down in the process. Currently, Turkey is taking action to limit the environmental impact and visitor numbers per day in order 
			to minimize the damage done to the site and surrounding area (Library of Celsus). This limitation will look to maximize the educational 
			value that tourists get from this site as well as the experience of seeing this historical landmark while also keeping the revenue stream 
			flowing to keep the city prosperous. 
		</p>

	{/snippet}

	{#snippet sources()}
		<p>
			"Artemis of Ephesus (So-Called Great Artemis)." <i>History of Ancient Rome</i>, photograph by
			Egisto Sani, 2018, <a href="https://ancientrome.ru/art/artworken/img.htm?id=9171">https://ancientrome.ru/art/artworken/img.htm?id=9171</a>.
		</p>
		<p>
			Cartwright, Mark. "Library of Celsus." <i>World History Encyclopedia</i>, 22 July 2019, <a href="https://www.worldhistory.org/Library_of_Celsus/">https://www.worldhistory.org/Library_of_Celsus/</a>.
		</p>
		<p>
			---. "Temple of Artemis at Ephesus." <i>World History Encyclopedia</i>, 26 July 2018,
			<a href="https://www.worldhistory.org/Temple_of_Artemis_at_Ephesus/">https://www.worldhistory.org/Temple_of_Artemis_at_Ephesus/</a>.
		</p>
		<p>
			"Ephesus." <i>Britannica Library</i>, Encyclopædia Britannica, 10 June 2026,
			<a href="https://libraries-state-ma-us.ezproxywit.flo.org/login?eburl=https%3A%2F%2Flibrary-eb-com.ezproxywit.flo.org&ebtarget=%2Flevels%2Freferencecenter%2Farticle%2FEphesus%2F32766&ebboatid=301286">https://libraries-state-ma-us.ezproxywit.flo.org/login?eburl=https%3A%2F%2Flibrary-eb-com.ezproxywit.flo.org&ebtarget=%2Flevels%2Freferencecenter%2Farticle%2FEphesus%2F32766&ebboatid=301286</a>.
		</p>
		<p>
			"Ephesus." <i>UNESCO World Heritage Centre</i>, <a href="https://whc.unesco.org/en/list/1018/">https://whc.unesco.org/en/list/1018/</a>.	
		</p>
		<p>
			“Library of Celsus (Ephesus) History.” <i>TravelSetu.Com - Personalized Tour Packages From Multiple Local Destination Experts</i> <a href="https://travelsetu.com/guide/library-of-celsus-tourism/library-of-celsus-tourism-history">https://travelsetu.com/guide/library-of-celsus-tourism/library-of-celsus-tourism-history</a>.
		</p>
	{/snippet}
</RegionPage>