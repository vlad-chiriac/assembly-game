# Slideshow box prose

## Stage 1 · Illumina sequencing

### pair-step-overview

- still: Long molecule (`.prep-piece`) — This long DNA molecule is our starting material.

main text: Zoom in to see how the two strands fit together.

### pair-step-whole

- still: A–T rung (`.prep-bonds`) — The bases pair in a fixed way. A pairs with T, and C with G.
- still: Two strands — Each strand gives us the sequence of its partner.

main text: These pairing rules are what make it possible to copy DNA.

### pair-step-cut

- look: Break positions — Watch where the DNA breaks.
- explain: Fragments, ending on the darker one — The breaks leave <b>fragments</b> of different lengths. We’ll follow the darker one.

main text: Breaking up the DNA lets us sequence it in short pieces.

### pair-step-focus

- still: Darker fragment — This is the <b>insert</b>, the piece of DNA we want to read.

main text: Next we add short pieces of DNA to either end.

### pair-step-library

- look: The insert’s two ends — Watch what joins each end.
- explain: A docked adapter — Short DNA pieces called <b>adapters</b> have known sequences.<span class="only-detail"> The two ends carry different adapter sequences.</span>

main text: The added DNA gives the sequencer known places to attach and start reading.

### pair-step-sites

- still: Red stretch — The <b>sequencing primer</b> binds here so the first base read is in the insert.

main text: A sequencing primer is a short piece of DNA that gives the new strand a starting point.

### pair-step-index

- still: Orange stretch — An <b>index</b> is a DNA barcode that helps identify the sample.

main text: Indexes let us sequence several samples together and sort the reads by sample afterwards.

### pair-step-tip

- still: Outer adapter end — This <b>tip</b> can pair with a DNA strand on the sequencer’s surface.

main text: The outer adapter sequence helps hold the DNA in place while it is copied.

### pair-step-denature

- look: Rungs — Watch what happens to the pairs between the strands.
- explain: Separated strands, ending on the lower one — The strands separate and keep their adapters. We’ll follow the lower strand.

main text: The strands need to separate so their adapter bases can pair with DNA on the sequencer’s surface. This separation is called <b>denaturation</b>.

### pair-step-attach

- look: Our strand’s tip (`[data-key=template]` end) — Watch where this end lands.
- explain: The tip where it meets the surface strand — Bases at the adapter tip pair with a short surface strand, holding our strand by one end.

main text: The <b>flow cell</b> is the chamber where sequencing takes place. Short DNA strands fixed to its surface provide starting points for copying.

### pair-step-extend

1. Copy grows
   - look: Free end of the surface strand — Watch this end as copying starts.
   - explain: Growing end of the copy (`[data-key=reverse]`) — <b>DNA polymerase</b>, the enzyme that copies DNA, extends the surface strand one base at a time by pairing with our strand.
2. Original washes away
   - look: Original strand (`[data-key=template]`) — Keep your eye on our original strand.
   - explain: Copy, at its fixed end — The original washes away. Its partner stays because it grew from a strand fixed to the surface.

main text: The aim is to make a copy that stays on the flow cell for the next round.

### pair-step-bend

- look: Free tip of the copy — Watch where the free end goes.
- explain: Tip where it meets the second surface strand — The free tip pairs with a nearby surface strand, forming a <b>bridge</b>.

main text: A second starting point nearby lets the next copy stay close to the first.

### pair-step-copy

- look: An A on the bridge where the enzyme will pass — Which base goes opposite this A?
- explain: DNA polymerase (`.flow-enzymes ellipse`) — T goes opposite A, and C pairs with G. These rules let the enzyme build the partner strand.

main text: DNA polymerase uses the strand in the bridge to make another copy.

### pair-step-split

- look: The paired strands of the bridge — Watch what happens to the two strands.
- explain: Separated strands at the two surface attachments — Each strand keeps its own attachment to the surface, so both can start another round of copying.
- still: F tag, replaces the F part of `pair-card-strands` — The <b>forward strand</b> matches the strand we first brought onto the flow cell.
- still: R tag, replaces the R part of `pair-card-strands` — The <b>reverse strand</b> has the partner bases and runs in the opposite direction.

main text: Each round gives us more copies in both directions.

### pair-step-cluster

- look: One standing strand — Follow this strand through a round of copying.
- explain: Newest copy — The copies stay close together. During sequencing, their light adds up to one spot the camera can see.

