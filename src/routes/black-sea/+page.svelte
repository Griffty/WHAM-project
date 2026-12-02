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
			src: '/images/black sea/olbia-ruins.jpg',
			title: 'AncientTownOlvia.jpg',
			credit: 'Photo: Ivengo(RUS), via Wikimedia Commons.',
			source: 'https://commons.wikimedia.org/wiki/File:AncientTownOlvia.jpg'
		},
		amphorae: {
			src: '/images/black sea/chersonesos-amphorae.jpg',
			title: 'Херсонес Керамика.jpg',
			credit: 'Photo: Russianname, via Wikimedia Commons.',
			source: 'https://commons.wikimedia.org/wiki/File:Херсонес_Керамика.jpg'
		},
		theaterRuins: {
			src: '/images/black sea/chersonesos-theatre-ruins.jpg',
			title: 'Ancient theater in Chersones.JPG',
			credit: 'Photo: Iluvatar, via Wikimedia Commons.',
			source: 'https://commons.wikimedia.org/wiki/File:Ancient_theater_in_Chersones.JPG'
		},
		theater: {
			src: '/images/black sea/chersonesos_theater.png',
			title: 'Performance in the Greco-Roman theatre',
			credit: 'Reconstruction by V. Golovnya; drawing by K. Lopyalo, via Chersonesos.',
			source: 'http://www.chersonesos.org/?p=ct_map31&l=eng'
		},
		coin: {
			src: '/images/black sea/Sauromates_Coin.png',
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
			source: { label: 'Makuch, “Olbia”', href: references.olbia }
		},
		{
			id: 'roman-influence',
			date: '63 BCE',
			title: 'Rome and the Bosporus',
			description: 'The defeat of Mithridates VI brought the Bosporan Kingdom into Rome’s sphere of power. Centered on Panticapaeum, modern Kerch, the kingdom retained its own rulers while Rome exercised influence over royal succession. This was a different arrangement from directly administering the entire northern coast as one province.',
			source: { label: '“Bosporan Kingdom,” IEU', href: references.bosporus }
		},
		{
			id: 'roman-bosporan-war',
			date: '45–49 CE',
			title: 'Roman–Bosporan war',
			description: 'A struggle involving the Bosporan rulers Mithridates III and Cotys I drew in Roman forces. At Artezian in eastern Crimea, a destruction layer and hoards of coins and jewelry provide archaeological evidence for the conflict’s early phase. The finds connect regional warfare to the wider politics of the Roman Empire.',
			source: { label: 'Abramzon, Treister, and Vinokurov, pp. 207–278', href: references.war }
		},
		{
			id: 'roman-garrisons',
			date: 'Mid-2nd c. CE',
			title: 'A military frontier',
			description: 'Olbia received a Roman garrison around the middle of the second century. Military protection added a new element to this older Greek trading city, whose population also included a substantial Scythian community.',
			source: { label: 'Makuch, “Olbia”', href: references.olbia }
		},
		{
			id: 'third-century-crisis',
			date: 'Mid-3rd c. CE',
			title: 'Withdrawal and disruption',
			description: 'After the Roman garrison left Olbia around the middle of the third century, Gothic attacks and instability weakened the settlement. Its decline continued into the fourth century. Other coastal cities followed different paths; this was not one shared destruction date.',
			source: { label: 'Makuch, “Olbia”', href: references.olbia }
		},
		{
			id: 'eastern-roman-chersonesos',
			date: 'Late 4th c. CE',
			title: 'Eastern Roman continuity',
			description: 'Chersonesos became part of the Eastern Roman world, conventionally called Byzantine by later historians. Unlike Olbia, it continued as a major urban and trading center. Its later churches and reused urban spaces belong to a continuing city, rather than to the simultaneous end of all ancient settlements in the region.',
			source: { label: 'Labunka, “Chersonese Taurica”', href: references.chersonesos }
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
			kingdom also extended beyond modern Ukraine, across the Kerch Strait.
			<a href="#ref-bosporus">(“Bosporan Kingdom”)</a>
		</p>
		<p>
			Roman influence took several forms. Bosporan kings governed under Rome’s oversight,
			while soldiers and naval personnel served in coastal cities. At Chersonesos, excavated
			military buildings and Latin inscriptions identify connections with the army and fleet of
			Lower Moesia. Political dependence and a garrison did not erase a city’s Greek traditions.
			<a href="#ref-army">(Karasiewicz-Szczypiorski)</a>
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
			and the steppe. <a href="#ref-olbia">(Makuch)</a>; <a href="#ref-tyras">(“Tyras”)</a>
		</p>
		<p>
			Crimea offered a different coastal landscape. At Chersonesos near modern Sevastopol,
			the <em>chora</em>—the city’s agricultural hinterland—contained a planned system of plots,
			farmsteads, and vineyards. Preserved field walls show how farming and urban life were
			organized together. Farther east, the Bosporan Kingdom’s economy included grain growing,
			fishing, viticulture, and trade. <a href="#ref-unesco">(UNESCO)</a>;
			<a href="#ref-bosporus">(“Bosporan Kingdom”)</a>
		</p>
	{/snippet}

	{#snippet sites()}
		<h3>Olbia and Tyras</h3>
		<p>
			Olbia, near Parutyne in Mykolaiv oblast, preserves an upper town and a lower harbor area.
			Tyras lies within modern Bilhorod-Dnistrovskyi in Odesa oblast. Its excavated citadel and
			inscribed religious dedications reveal the lives of Roman soldiers as well as the older
			Greek settlement. <a href="#ref-olbia">(Makuch)</a>;
			<a href="#ref-tyras">(“Tyras”)</a>; <a href="#ref-garrison">(Savelieva 639–42)</a>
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
			traditions of a Greek <em>polis</em>, or city-state.
			<a href="#ref-chersonesos">(Labunka)</a>; <a href="#ref-bosporus">(“Bosporan Kingdom”)</a>
		</p>
		<p>
			Religion was similarly varied. Finds at Tyras include dedications to healing deities,
			images of the Thracian horseman, and evidence associated with Mithras. These objects
			show overlapping practices rather than one religion shared by every inhabitant.
			<a href="#ref-garrison">(Savelieva 642–46)</a>
		</p>
	{/snippet}

	{#snippet artifacts()}
		<ul>
			<li>
				<strong>Amphorae and pottery:</strong> transport containers, tableware, and their fragments
				help trace consumption, production, and exchange. Olbia’s imports included wine, oil,
				fine dishes, and glassware. <a href="#ref-olbia">(Makuch)</a>
			</li>
			<li>
				<strong>Coins:</strong> local legends, royal portraits, and imperial images provide evidence
				for dating and political relationships. A Bosporan example appears in section VI.
				<a href="#ref-coin">(RPC IV.1, 3842)</a>
			</li>
			<li>
				<strong>Military and religious finds:</strong> stamped tiles, tombstones, altars, and
				inscriptions identify army units and individual dedicants at coastal garrisons.
				<a href="#ref-army">(Karasiewicz-Szczypiorski)</a>;
				<a href="#ref-garrison">(Savelieva 639–42)</a>
			</li>
			<li>
				<strong>Environmental remains:</strong> archaeobotanical study and contextual excavation
				connect objects to food, agriculture, and everyday life. Chersonesos research also
				documents water storage, field walls, and the long reuse of urban spaces.
				<a href="#ref-excavations">(Institute of Classical Archaeology)</a>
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
			being treated as a newly founded Roman town.
			<a href="#ref-chersonesos">(Labunka)</a>
		</p>
		<p>
			Its later history is not simply a story of Christianity closing a pagan theatre.
			Maria Parhomenko argues that changes in performance and administration also mattered.
			Her study places Christian buildings on the theatre site in the sixth century and
			questions an explanation based on religious change alone. The building therefore helps
			us study reuse and changing public life as well as entertainment.
			<a href="#ref-theater">(Parhomenko 11–26)</a>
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
			diameter of 19 mm and weight of 7.62 g across the recorded specimens.
			<a href="#ref-coin">(RPC IV.1, 3842)</a>
		</p>
		<p>
			The front shows the diademed king with a Greek royal legend. The reverse pairs portraits
			of the Roman emperors Septimius Severus and Caracalla with the year 501 in the Bosporan
			era. The combination can be read as a public statement of both local kingship and
			imperial connections. This discussion concerns a coin type, represented by several
			catalogued specimens, rather than a claimed excavation find from a particular site.
			<a href="#ref-coin">(RPC IV.1, 3842)</a>
		</p>

	{/snippet}

	{#snippet sources()}
		<p id="ref-olbia-image">
			Ivengo(RUS). “<a href={images.olbia.source}>{images.olbia.title}</a>.”
			<em>Wikimedia Commons</em>, uploaded 25 May 2008. Photograph. Public domain.
		</p>
		<p id="ref-amphorae-image">
			Russianname. “<a href={images.amphorae.source}>{images.amphorae.title}</a>.”
			25 Aug. 2007. <em>Wikimedia Commons</em>. Photograph.
			<a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>.
		</p>
		<p id="ref-theater-ruins-image">
			Iluvatar. “<a href={images.theaterRuins.source}>{images.theaterRuins.title}</a>.”
			16 Sept. 2010. <em>Wikimedia Commons</em>. Photograph; downloaded at 1,280 pixels wide.
			<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>.
		</p>
		<p id="ref-theater-image">
			Golovnya, V. (reconstruction), and K. Lopyalo (drawing).
			“<a href={images.theater.source}>{images.theater.title}</a>.” <em>Chersonesos</em>.
			Image source.
		</p>
		<p id="ref-coin-image">
			Heritage Auctions. Photograph of “<a href={images.coin.source}>{images.coin.title}</a>.”
			<em>Numista</em>, no. 380426. Image source.
		</p>
		<p id="ref-war">
			Abramzon, Mikhail G., et al. “Two Hoards of Coins and Jewellery Items from the Time of
			the Roman-Bosporan War of AD 45–49 from the Site of Artezian.”
			<em>Ancient Civilizations from Scythia to Siberia</em>, vol. 18, 2012, pp. 207–278.
			<a href={references.war}>Author-uploaded article</a>.
		</p>
		<p id="ref-bosporus">
			“<a href={references.bosporus}>Bosporan Kingdom</a>.” <em>Encyclopedia of Ukraine</em>,
			vol. 1, 1984. <em>Internet Encyclopedia of Ukraine</em>, Canadian Institute of Ukrainian
			Studies. Accessed 30 Nov. 2026.
		</p>
		<p id="ref-excavations">
			Institute of Classical Archaeology. “<a href={references.excavations}>Excavations</a>.”
			<em>Chersonesos</em>, University of Texas at Austin. Accessed 30 Nov. 2026.
		</p>
		<p id="ref-army">
			Karasiewicz-Szczypiorski, Radosław. “<a href={references.army}>The Roman Army in Tauric
			Chersonesos: City and Burial Areas</a>.” <em>Światowit</em>, 2012 issue, published 3 Jan. 2013.
		</p>
		<p id="ref-chersonesos">
			Labunka, Myroslav. “<a href={references.chersonesos}>Chersonese Taurica</a>.”
			<em>Encyclopedia of Ukraine</em>, vol. 1, 1984. <em>Internet Encyclopedia of Ukraine</em>,
			Canadian Institute of Ukrainian Studies. Accessed 30 Nov. 2026.
		</p>
		<p id="ref-olbia">
			Makuch, Andrij. “<a href={references.olbia}>Olbia</a>.” <em>Encyclopedia of Ukraine</em>,
			vol. 3, 1993. <em>Internet Encyclopedia of Ukraine</em>, Canadian Institute of Ukrainian
			Studies. Accessed 30 Nov. 2026.
		</p>
		<p id="ref-theater">
			Parhomenko, Maria. “The Issue of Time and Reasons of the Theater of Chersonessus
			Decadence.” <em>Res Historica</em>, no. 43, 2017, pp. 11–26.
			<a href={references.theater}>doi:10.17951/rh.2017.43.11-26</a>.
		</p>
		<p id="ref-coin">
			<em>Roman Provincial Coinage Online</em>. “<a href={references.coin}>RPC IV.1, 3842
			(Temporary)</a>.” Ashmolean Museum, University of Oxford. Accessed 30 Nov. 2026.
		</p>
		<p id="ref-garrison">
			Savelieva, Kateryna. “Archaeological and Epigraphic Evidence about the Religious Life
			of the Roman Garrison in Tyras.” <em>Cercetări Arheologice</em>, vol. 30, no. 2, 2023,
			pp. 639–650. <a href={references.garrison}>Article PDF</a>.
		</p>
		<p id="ref-tyras">
			“<a href={references.tyras}>Tyras</a>.” <em>Encyclopedia of Ukraine</em>, vol. 5, 1993.
			<em>Internet Encyclopedia of Ukraine</em>, Canadian Institute of Ukrainian Studies.
			Accessed 30 Nov. 2026.
		</p>
		<p id="ref-unesco">
			UNESCO World Heritage Centre. “<a href={references.unesco}>Ancient City of Tauric
			Chersonese and Its Chora</a>.” <em>World Heritage List</em>. Accessed 30 Nov. 2026.
		</p>
	{/snippet}
</RegionPage>

<style>
	[id^='ref-'] {
		scroll-margin-top: calc(var(--nav-height) + 1.5rem);
		overflow-wrap: anywhere;
	}
</style>
