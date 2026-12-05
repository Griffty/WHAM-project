<!--
	Cyprus region page, written by Daniel.

	Replace each [bracketed] placeholder with your own text. Use normal HTML inside each section:
	<p> for paragraphs, <h3> for sub-headings, <ul>/<li> for lists, and MLA in-text citations like (Smith 42).

	Images: put the file in static/images/cyprus/ and add it like this (the credit is required):
		<Figure
			src="/images/cyprus/my-photo.jpg"
			alt="What the image shows"
			caption="Short caption."
			credit="Photo: Name, CC BY-SA 4.0, via Wikimedia Commons"
			creditUrl="https://link-to-the-source-page"
		/>

	Once you've picked your famous building and artifact, add their names, e.g.
	buildingName="Library of Celsus" — they appear in the section V and VI headings.
-->
<script lang="ts">
	import Figure from '$lib/components/Figure.svelte';
	import RegionPage from '$lib/components/RegionPage.svelte';
	import TableauEmbed from '$lib/components/TableauEmbed.svelte';
	import { potteryChartUrl } from '$lib/site';
</script>

<RegionPage region="Pyla-Koutsopetria" author="Daniel" summary="Once a Late Roman town on Larnaca Bay in southeastern Cyprus where an inland road met the coast.">
	{#snippet history()}
		<!-- <p>[I. History under Rome: how and when the region came under Roman rule, and what changed.]</p> -->
		<p>
			Around 300 BCE, Cyprus was controlled by the Ptolemies (Egypt), who "introduced the political and cultural institutions of the Hellenistic
			world to the island" (Department of Greek and Roman Art). A Ptolemaic official "ruled from the new capital of Nea Paphos" (Gordon, "Cyprus" 635).
			Later on, Cyprus, which included the region of Pyla-Koutsopetria, was annexed by Cato the Younger of Rome in 58 BCE (632).
			Cyprus was then "briefly ceded to Cleopatra VII of Egypt by Julius Caesar" (Bowman et al.). It became a Roman province again
			after the Battle of Actium where Octavian (later Augustus), Caesar's heir, defeated Antony and Cleopatra in 31 BCE (Bowman et al.).
		</p>
	{/snippet}

	{#snippet geography()}
		<!-- <p>[II. Geography and resources: landscape, climate, and the resources that mattered to Rome.]</p> -->
		<p>
			Cyprus is the third-largest island in the Mediterranean with 9,251 sq. km (Gordon, "Cyprus" 634). 
			The Troodos Massif, which is nearly 2,000 meters high, was an important mountain range that held copper and timber, two key 
			natural resources on the island (634). Copper was essential for the local production of bronze tools, weapons, and coins, 
			and was also exported (634).
		</p>

		<p>
			Pyla-Koutsopetria is located along the southeast coast of Cyprus, in the Pyla area (highlighted in green on the map) of the Larnaca District.
			The area includes "active deposits and landforms" of beach sand and dunes, while older ones include marine terraces and uplands over older bedrock (Caraher et al. 85).
			Trade was important for the region, where a "major road running inland"
			carried farm goods such as olive oil from the island's interior to the coast (88).
			The goods were then exported off the island by ship from what is likely an ancient harbor based on "soil cores from a low-lying sandy area" (85).
			The harbor has since become infilled and is not visible today (85).
		</p>

		<Figure
			src="https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/LarnacaDistrictPyla.png/1920px-LarnacaDistrictPyla.png"
			alt="Map of the Larnaca District (yellow) with the Pyla area (green)."
			caption="Pyla-Koutsopetria, located in the Pyla area (green) east of Larnaca."
			credit="Xaris333"
			creditUrl="https://commons.wikimedia.org/wiki/File:LarnacaDistrictPyla.png"
			license="CC BY-SA 4.0"
			licenseUrl="https://creativecommons.org/licenses/by-sa/4.0"
			source="Wikimedia Commons"
		/>
	{/snippet}

	{#snippet sites()}
		<!-- <p>
			[III. Major sites and culture: the key sites, plus language, religion, political system, main
			economic base and technological achievements.]
		</p> -->
		<p>
			Some of the key sites in Cyprus include Salamis, Nea Paphos, and Kourion (Gordon, "Cyprus" 641). Theaters were rebuilt from the Hellenistic period under Roman rule, "colonnaded streets" were built, agoras and gymnasia got new porticos, and new baths were built (641). Under Ptolemaic rule, the primary language of the region was Greek (Gordon, "Cyprus" 635), and after
			Rome took control of Cyprus in 58 BCE, Greek stayed the official language (Gordon, "Making Frontiers" 110). According to the historical narrative, Cypriots are often portrayed as "passively" living under Roman rule&mdash;however, evidence shows that the Cypriots took advantage of the fact that the Romans ruled "lightly" by governing themselves (Gordon, "Cyprus" 636).
		</p>
		<p>
			The proconsul, the Roman governor of Cyprus, was chosen annually by lot and based in the capital of Nea Paphos (Gordon, "Cyprus" 636). He acted as an "imperial cult representative" on Rome's side, while the koinon, the league of Cypriot cities, was in charge of the imperial cult on the Cypriot side (636). Very few Cypriots attained Roman citizenship, and due to this, the wealthy seem to have "focused their ambitions on civic politics and participation in the imperial cult" instead (636-37).
		</p>
		<p>
			Cyprus was most famous for Aphrodite the "Cyprus-born" (644). Zeus and Apollo were among the several other gods that were worshipped (644). Besides the Greek gods, other religions such as Judaism and early Christianity were also present (645). In the early 1990s, an excavation at Pyla-Koutsopetria revealed the "presence of an early Christian basilica" (Caraher et al. 82).
		</p>
		<p>
			The Cypriot elite got their money from shipping goods such as wine, olive oil, grain, and ceramics overseas from the ports of Nea Paphos and Salamis (Gordon, "Cyprus" 637). Pyla-Koutsopetria, by comparison, was a 40-hectare site which was smaller in size than the island's major cities such as Nea Paphos and Kourion, but was still "substantially larger than most rural sites reported by previous archaeological surveys" (Caraher et al. 85).
		</p>
	{/snippet}

	{#snippet artifacts()}
		<p>[IV. Artifact types: ceramics, metals, statues, coins, animal bones and so on.]</p>

		<TableauEmbed
			url={potteryChartUrl}
			title="Bar chart of pottery pieces found at Pyla-Koutsopetria, grouped by period"
			height={440}
		/>
	{/snippet}

	{#snippet building()}
		<p>[V. Famous building: a detailed study of one building.]</p>
	{/snippet}

	{#snippet artifact()}
		<p>[VI. Famous artifact: a detailed study of one artifact.]</p>
	{/snippet}

	{#snippet ethics()}
		<p>
			"The Cyprus problem" refers to the challenge of uniting Cyprus as one nation, made up of the Greek Christian majority and
			the Turkish Muslim minority. This problem dates back to the Ottoman conquest in 1571 and remains unresolved today (Gordon, "Making Frontiers" 102).
			In 1974, Greece's military government backed a coup, which led to Turkey invading the northern third of the island,
			allegedly to protect the rights of Turkish Cypriots (102). As a result, the island has been split into the Republic of Cyprus
			in the south and the Turkish Republic of Northern Cyprus ("TRNC") in the north, which only Turkey recognizes (102-03).
			Due to this split, neither side feels completely united or legitimate; therefore, they lean on tourism, which is not just about
			visitors or the economy: it gives each side a way to tell its own story (102).
		</p>

		<!-- <p>
			, where a late 19th-century archaeologist Luigi Palma de Cesnola conducted
			excavations in the region, which produced "impressive finds dating to almost every period from the Late Bronze Age to the Venetian times"
			(Caraher et al. 82). 
		</p> -->
	{/snippet}

	{#snippet sources()}
		<p>
			Bowman, John S., et al. "Cyprus." <i>Encyclopedia Britannica</i>, 1 Dec. 2026,
			<a href="https://www.britannica.com/place/Cyprus">https://www.britannica.com/place/Cyprus</a>.
		</p>
		<p>
			Caraher, William, et al. "Surveying Late Antique Cyprus." <i>Near Eastern Archaeology</i>, vol. 71, no. 1/2, Mar. 2008, pp. 82-89. <i>EBSCOhost</i>, <a href="https://doi.org/10.1086/NEA20361351">https://doi.org/10.1086/NEA20361351</a>.
		</p>
		<p>
			Department of Greek and Roman Art. "Hellenistic and Roman Cyprus." <i>Heilbrunn Timeline of Art History</i>,
			The Metropolitan Museum of Art, 1 Oct. 2004, <a href="https://www.metmuseum.org/toah/hd/hcyp/hd_hcyp.htm">https://www.metmuseum.org/toah/hd/hcyp/hd_hcyp.htm</a>.
		</p>		
		<p>
			Gordon, Jody M. "Cyprus." <i>A Companion to the Archaeology of the Roman Empire</i>, edited by Barbara Burrell, vol. 2, Wiley Blackwell, 2024, pp. 632-59.
		</p>
		<p>
			---. "Making Frontiers in Modern Cyprus: Roman Archaeology as 'Touristic Archaeology'
			in Politically Fractured Landscapes." <i>Making Roman Places, Past and Present</i>,
			edited by Darian Marie Totten and Kathryn Lafrenz Samuels, Journal of Roman Archaeology, 2012, pp. 99-117.
		</p>
		<p>
			Moore, R. Scott, et al. "Pyla-Koutsopetria Archaeological Project I: Pedestrian Survey." <i>Open Context</i>, 26 Nov. 2021, <a href="https://doi.org/10.6078/M7B56GNS">https://doi.org/10.6078/M7B56GNS</a>.
		</p>
		<p>
			Xaris333. "LarnacaDistrictPyla.png." <i>Wikimedia Commons</i>, 29 Dec. 2018,
			<a href="https://commons.wikimedia.org/wiki/File:LarnacaDistrictPyla.png">https://commons.wikimedia.org/wiki/File:LarnacaDistrictPyla.png</a>.
		</p>
	{/snippet}
</RegionPage>
