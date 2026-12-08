<!-- Northern Black Sea coast of present-day Ukraine, including Crimea. -->
<script lang="ts">
	import Figure from '$lib/components/Figure.svelte';
	import RegionPage from '$lib/components/RegionPage.svelte';
	import Timeline, { type TimelineEvent } from '$lib/components/Timeline.svelte';

	const references = {
		olbia: 'https://www.encyclopediaofukraine.com/display.asp?linkpath=pagesO%5CL%5COlbia',
		bosporus: 'https://www.encyclopediaofukraine.com/display.asp?linkpath=pagesBOBosporanKingdom',
		chersonesos: 'https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CC%5CH%5CChersoneseTaurica',
		unesco: 'https://whc.unesco.org/en/list/1411/',
		conservation: 'https://whc.unesco.org/en/decisions/9129/',
		ethics: 'https://saa.org/SAAMember/Career-and-Practice/Principles-of-Archaeological-Ethics.aspx',
		war: 'https://www.academia.edu/2283529/M_G_Abramzon_M_Treister_N_I_Vinokurov_Two_Hoards_of_Coins_and_Jewellery_Items_from_the_Time_of_the_Roman_Bosporan_War_of_AD_45_49_from_the_Site_of_Artezian',
		tyras: 'https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%2FT%2FY%2FTyras.htm',
		garrison: 'https://cercetari-arheologice.ro/wp-content/uploads/2023/11/ca30_2_13_savalieva.pdf',
		army: 'https://swiatowitwuw.pl/en/issues/51-tom-51-nr-a-1/the-roman-army-in-tauric-chersonesos-city-and-burial-areas',
		theater: 'https://doi.org/10.17951/rh.2017.43.11-26',
		excavations: 'https://liberalarts.utexas.edu/ica/projects/chersonesos/excavations.html',
		coin: 'https://rpc.ashmus.ox.ac.uk/coins/4/3842'
	};

	const images = {
		olbia: {
			src: '/images/black-sea/olbia-ruins.jpg',
			title: 'AncientTownOlvia.jpg',
			credit: 'Photo: Ivengo(RUS), via Wikimedia Commons.',
			source: 'https://commons.wikimedia.org/wiki/File:AncientTownOlvia.jpg'
		},
		amphorae: {
			src: '/images/black-sea/chersonesos-amphorae.jpg',
			title: 'Херсонес Керамика.jpg',
			credit: 'Photo: Russianname, via Wikimedia Commons.',
			source: 'https://commons.wikimedia.org/wiki/File:Херсонес_Керамика.jpg'
		},
		theaterRuins: {
			src: '/images/black-sea/chersonesos-theatre-ruins.jpg',
			title: 'Ancient theater in Chersones.JPG',
			credit: 'Photo: Iluvatar, via Wikimedia Commons.',
			source: 'https://commons.wikimedia.org/wiki/File:Ancient_theater_in_Chersones.JPG'
		},
		theater: {
			src: '/images/black-sea/chersonesos_theater.png',
			title: 'Performance in the Greco-Roman Theatre',
			credit: 'Reconstruction by V. Golovnya; drawing by K. Lopyalo, via Chersonesos.',
			source: 'http://www.chersonesos.org/?p=ct_map31&l=eng'
		},
		coin: {
			src: '/images/black-sea/Sauromates_Coin.jpg',
			title: 'Stater — Sauromates II (Septimius Severus)',
			credit: 'Photo © Heritage Auctions, via Numista.',
			source: 'https://en.numista.com/380426'
		}
	};

	// Dates are labels; keep the events in chronological order.
	const historyEvents: TimelineEvent[] = [
		{
			id: 'greek-settlements',
			date: 'Early 6th c. BCE',
			title: 'Olbia is founded',
			description: 'Settlers from Miletus and other Ionian cities founded Olbia near the Southern Buh estuary. Its early development as a trading center established part of the coastal urban network that Rome later encountered.',
			source: { label: 'Makuch', href: references.olbia }
		},
		{
			id: 'roman-influence',
			date: '63 BCE',
			title: 'Rome and the Bosporus',
			description: 'The defeat of Mithridates VI brought the Bosporan Kingdom into Rome’s sphere of power. Centered on Panticapaeum, modern Kerch, the kingdom retained its own rulers while Rome exercised influence over royal succession. This was a different arrangement from directly administering the entire northern coast as one province.',
			source: { label: '"Bosporan Kingdom"', href: references.bosporus }
		},
		{
			id: 'roman-bosporan-war',
			date: '45-49 CE',
			title: 'Roman-Bosporan war',
			description: 'A struggle involving the Bosporan rulers Mithridates III and Cotys I drew in Roman forces. At Artezian in eastern Crimea, a destruction layer and hoards of coins and jewelry provide archaeological evidence for the conflict’s early phase. The finds connect regional warfare to the wider politics of the Roman Empire.',
			source: { label: 'Abramzon et al. 207-78', href: references.war }
		},
		{
			id: 'roman-garrisons',
			date: 'Mid-2nd c. CE',
			title: 'A military frontier',
			description: 'Olbia received a Roman garrison around the middle of the second century. Military protection added a new element to this older Greek trading city, whose population also included a substantial Scythian community.',
			source: { label: 'Makuch', href: references.olbia }
		},
		{
			id: 'third-century-crisis',
			date: 'Mid-3rd c. CE',
			title: 'Withdrawal and disruption',
			description: 'After the Roman garrison left Olbia around the middle of the third century, Gothic attacks and instability weakened the settlement. Its decline continued into the fourth century. Other coastal cities followed different paths; this was not one shared destruction date.',
			source: { label: 'Makuch', href: references.olbia }
		},
		{
			id: 'eastern-roman-chersonesos',
			date: 'Late 4th c. CE',
			title: 'Eastern Roman continuity',
			description: 'Chersonesos became part of the Eastern Roman world, conventionally called Byzantine by later historians. Unlike Olbia, it continued as a major urban and trading center. Its later churches and reused urban spaces belong to a continuing city, rather than to the simultaneous end of all ancient settlements in the region.',
			source: { label: 'Labunka', href: references.chersonesos }
		}
	];