main text: Repeated rounds of bending, copying and separating produce a patch of DNA from one fragment called a <b>cluster</b>.

### pair-step-pick

- look: R tags — Watch the strands marked R.
- explain: Remaining forward strands, at an F tag — The reverse strands have been cut away, leaving forward strands ready for <b>Read 1</b>.

main text: The two kinds of strand are held by different surface strands, so one kind can be removed at a time.

### pair-step-r1

1. Primer binds
   - look: Primer-binding site near the free end — Watch where the primer binds.
   - explain: Bound primer — The primer is in place. Its free end is where the first new base will be added.
2. Sequencing cycles
   - look: Free end of the growing strand, then follow the glowing base (`.flow-light`) each cycle — Watch for a flash as each base is added.
   - look: Read 1 row (`.slide-below .strand-bases`), kept during watch — Watch where the next letter appears.
   - explain: Glowing base (`.flow-light`) — Each cycle normally adds one base per growing strand. The camera images the light from the cluster.
   - explain: Read 1 row (`.slide-below .strand-bases`) — The sequencer uses the colour it detects to choose one letter for this position in <b>Read 1</b>.
3. Out-of-step light and final cycles
   - look: Out-of-step light (`.flow-light[data-lag="1"]`, also `[data-lag="-1"]` with More detail) — <span class="only-simple">Watch the copy that’s fallen behind.</span><span class="only-detail">Watch the copies that are behind and ahead.</span>
   - still: Same out-of-step light at the paused cycle, replaces `pair-card-phase` — <span class="only-simple">This copy is a base behind, so light from two positions can mix.</span><span class="only-detail">A lag is <b>phasing</b>. A jump ahead is <b>pre-phasing</b>. Light from different positions mixes.</span>
   - explain: Last letters of Read 1 (`.unsure`) — As more copies get out of step, the signal becomes harder to read. The last letters here have lower quality scores.

main text: The cluster is read using forward strands first. Each <b>quality score</b> tells us how likely the sequencer is to have got that letter wrong.<span class="only-detail"> A fluorescent dye helps identify the new base. A separate chemical block stops growth after one addition. After imaging, the dye and the block are both removed so the next cycle can begin.</span>

`pair-r1-note` stays under the rows: A single read is usually shorter than the fragment it comes from, so it can't cover the whole fragment. That's why the sequencer also reads the fragment from its other end: <b>Read 2</b>.

### pair-step-turn

1. Read 1 product washes away
   - look: Newly made Read 1 strand — Watch what happens to the strand just made.
   - explain: Where the Read 1 strand washes away — The newly made strand washes away. The sequencer has already saved its letters.
2. Partner strands are regenerated
   - look: A forward strand — Follow this forward strand as it bends.
   - explain: Remaining reverse strands — The forward strands are copied and then cut away. The reverse strands stay in place for Read 2.

main text: To read from the other end, the sequencer needs the partner strands back in the same cluster.

### pair-step-r2

1. Primer binds
   - look: Primer-binding site near the free end — Watch where the second primer binds.
   - explain: Bound primer — The second primer binds to the partner strand, ready to start copying from this end.
2. Sequencing cycles
   - look: Free end of the growing strand, then follow the glowing base (`.flow-light`) each cycle — Follow the flashes along this strand.
   - look: Read 2 row (`.slide-below .strand-bases`), kept during watch — Watch the letters appear in the lower row.
   - explain: Glowing base (`.flow-light`) — Each flash helps identify a base added to the strand that’s growing here.
   - explain: Read 2 row (`.slide-below .strand-bases`) — Read 2 starts at the other end of the insert and runs the other way.

main text: <span class="only-simple">The sequencer makes fresh partner strands in the same cluster so it can read the insert from both ends.</span><span class="only-detail">Reading the regenerated strands gives us more of the insert.</span>

### pair-step-reads

- still: Read 1 row — Read 1 starts at one end of the insert.
- still: Read 2 row — Read 2 starts at the other end, on the partner strand.

main text: The two reads from one fragment form a <b>paired-end</b> read pair. Their shared cluster tells us they belong together. The R1 and R2 files keep them in corresponding order.

## Stage 3 · Paired reads

### pair-files-seq

- still: Read 1 bases — The second line gives the bases read from one end of the insert.
- still: Read 2 bases — These bases come from the partner strand, in the opposite direction.

