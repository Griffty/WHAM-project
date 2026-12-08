<!--
	Cyprus region page, written by Daniel.
-->
<script lang="ts">
	import Figure from '$lib/components/Figure.svelte';
	import RegionPage from '$lib/components/RegionPage.svelte';
	import TableauEmbed from '$lib/components/TableauEmbed.svelte';
	import VideoEmbed from '$lib/components/VideoEmbed.svelte';
	import { potteryChartUrl } from '$lib/site';
</script>

<RegionPage
	region="Pyla-Koutsopetria"
	author="Daniel"
	summary="Once a Late Roman town on Larnaca Bay in southeastern Cyprus where an inland road met the coast."
	buildingName="Koutsopetria Basilica"
	artifactName="Late Roman 1 Amphora"
>
	{#snippet history()}
		<p>
			Around 300 BCE, Cyprus was controlled by the Ptolemies (Egypt), who "introduced the political and cultural institutions of the Hellenistic world to the island" (Department of Greek and Roman Art). A Ptolemaic official "ruled from the new capital of Nea Paphos" (Gordon, "Cyprus" 635). Under Ptolemaic rule, the primary language of the region was Greek (635). Later on, Cyprus, which included the region of Pyla-Koutsopetria, was annexed by Cato the Younger of Rome in 58 BCE (632). Cyprus was then "briefly ceded to Cleopatra VII of Egypt by Julius Caesar" (Bowman et al.). It became a Roman province again after the Battle of Actium where Octavian (later Augustus), Caesar's heir, defeated Antony and Cleopatra in 31 BCE (Bowman et al.). Under Roman rule, Greek remained the main language (Gordon, "Cyprus" 647).
		</p>
		<p>
			According to the historical narrative, Cypriots are often portrayed as "passively" living under Roman rule&mdash;however, evidence shows that the Cypriots took advantage of the fact that the Romans ruled "lightly" by governing themselves (Gordon, "Cyprus" 636). The proconsul, the Roman governor of Cyprus, was chosen annually by lot and based in the capital of Nea Paphos (636). Sergius Paulus was one of these proconsuls, and he met the apostle Paul at Paphos (636; <i>New Revised Standard Version Updated Edition</i>, Acts 13.6-12). The proconsul acted as an "imperial cult representative" on Rome's side, while the koinon, the league of Cypriot cities, was in charge of the imperial cult on the Cypriot side (636). Very few Cypriots attained Roman citizenship, and due to this, the wealthy seem to have "focused their ambitions on civic politics and participation in the imperial cult" instead (636-37).
		</p>

		<figure class="thinglink">
			<iframe
				width="600" height="600" data-original-width="960" data-original-height="746" src="https://www.thinglink.com/view/scene/2186714499627614885" title="Interactive image with a voiceover about Sergius Paulus, on Raphael's painting The Conversion of the Proconsul" style="border: none;" allowfullscreen scrolling="no" allow="gyroscope; accelerometer; magnetometer"
			>
			</iframe>
			<script async src="//cdn.thinglink.me/jse/responsive.js"></script>
			<figcaption>
				<span class="credit">
					<a
						href="https://commons.wikimedia.org/wiki/File:V%26A_-_Raphael,_The_Conversion_of_the_Proconsul_(1515).jpg"
						target="_blank"
						rel="noopener noreferrer">Painting: Raphael, <i>The Conversion of the Proconsul</i>, 1515, Victoria and Albert Museum</a
					>, public domain, via Wikimedia Commons
				</span>
			</figcaption>
		</figure>
	{/snippet}

	{#snippet geography()}
		<p>
			Cyprus is the third-largest island in the Mediterranean with 9,251 sq. km (Gordon, "Cyprus" 634). 
			The Troodos Massif, which is nearly 2,000 meters high, was an important mountain range that held copper and timber, two key 
			natural resources on the island (634). Copper was essential for the local production of bronze tools, weapons, and coins, 
			and was also exported (634).
		</p>

		<p>
			Pyla-Koutsopetria is located along the southeast coast of Cyprus, in the Pyla area (highlighted in green on the map) of the Larnaca District.
			The area includes "active deposits and landforms" of beach sand and dunes, while older ones include marine terraces and uplands over older bedrock (Caraher et al., "Surveying" 85).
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

		<VideoEmbed
			id="yGxqEyFMgTQ"
			title="Survey on Cyprus: A Documentary of the Pyla-Koutsopetria Archaeological Project (PKAP)"
			caption="Survey on Cyprus: a documentary about the PKAP survey at Pyla-Koutsopetria (27 min)."
			credit="Uploaded by David Pettegrew, via YouTube"
		/>
	{/snippet}

	{#snippet sites()}
		<p>
			Some of the key sites in Cyprus include Salamis, Nea Paphos, and Kourion (Gordon, "Cyprus" 641). Theaters were rebuilt from the Hellenistic period under Roman rule, "colonnaded streets" were built, agoras and gymnasia got new porticos, and new baths were built (641).
		</p>
		<p>
			Cyprus was most famous for Aphrodite the "Cyprus-born." Zeus and Apollo were among the several other gods that were worshipped (Gordon, "Cyprus" 644). Besides the Greek gods, other religions such as Judaism and early Christianity were also present (645).
		</p>
		<p>
			Pyla-Koutsopetria was a 40-hectare site which was smaller in size than the island's major cities such as Nea Paphos and Kourion, but was still "substantially larger than most rural sites reported by previous archaeological surveys" (Caraher et al., "Surveying" 85).
		</p>
	{/snippet}

	{#snippet artifactTypes()}
		<p>
			The Pyla-Koutsopetria Archaeological Project (PKAP) revealed that 80% of the pottery they found in survey dates back to the Late Roman period (Caraher et al., "Surveying" 86). The chart below, based on the PKAP survey data on Open Context (Moore et al.), shows a similar result (about 82%). The main types of pottery in Roman Cyprus were "fine wares, lamps, cooking or kitchen wares, coarse wares, pithoi, and amphorae" (Gordon, "Cyprus" 639). Tableware, or "fine wares," such as bowls, plates, and jugs, was also an important type of pottery at the time (639). The fine wares found at Koutsopetria, from most to least common, were the Cypriot Red Slip Ware, African Red Slip Ware, and Phocaean Red Slip Ware (Caraher et al., "Surveying" 87). Most of these pieces date to the 6th and 7th centuries CE. The PKAP researchers made a "surprising" observation that there was more African than Phocaean Red Slip Ware at Koutsopetria. Other Late Roman sites on the island showed the opposite (87).
		</p>

		<TableauEmbed
			url={potteryChartUrl}
			title="Bar chart of pottery pieces found at Pyla-Koutsopetria, grouped by period"
			height={440}
			credit="Data: Pyla-Koutsopetria Archaeological Project, via Open Context"
			creditUrl="https://doi.org/10.6078/M7B56GNS"
		/>

		
	{/snippet}

	{#snippet building()}
		<p>
			In the early 1990s, the Koutsopetria Basilica, an early Christian basilica, was excavated by Maria Hadjicosti of the Cyprus Department of Antiquities. Paintings, decorated floors, and marble were found (Caraher et al., "Surveying" 82). After that, the PKAP survey found a lot of Late Roman roof tiles next to the basilica (86).
		</p>
		<p>
			Room 1 was an annex on the south side of the church (Caraher et al., <i>Pyla-Koutsopetria</i> 20). The most significant architectural feature in Room 1 was a "large double arch which bisected the room north to south." Made of limestone and rubble, the arch later collapsed, leaving several pieces scattered across the floor (17).
		</p>
		<p>
			The decorations found show that the basilica was "remarkably well-adorned" (Caraher et al., <i>Pyla-Koutsopetria</i> 20). Decoration of Room 1 went through two phases. The first phase included shaped plaster window frames with fish-scale and flower patterns. In the second phase, windows were plastered over and walls were painted with crosses, medallions, and plant designs in a "limited range of colors, predominantly red, green, black and yellow." These designs are very common in Early Christian tomb paintings. This suggested that the room was probably used as a burial annex (20).
		</p>
	{/snippet}

	{#snippet artifact()}
		<p>
			Amphorae are "vessels often used for seaborne transport of liquid commodities like olive oil and wine" (Gordon, "Cyprus" 640). The Late Roman 1 amphorae had "a shape and size associated with wine and olive-oil transport" (Caraher et al., "Surveying" 87). They were "locally-produced" and made up 9% of the Late Roman pottery (88). The PKAP data for this type, dating to 300-749 CE, shows that there were 315 pieces weighing about 22 kg in total, 293 of them handles, like the ones in the image below (Moore et al.). This artifact was important because it was likely used to transport agricultural produce, which ties in with how goods were shipped through that ancient harbor mentioned in the "Geography" section (Caraher et al., "Surveying" 88).
		</p>

		<Figure
			src="https://artiraq.org/static/opencontext/pkap-cyprus/preview/artifacts-4/223_17A-C%5B2%5D.JPG"
			width="600px"
			rotate={90}
			alt="Three Late Roman 1 amphora handle fragments beside a scale bar and color chart."
			caption="Late Roman 1 amphora handles found during the PKAP survey near Pyla-Koutsopetria."
			credit="Pyla-Koutsopetria Archaeological Project"
			creditUrl="https://opencontext.org/media/01a65007-c676-4e19-d957-b42d5c1a6c39"
			license="CC BY 4.0"
			licenseUrl="https://creativecommons.org/licenses/by/4.0"
			source="Open Context"
		/>
	{/snippet}

	{#snippet ethics()}
		<p>
			Since 1974, Cyprus has been split into the Republic of Cyprus in the south and the Turkish Republic of Northern Cyprus ("TRNC") in the north (Gordon, "Making Frontiers" 102-03). The Greek Cypriot south presents the Romans as "preservers" of Greek culture (102). Although the Kourion theater and the Paphos mosaics are Roman, the Cyprus Tourism Organisation advertises Greek plays at the theater and highlights the Greek myths in the mosaics (107). In contrast, the Turkish Cypriot north presents the Romans as "invaders." The Roman Gymnasium at Salamis appears throughout northern tourism materials (112).
		</p>
		<p>
			The moral issue at stake is whether it is right or wrong to shape archaeological evidence to serve political goals. The main danger is that tourists mistake political messages for facts because they assume archaeologists wrote them. As a result, archaeologists face pushback for bias they did not create and lose their credibility, which Gordon calls their "social power" (104). To protect it, they must constantly monitor how their data is being used (105). Gordon suggested that "an official, reflexive review of how Roman archaeology is both marketed and politicized should be initiated on both sides of the Cypriot divide" (115).
		</p>
		<p>
			Luigi Palma di Cesnola, a late 19th-century "archaeological adventurer," conducted excavations at Pyla-Koutsopetria (Caraher et al., "Surveying" 82). He "brought hundreds of unprovenanced artifacts from Ottoman Cyprus to the Metropolitan Museum in New York in the 1870s" (Gordon, "Cyprus" 632), which means he brought items that lack a known origin, history, or source. This is an issue because without that record, they cannot give us meaningful information about Pyla-Koutsopetria itself. In contrast, the data from PKAP shows where every piece was collected (Moore et al.).
		</p>
	{/snippet}

	{#snippet sources()}
		<p>
			Bowman, John S., et al. "Cyprus." <i>Encyclopedia Britannica</i>, 1 Dec. 2026,
			<a href="https://www.britannica.com/place/Cyprus/External-political-influences">https://www.britannica.com/place/Cyprus/External-political-influences</a>.
		</p>
		<p>
			Caraher, William, et al. <i>Pyla-Koutsopetria Archaeological Project (PKAP) Final Report: 2008 Field and Study Season</i>. 23 June 2008,
			<a href="https://static.artiraq.org/opencontext/pkap-2/full/reports/PKAPFinalReport2008.pdf">https://static.artiraq.org/opencontext/pkap-2/full/reports/PKAPFinalReport2008.pdf</a>.
		</p>
		<p>
			---, et al. "Surveying Late Antique Cyprus." <i>Near Eastern Archaeology</i>, vol. 71, no. 1/2, Mar. 2008, pp. 82-89. <i>EBSCOhost</i>, <a href="https://doi.org/10.1086/NEA20361351">https://doi.org/10.1086/NEA20361351</a>.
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
			<i>The Holy Bible: New Revised Standard Version Updated Edition</i>. <i>BibleGateway</i>,
			<a href="https://www.biblegateway.com/passage/?search=Acts+13%3A6-12&amp;version=NRSVUE">https://www.biblegateway.com/passage/?search=Acts+13%3A6-12&amp;version=NRSVUE</a>.
		</p>
		<p>
			Moore, R. Scott, et al. "Pyla-Koutsopetria Archaeological Project I: Pedestrian Survey." <i>Open Context</i>, 26 Nov. 2021, <a href="https://doi.org/10.6078/M7B56GNS">https://doi.org/10.6078/M7B56GNS</a>.
		</p>
		<p>
			"Survey on Cyprus: A Documentary of the Pyla-Koutsopetria Archaeological Project (PKAP)." <i>YouTube</i>, uploaded by David Pettegrew, 6 Feb. 2015,
			<a href="https://www.youtube.com/watch?v=yGxqEyFMgTQ">https://www.youtube.com/watch?v=yGxqEyFMgTQ</a>.
		</p>

		<h3 style:margin-top="2rem">LLMs Used</h3>
		<p>Claude Opus 5.5, Anthropic, used through Claude Code.</p>
	{/snippet}
</RegionPage>

<style>
	.thinglink {
		margin: 2rem 0;
	}

	.thinglink figcaption {
		margin-top: 0.6rem;
		line-height: 1.4;
	}

	.credit {
		font-size: 0.85rem;
		color: var(--color-muted);
	}

	.credit a {
		color: inherit;
	}
</style>