</script>

<RegionPage
	region="Northern Black Sea"
	author="Volo"
	summary="Greek cities, Roman garrisons, and a client kingdom on the coast of present-day southern Ukraine, including Crimea."
	buildingName="The theatre of Chersonesos"
	artifactName="A gold stater of Sauromates II"
>
	{#snippet history()}
		<p>
			The northern Black Sea was a meeting place for Greek coastal communities, Scythian and
			Sarmatian populations, and Roman power. This page focuses on the shores of present-day
			Ukraine: Olbia, Tyras, Chersonesos, and the Crimean cities of the Bosporan Kingdom. The
			kingdom also extended beyond modern Ukraine, across the Kerch Strait
			<a href="#ref-bosporus">("Bosporan Kingdom")</a>.
		</p>
		<p>
			Roman influence took several forms. Bosporan kings governed under Rome’s oversight,
			while soldiers and naval personnel served in coastal cities. At Chersonesos, excavated
			military buildings and Latin inscriptions identify connections with the army and fleet of
			Lower Moesia. Political dependence and a garrison did not erase a city’s Greek traditions
			<a href="#ref-army">(Karasiewicz-Szczypiorski)</a>.
		</p>
		<Timeline
			title="Six turning points"
			intro="From Greek foundations to the Eastern Roman period. Century dates mark broader changes rather than a single year."
			events={historyEvents}
		/>
	{/snippet}

	{#snippet geography()}
		<p>
			River estuaries connected the coast with inland exchange routes. Olbia stood beside the
			Southern Buh, also spelled Boh; Tyras occupied the Dniester estuary at present-day
			Bilhorod-Dnistrovskyi. Their positions linked maritime trade to agricultural communities
			and the steppe (<a href="#ref-olbia">Makuch</a>; <a href="#ref-tyras">"Tyras"</a>).
		</p>
		<p>
			Crimea offered a different coastal landscape. At Chersonesos near modern Sevastopol,
			the <em>chora</em>—the city’s agricultural hinterland—contained a planned system of plots,
			farmsteads, and vineyards. Preserved field walls show how farming and urban life were
			organized together. Farther east, the Bosporan Kingdom’s economy included grain growing,
			fishing, viticulture, and trade (<a href="#ref-unesco">"Ancient City"</a>;
			<a href="#ref-bosporus">"Bosporan Kingdom"</a>).
		</p>
	{/snippet}

	{#snippet sites()}
		<h3>Olbia and Tyras</h3>
		<p>
			Olbia, near Parutyne in Mykolaiv oblast, preserves an upper town and a lower harbor area.
			Tyras lies within modern Bilhorod-Dnistrovskyi in Odesa oblast. Its excavated citadel and
			inscribed religious dedications reveal the lives of Roman soldiers as well as the older
			Greek settlement (<a href="#ref-olbia">Makuch</a>;
			<a href="#ref-tyras">"Tyras"</a>; <a href="#ref-garrison">Savelieva 639-42</a>).
		</p>
		<Figure
			src={images.olbia.src}
			alt="Excavated stone walls and building foundations at Olbia, with an estuary visible beyond the grassy site."
			caption="Excavated ruins at Olbia in Mykolaiv oblast, Ukraine."
			credit={images.olbia.credit}
			creditUrl={images.olbia.source}
			license="Public domain (released by the photographer)"
		/>
		<h3>Chersonesos and the Bosporan cities</h3>
		<p>
			Chersonesos combined civic institutions, its own coinage, workshops, and a farming
			hinterland. Its Greek language and traditions remained important under Roman influence.
			Panticapaeum, now Kerch, was the Bosporan capital; other Crimean centers included
			Nymphaeum, Tiritaka, and Theodosia. Monarchy in the Bosporus contrasted with the civic
			traditions of a Greek <em>polis</em>, or city-state
			(<a href="#ref-chersonesos">Labunka</a>; <a href="#ref-bosporus">"Bosporan Kingdom"</a>).
		</p>
		<p>
			Religion was similarly varied. Finds at Tyras include dedications to healing deities,
			images of the Thracian horseman, and evidence associated with Mithras. These objects
			show overlapping practices rather than one religion shared by every inhabitant
			<a href="#ref-garrison">(Savelieva 642-46)</a>.
		</p>
	{/snippet}

	{#snippet artifactTypes()}
		<ul>
			<li>
				<strong>Amphorae and pottery:</strong> transport containers, tableware, and their fragments
				help trace consumption, production, and exchange. Olbia’s imports included wine, oil,
				fine dishes, and glassware <a href="#ref-olbia">(Makuch)</a>.
			</li>
			<li>
				<strong>Coins:</strong> local legends, royal portraits, and imperial images provide evidence
				for dating and political relationships. A Bosporan example appears in section VI
				<a href="#ref-coin">("RPC IV.1, 3842")</a>.
			</li>
			<li>
				<strong>Military and religious finds:</strong> stamped tiles, tombstones, altars, and
				inscriptions identify army units and individual dedicants at coastal garrisons
				(<a href="#ref-army">Karasiewicz-Szczypiorski</a>;
				<a href="#ref-garrison">Savelieva 639-42</a>).
			</li>
			<li>
				<strong>Environmental remains:</strong> archaeobotanical study and contextual excavation
				connect objects to food, agriculture, and everyday life. Chersonesos research also
				documents water storage, field walls, and the long reuse of urban spaces
				<a href="#ref-excavations">(Institute of Classical Archaeology)</a>.
			</li>
		</ul>
		<Figure
			src={images.amphorae.src}
			alt="Three large pottery storage vessels with visible repairs, displayed on metal supports against a stone wall."
			caption="Pottery storage vessels on display at Chersonesos, photographed in August 2007."
			credit={images.amphorae.credit}
			creditUrl={images.amphorae.source}
			license="CC BY 2.5"
			licenseUrl="https://creativecommons.org/licenses/by/2.5/"
		/>
	{/snippet}

	{#snippet building()}
		<Figure
			src={images.theaterRuins.src}
			alt="Stone seating curves around an open performance area at the theatre of Chersonesos, beside surviving masonry walls."
			caption="The surviving theatre at Chersonesos, photographed in September 2010. Compare its remains with the reconstruction below."
			credit={images.theaterRuins.credit}
			creditUrl={images.theaterRuins.source}
			license="CC BY-SA 3.0"
			licenseUrl="https://creativecommons.org/licenses/by-sa/3.0/"
		/>

		<Figure
			src={images.theater.src}
			alt="Black-and-white reconstruction of a performance at the theatre of Chersonesos, with spectators around the stage."
			caption="An imagined performance in the Greco-Roman theatre of Chersonesos."
			credit={images.theater.credit}
			creditUrl={images.theater.source}
		/>

		<p>
			The theatre of Chersonesos illustrates the long life of Greek public architecture in a
			city later connected to Rome. Excavation exposed a large performance building; the
			<em>Encyclopedia of Ukraine</em> reports seating for more than 3,000 people. It belongs
			within a city whose surviving structures span several historical periods, rather than
			being treated as a newly founded Roman town
			<a href="#ref-chersonesos">(Labunka)</a>.
		</p>
		<p>
			Its later history is not simply a story of Christianity closing a pagan theatre.
			Maria Parhomenko argues that changes in performance and administration also mattered.
			Her study places Christian buildings on the theatre site in the sixth century and
			questions an explanation based on religious change alone. The building therefore helps
			us study reuse and changing public life as well as entertainment
			<a href="#ref-theater">(Parhomenko 11-26)</a>.
		</p>
	{/snippet}

	{#snippet artifact()}
		<Figure
			src={images.coin.src}
			alt="Obverse of a stater showing the diademed bust of Sauromates II facing right, surrounded by a Greek inscription."
			caption="Portrait of Sauromates II on a stater dated 210 CE, a later issue than the 204/205 CE type discussed below."
			credit={images.coin.credit}
			creditUrl={images.coin.source}
		/>

		<p>
			A gold stater issued under the Bosporan king Sauromates II in <strong>204/205 CE</strong>
			provides a small-scale view of regional politics. <em>Roman Provincial Coinage</em>
			catalogues the type as <strong>RPC IV.1, 3842</strong> (temporary number), with an average
			diameter of 19 mm and weight of 7.62 g across the recorded specimens
			<a href="#ref-coin">("RPC IV.1, 3842")</a>.
		</p>
		<p>
			The front shows the diademed king with a Greek royal legend. The reverse pairs portraits
			of the Roman emperors Septimius Severus and Caracalla with the year 501 in the Bosporan
			era. The combination can be read as a public statement of both local kingship and
			imperial connections. This discussion concerns a coin type, represented by several
			catalogued specimens, rather than a claimed excavation find from a particular site
			<a href="#ref-coin">("RPC IV.1, 3842")</a>.
		</p>

	{/snippet}

	{#snippet ethics()}
		<h3>Looting and the loss of context</h3>
		<p>
			A coin or amphora carries more information when its location, archaeological layer, and
			relationship to other finds are recorded. Removing objects without documentation breaks
			those connections. The Society for American Archaeology treats the archaeological record
			as a shared, nonrenewable resource and calls for stewardship, preservation, and opposition
			to commercialization that encourages looting
			<a href="#ref-ethics">(Society for American Archaeology)</a>.
		</p>
		<p>
			For the Sauromates II stater discussed here, a catalogue entry identifies a coin type;
			it does not establish an excavation location or a complete ownership history for every
			specimen. Responsible presentation keeps those limits clear and distinguishes a pictured
			object from evidence recovered through a documented excavation.
		</p>

		<h3>Protecting heritage during war and occupation</h3>
		<p>
			Chersonesos shows why protection must extend beyond individual monuments. In its 2026
			decision, UNESCO’s World Heritage Committee reported that new construction and associated
			extensive excavations threatened the site’s authenticity and integrity. It also noted
			that Ukraine could not access the property to ensure its protection under Russian
			occupation of Crimea, and placed Chersonese and its chora on the List of World Heritage
			in Danger. The Committee called for preventing further irreversible damage and combating
			illicit trafficking of cultural property from Crimea
			<a href="#ref-conservation">(World Heritage Committee)</a>.
		</p>

		<h3>Representing the region responsibly</h3>
		<p>
			The region’s past should not be reduced to a story of Greek settlers and Roman power.
			This page should give space to the local communities discussed alongside them, distinguish
			surviving remains from reconstructions, and make uncertainty visible. The imagined theatre
			performance above, for example, is an interpretation rather than a photograph of ancient
			life. These choices support the public education and responsibility emphasized by the
			Society for American Archaeology, while avoiding the use of ancient connections as a
			simple justification for modern territorial claims
			<a href="#ref-ethics">(Society for American Archaeology)</a>.
		</p>
	{/snippet}

	{#snippet sources()}
		<p id="ref-war">
			Abramzon, Mikhail G., et al. "Two Hoards of Coins and Jewellery Items from the Time of
			the Roman-Bosporan War of AD 45-49 from the Site of Artezian."
			<i>Ancient Civilizations from Scythia to Siberia</i>, vol. 18, 2012, pp. 207-78.
			<i>Academia.edu</i>, <a href={references.war}>{references.war}</a>.
		</p>
		<p id="ref-unesco">
			"Ancient City of Tauric Chersonese and Its Chora." <i>UNESCO World Heritage Centre</i>,
			<a href={references.unesco}>{references.unesco}</a>.
		</p>
		<p id="ref-bosporus">
			"Bosporan Kingdom." <i>Encyclopedia of Ukraine</i>, vol. 1, 1984.
			<i>Internet Encyclopedia of Ukraine</i>, Canadian Institute of Ukrainian Studies,
			<a href={references.bosporus}>{references.bosporus}</a>.
		</p>
		<p id="ref-theater-image">
			Golovnya, V. "{images.theater.title}." <i>Chersonesos</i>, drawing by K. Lopyalo,
			<a href={images.theater.source}>{images.theater.source}</a>.
		</p>
		<p id="ref-coin-image">
			Heritage Auctions. Photograph of "{images.coin.title}." <i>Numista</i>,
			<a href={images.coin.source}>{images.coin.source}</a>.
		</p>
		<p id="ref-theater-ruins-image">
			Iluvatar. "{images.theaterRuins.title}." <i>Wikimedia Commons</i>, 16 Sept. 2010,
			<a href={images.theaterRuins.source}>{images.theaterRuins.source}</a>.
		</p>
		<p id="ref-excavations">
			Institute of Classical Archaeology. "Excavations." <i>Chersonesos</i>, University of Texas
			at Austin, <a href={references.excavations}>{references.excavations}</a>.
		</p>
		<p id="ref-olbia-image">
			Ivengo(RUS). "{images.olbia.title}." <i>Wikimedia Commons</i>, 25 May 2008,
			<a href={images.olbia.source}>{images.olbia.source}</a>.
		</p>
		<p id="ref-army">
			Karasiewicz-Szczypiorski, Radosław. "The Roman Army in Tauric Chersonesos: City and
			Burial Areas." <i>Światowit</i>, vol. 51, no. A, 2012,
			<a href={references.army}>{references.army}</a>.
		</p>
		<p id="ref-chersonesos">
			Labunka, Myroslav. "Chersonese Taurica." <i>Encyclopedia of Ukraine</i>, vol. 1, 1984.
			<i>Internet Encyclopedia of Ukraine</i>, Canadian Institute of Ukrainian Studies,
			<a href={references.chersonesos}>{references.chersonesos}</a>.
		</p>
		<p id="ref-olbia">
			Makuch, Andrij. "Olbia." <i>Encyclopedia of Ukraine</i>, vol. 3, 1993.
			<i>Internet Encyclopedia of Ukraine</i>, Canadian Institute of Ukrainian Studies,
			<a href={references.olbia}>{references.olbia}</a>.
		</p>
		<p id="ref-theater">
			Parhomenko, Maria. "The Issue of Time and Reasons of the Theater of Chersonessus
			Decadence." <i>Res Historica</i>, no. 43, 2017, pp. 11-26,
			<a href={references.theater}>{references.theater}</a>.
		</p>
		<p id="ref-coin">
			"RPC IV.1, 3842 (Temporary)." <i>Roman Provincial Coinage Online</i>, Ashmolean Museum,
			University of Oxford, <a href={references.coin}>{references.coin}</a>.
		</p>
		<p id="ref-amphorae-image">
			Russianname. "{images.amphorae.title}." <i>Wikimedia Commons</i>, 25 Aug. 2007,
			<a href={images.amphorae.source}>{images.amphorae.source}</a>.
		</p>
		<p id="ref-garrison">
			Savelieva, Kateryna. "Archaeological and Epigraphic Evidence about the Religious Life
			of the Roman Garrison in Tyras." <i>Cercetări Arheologice</i>, vol. 30, no. 2, 2023,
			pp. 639-50, <a href={references.garrison}>{references.garrison}</a>.
		</p>
		<p id="ref-ethics">
			Society for American Archaeology. "SAA Principles of Archaeological Ethics."
			7 Mar. 2024, <a href={references.ethics}>{references.ethics}</a>.
		</p>
		<p id="ref-tyras">
			"Tyras." <i>Encyclopedia of Ukraine</i>, vol. 5, 1993. <i>Internet Encyclopedia of
			Ukraine</i>, Canadian Institute of Ukrainian Studies,
			<a href={references.tyras}>{references.tyras}</a>.
		</p>
		<p id="ref-conservation">
			World Heritage Committee. "Decision 48 COM 7B.46: Ancient City of Tauric Chersonese
			and Its Chora (Ukraine)." <i>UNESCO World Heritage Centre</i>, 2026,
			<a href={references.conservation}>{references.conservation}</a>.
		</p>
	{/snippet}
</RegionPage>

<style>
	[id^='ref-'] {
		scroll-margin-top: calc(var(--nav-height) + 1.5rem);
		overflow-wrap: anywhere;
	}
</style>