main text: A <b>FASTQ</b> record stores one read in four lines. Here both reads are {read_length} bases long. R1 and R2 are in separate files.

### pair-files-header

- still: The 1 after the space in the R1 name (`mate_number`) — The 1 marks the first read from this cluster.
- still: The 2 after the space in the R2 name (`mate_number`) — The 2 marks the second read from the same cluster.

main text: Line 1 starts with <code>@</code>. In these simulated Illumina-style names, the fields before the space identify the instrument, run, flow cell, lane, tile and cluster position. They match because the two reads came from the same spot.

### pair-files-plus

- still: The `+` — The <code>+</code> on line 3 separates the bases from their quality scores.

main text: The last line tells us how confident the sequencer was in each letter.

### pair-files-quality

- still: High Q score near the start, such as Q40 — A high <b>Phred score</b> means a low estimated chance of a wrong letter.
- still: Low Q score at the end, such as Q8 in Read 2 — A lower score means this letter is more likely to be wrong.

main text: Line 4 stores one character per base to represent its quality score. We show the scores as numbers here.

### compare-reverse

Text key `pair-step-reverse`.

- look: First base of Read 2 — Where will this first base end up?
- explain: The same base, now at the other end — The first base is now last. The letters stayed the same and each quality score moved with its base.

main text: Read 2 was read in the opposite direction to Read 1. To line them up, first <b>reverse</b> the order of Read 2’s bases.

### compare-complement

Text key `pair-step-complement`.

- look: An A in the reversed Read 2 — What will this A become?
- explain: The same position after the change — A becomes T. The <b>reverse complement</b> reads in the same direction as Read 1 on the same strand, with each quality score unchanged.

main text: Read 2 came from the partner strand. To <b>complement</b> it, swap each letter for its pairing partner.

### compare-assembled

Text key `pair-step-overlap`.

1. Read 2 slides into place
   - look: Read 2, following its first base — Watch where the letters line up.
   - explain: Matching columns (`.shared`) — Both reads show <code>{overlap}</code> across {overlap_length} columns. This shared stretch is their <b>overlap</b>.
2. Consensus row appears
   - look: Under the reads — Watch what appears under the two reads.
   - explain: New consensus row — The <b>consensus</b> uses one letter per column, so the overlap is counted once. Together the reads cover the whole {fragment_length}-base insert.

main text: The overlap lets us join the two {read_length}-base reads from this insert into one sequence.

## Stage 6 · Coverage

### seq-slide-1

- still: Genome row — This row is the whole <b>genome</b> we want to piece back together.

main text: We’ll try to reconstruct this sequence from short reads.

### seq-slide-3

- still: Pile after the reads tumble — The pile gives us sequences with no record of their original order.

main text: We have {n} <b>reads</b> to work with.

### seq-slide-5

- still: Faded pile — Every base was read once, giving <b>1× coverage</b> in this example.

main text: Reconstructing a genome from reads without a reference is called <b>de novo assembly</b>. These reads give us no overlaps to work with.

### seq-slide-6

- look: Copies of the genome — Watch where the copies break.
- explain: The breaks in the copies — The breaks fall at different positions across the copies, so a read from one copy can span a break in another.

main text: This time we start with several copies of the same genome.

### seq-slide-7

- still: Marked letters in the two reads — These reads <b>overlap</b> because both cover this stretch of the genome.

main text: In this example, {copies} complete copies give {copies}× coverage across the genome.

## Notes

### Steps and targets

- **Read cycles.** For Read 1 and Read 2, keep both look boxes’ text fixed through the moving cycles. The glowing-base point follows the base while the row point can follow the output position. Keep the primer outside the recorded sequence visually so the two starting points are clear. At the Read 1 phasing pause, use the note and resume cue in the same box anchored to the out-of-step light. With More detail on, the first pointer can mark the lagging light and a second the leading light. If the light colours happen to match, the bases’ positions still show which copies are out of step.
- **Split.** Use the attachment-point explanation first, then put the two short labels on the F and R tags in place of the old card. These are names for the templates in this animation. The read strings come from the newly synthesised partners of those templates.
- **Bridge copying and read complementation.** Aim the prediction at an actual A in each picture. On the bridge, use an A within the part to be copied so the learner can see the T added opposite it.
- **FASTQ header targets.** The renderer currently puts the header in a single text line. Give the digit after the space a target such as `mate_number` so the points can land on the mate numbers.
- **Coverage pile.** The pile is a way to show that the records lack their original genome coordinates. Illumina output does retain matching pair information, so the copy avoids implying that the two files lose pair order.
- **Coverage overlap.** The mapped `seq-slide-7` copy assumes two highlighted reads. The current `mark_overlap` filter can leave the picture unmarked on the supplied genome. Select an intersecting pair by their covered intervals, ideally with enough shared letters to see the overlap clearly, or reuse a pair from the crossing example. Keep the box on the shared letters once those are marked.

### Science checked

- **DNA preparation and the flow cell.** Checked complementary pairing, fragmentation, known adapter sequences, sample indexes, sequencing-primer sites and the two kinds of short surface-bound strand. The primer-site box describes where the drawing places the sequencing start. Library designs vary in how closely that start sits to the insert. [Microbiology Spectrum review, Illumina sequencing by synthesis](https://journals.asm.org/doi/10.1128/microbiolspec.AME-0005-2018), [Illumina indexed sequencing workflows](https://knowledge.illumina.com/library-preparation/general/library-preparation-general-reference_material-list/000002099).
- **Copying and strand removal.** Checked extension from a surface-bound strand, separation and wash-off of the original input, then repeated bridging, copying and separation to create a detectable cluster. In the bridge workflow shown, reverse templates are removed before Read 1. For Read 2 the forward templates regenerate their partners and are then removed. Index reads and platform-specific turnaround details are omitted from the animation. [Illumina DNA sequencing methods, SBS workflow](https://www.illumina.com/content/dam/illumina-marketing/documents/applications/ngs-library-prep/for-all-you-seq-dna.pdf), [Illumina indexed sequencing workflows](https://knowledge.illumina.com/library-preparation/general/library-preparation-general-reference_material-list/000002099).
- **Sequencing by synthesis and late-cycle uncertainty.** Checked that imaging identifies the added base from fluorescence, the chemical block limits extension, and removal of the label and block prepares the strand for the next cycle. The game uses colour to represent base identity. Real instruments can use different optical schemes. Lagging and leading molecules contribute light from other positions. These timing errors can accumulate and are one cause of declining quality later in a read. Base-calling software can correct for part of their effect. [Bentley et al., reversible terminator chemistry](https://pmc.ncbi.nlm.nih.gov/articles/PMC2581791/pdf/), [Illumina Real-Time Analysis workflow](https://support-docs.illumina.com/IN/NovaSeq6000Dx_HTML/Content/IN/NovaSeqDx/RTAWorkflow_RTA3.htm), [Guo et al., sequencing quality control review](https://academic.oup.com/bib/article/15/6/879/180439).
- **Paired reads and overlap.** Checked that mates sequence opposite ends in opposite orientations. Reversing a read also reverses the order of its scores, since each belongs to one base position. Complementing the letters leaves those scores in place. The example has a matching overlap and spans the whole insert. Other pairs can have an unsequenced middle, and some overlaps contain disagreements. [Magoč and Salzberg, FLASH read-pair merging](https://academic.oup.com/bioinformatics/article/27/21/2957/217265), [Do it yourself guide to genome assembly](https://academic.oup.com/bfg/article/15/1/1/1741842).
- **FASTQ and Phred.** Checked the four lines in Illumina FASTQ, the read-number field in the Illumina header, and one encoded quality character per base. A Phred score represents estimated error probability on a logarithmic scale. Q30 corresponds to a 1-in-1,000 estimated chance that the base call is wrong. The numeric scale and encoding can be explained in the next stage. [Illumina FASTQ files](https://help.basespace.illumina.com/files-used-by-basespace/fastq-files), [Cock et al., FASTQ and its variants](https://academic.oup.com/nar/article/38/6/1767/3112533), [Illumina quality scores](https://knowledge.illumina.com/instrumentation/general/instrumentation-general-reference_material-list/000006557).
- **Coverage.** Checked that per-base coverage counts the reads covering a position and that overlaps can help establish read order. The activity tiles each simulated copy completely. An average coverage value in a real experiment allows different depths at individual positions and can include gaps. [Do it yourself guide to genome assembly](https://academic.oup.com/bfg/article/15/1/1/1741842), [Illumina sequencing systems buyer’s guide](https://emea.illumina.com/content/dam/illumina-marketing/emea/PDF_Files/ngs-buyers-guide-m-gl-01219.pdf).
