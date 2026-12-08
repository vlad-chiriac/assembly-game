# Assembly game text review

## 1. Main findings

1. **A repeated box is visible in the DNA graph. A thick arrow is not.** In `dna-kmers-loop-note`, the second TTTC is the last 4-mer of the 24-base stretch. It has no following base there. The displayed graph has 20 boxes and 20 arrows, each counted once. The walk can continue round the loop because the *first* TTTC had a successor. Keep the thick-arrow lesson in `repeats-thick-note`. The DNA version is a conditional card that never opens for either available k. At k = 6 the game gives one 24-base contig.

2. **A hint is missing on the gap board.** `coverage-gap-hints` contains plain text and a line break inside its keyed list. The hint reader extracts only list items, so it finds zero hints after the automatic first placement. Putting the hint in a single `<li>` restores it with a text-only change. The shared `hint-start` should also make sense on a DNA board.

3. **The film starts before Shakespeare.** The first screen offers **Zoom in**. Both the current `film` and Sol’s proposal say Continue. `pair-step-overview` refers back to a speech the learner has yet to see. Keep the teacher’s first paragraph verbatim, then lead straight into the molecule. Let `sequencing-one` introduce the challenge of finding order. Its second account of fragmentation, fluorescence and parallel sequencing can go.

4. **Explain what is copied and what is recorded.** In `pair-step-cluster`, name bridge amplification as the method shown. In `pair-step-r1`, the polymerase extends a primer and the instrument records base calls. In `pair-step-turn`, the newly made DNA strand washes away. In `pair-step-r2`, the template and starting end change. Keep the reason for a detectable cluster signal on the cluster slide and barcode sorting on the index slide. This describes the pictured example across a family of instruments with different clustering chemistries. [Illumina glossary](https://www.illumina.com/science/technology/next-generation-sequencing/beginners/tutorials/glossary.html) · [Patterned flow cells](https://assets.illumina.com/science/technology/next-generation-sequencing/sequencing-technology/patterned-flow-cells.html)

5. **The DNA overlap board accepts either strand.** In the supplied orientation, reads 2 and 5 need their reverse complements, and only reference base 18 has depth one. In the reverse-complement solution, that column is 13 counting from the left. Anchor `dna-hints` to read 1 as sequenced and `dna-success` to the visible 1 in the coverage row. In `dna-overlaps`, say that the reads are simulated from a real sequence and that PhiX can serve as a control. [Illumina PhiX controls](https://www.illumina.com/products/by-type/sequencing-kits/cluster-gen-sequencing-reagents/phix-control-v3.html)

6. **The graph exercises use three drawing rules.** `graphs-chain` draws successive windows of one read, with one box per position. Repeats merges identical windows and draws observed transitions. Build a graph can also draw a candidate overlap with zero observations. In `build-fork-reads-note`, the weight counts occurrences in consecutive windows across reads. A repeated observation within one read counts twice. Scope `build-never-note` and `recall-dbg-2` to the exercise where that rule applies.

7. **Low support needs a comparison.** `build-no-zero`, `build-real-note`, `dbg-walk-drop` and `recall-dbg-8` currently turn teaching shortcuts into rules about real sequence. An unsupported join has no direct evidence in these reads. The model filters singletons, including genuine sequence at low coverage. Introduce that cost where the boxes fade, then apply it to RNA in `recall-practice-3`. [Galaxy’s assembly tutorial](https://training.galaxyproject.org/training-material/topics/assembly/tutorials/debruijn-graph-assembly/tutorial.html)

8. **Separate coverage at one base from average coverage.** `seq-slide-5` shows an artificial tiling in which *each* letter is read exactly once. `recall-olc-5` asks about a dataset-wide average, which allows gaps. Make both meanings explicit before testing them. In `recall-olc-2`, ask why cutting copies at different places helped. That reasoning still works after the learner has seen overlapping reads from opposite ends of one fragment.

9. **Separate a teaching example from a general k threshold.** Keep the English repeat demonstration in `repeats-k-note` and the four-letter counting argument in `dna-kmers-more`. There are 256 possible DNA 4-mers. A longer window helps when it includes distinguishing sequence and there is enough read support. Let `recall-practice-7` retrieve the reason. The final points can omit the repeated number 21.

10. **The Phred exercise already has the right numbers.** The generated rows for Q10, Q20, Q30 and Q40 give error estimates of 1 in 10, 100, 1,000 and 10,000, respectively. The quality characters in this record are `+`, `5`, `?` and `I` in that same score order. Keep those rows. Give the ten-point rule once in `phred-scale` and use one visible character in `phred-chars`. The table is a set of examples, so the suggestion that Illumina scores stop around 40 can go. [Illumina quality scores](https://supportassets.illumina.com/science/technology/next-generation-sequencing/plan-experiments/quality-scores.html) · [FASTQ encoding](https://support-docs.illumina.com/SW/DRAGEN_DPE_Dx_HTML/Content/SW/DRAGENDx/OutputsFASTQ.htm)

11. **Give learners the N50 rule before asking for the bar.** In `n50`, specify descending order and the *first* crossing of half the assembled length. The 8, 7 and 5 bp contigs total 20 bp. The 7 bp bar takes the running total to 15 bp, so N50 is 7 bp. Joining the first two makes N50 15 bp with the same 20 bp total. `n50-no` needs “at least”, and `recall-practice-2` can ask what changed in ordinary language.

12. **Several terms first appear in optional or late material.** Explain R1 and R2 with the film rows, introduce the reverse complement on the strand card, and demonstrate the operation on the paired-read board. Explain a scaffold in `paired-gap-caption` and make `recall-practice-1` answerable even if that panel was skipped. Introduce genuine low-abundance RNA before the final quiz and explain “transcript” in its question. `phred-chars` and `n50-fasta` are natural places to introduce the two file formats.

## 2. Repetition and consistency

- **Fragment, insert, read.** Use *fragment* for the physical DNA piece, *insert* for the sequence between the adapters, and *read* for the recorded sequence. In `seq-slide-3` the pile contains reads. Use *base* for a position in a DNA read and *character* when counting spaces and punctuation in the passage.
- **Direction.** Introduce Read 1 (R1) and Read 2 (R2) once. Keep the compact labels on the film and board, including A R1 and B R2. Use *paired reads* in prose. Use *reverse complement* for the resulting sequence and the button’s exact wording, *Reverse-complement read*, for the action. “Turn it round” alone misses the base swaps.
- **Evidence.** A matching end suggests a possible overlap. *Seen* denotes consecutive windows observed in the input. Keep the distinction on arrows, in feedback and in recall. *Distinct k-mers* counts different sequences. *Occurs once* describes frequency. Use *contig* for an uninterrupted assembled sequence and *scaffold* for contigs ordered across gaps.
- **Notation.** Keep the game’s existing *De Bruijn* heading style, *k-mer*, *k = 6*, *10× coverage*, *Q30*, *bp* and *PhiX174*. `build-seq` and `build-again` currently use the letter x. The 19 bp label describes a double-stranded insert. Its read lengths are measured in bases.
- **Teaching order.** Keep the cluster signal in the film, independent fragment boundaries in the sequencing slideshow, and the coverage row on the board. In Repeats, keep separate cards for the loop, the reported contigs and the action. Use the persistent paragraph for trying custom text. In Real DNA, spend that saved reading time on the actual TTTC endpoint.
- **Emphasis and accessibility.** Bold a term on introduction. Preserve styled emphasis when it *is* the visual key, such as the two lines in `graphs-chain`, and give each cue a spoken meaning. Keep questions that require a choice, such as selecting an N50 bar. A procedural caption can usually give the instruction directly.
- **Generated text.** The film counter (1 / 20), copy and cycle numbers, A/B read identifiers, coverage counts, graph weights, FASTQ records, N50 bars and FASTA records are fine with the interpretations above. For the hard-coded scale note, plain “Not to scale” reads more naturally than “*NOT TO SCALE”. Empty `note-*` slots are fine empty. Credits and teacher attribution are fine.

## 3. Sol’s captions

“Keep the current page text” below means the proposal is identical. “Keep as proposed” means it improves the page. Section 4 gives the full replacement for every changed key, including accepted proposals.

- `film-title` — Keep the current page text.
- `film-short` — Keep the current page text.
- `film` — Use the fixed version in section 4. The destination is clear, but the first action is Zoom in.
- `sequencing-title` — Use the fixed version in section 4. It removes the stand-in but still assumes Shakespeare when custom text is active.
- `block-dna` — Keep the current page text.
- `dna-overlaps-title` — Keep the current page text.
- `dna-overlaps-short` — Keep the current page text.
- `dna-overlaps` — Use the fixed version in section 4. It corrects the universal-control claim. Identify the practice reads as simulated.
- `dna-assemble` — Keep as proposed.
- `dna-hints` — Use the fixed version in section 4. The control name helps. State which orientation makes the numbered hints true.
- `dna-success` — Use the fixed version in section 4. The depth is right. Base 18 is the reference position, while the screen can show the reverse strand.
- `dna-wrong` — Keep as proposed.
- `dna-kmers-title` — Keep the current page text.
- `dna-kmers-short` — Keep the current page text.
- `dna-kmers` — Use the fixed version in section 4. The starting k helps. Match the phage name used on the overlap board.
- `dna-kmers-more` — Keep as proposed.
- `dna-kmers-chop` — Keep the current page text.
- `dna-kmers-grow` — Keep the current page text.
- `dna-kmers-walk` — Keep the current page text.
- `dna-kmers-thick-note` — Keep as proposed.
- `dna-kmers-loop-note` — Use the fixed version in section 4. It identifies the shared box. Explain the missing stop signal at the second copy.
- `dna-kmers-contigs-note` — Use the fixed version in section 4. It avoids guessing, but TTTC has one outgoing arrow. The decision here is when to stop.
- `dna-kmers-k-note` — Use the fixed version in section 4. The comparison is sound. The adjacent bases give a more useful prompt here.
- `dna-kmers-rerun-note` — Keep as proposed.
- `dna-kmers-longer-note` — Keep as proposed.
- `phred` — Use the fixed version in section 4. It improves the definition. Leave the ten-point rule for the scale and use Select for keyboard users.
- `phred-show-chars` — Keep as proposed.
- `phred-chars` — Use the fixed version in section 4. It improves the format explanation. The table covers only the four scores in this record.
- `recall-practice-6` — Keep as proposed.
- `recall-practice-7` — Keep as proposed.
- `practice-points` — Use the fixed version in section 4. It removes the stand-ins. Put the takeaways in activity order and summarise the trade-off in k.

## 4. Rewrites

Each block contains the inner text or HTML for the named key. Keep the existing keyed outer element. The “Fine” lines cover the other keys at that stage, including short labels, empty note slots and quiz feedback.

## Game controls

Fine — `page-title`, `page-sub`, `reading-label`, `reading-standard`, `reading-easier`, `read-aloud`, `accent-label`, `accent-charcoal`, `accent-purple`, `palette-label`, `palette-standard`, `palette-rg`, `palette-by`, `nav-back`, `nav-next`, `block-intro`, `unsupported`, `own-text`, `genome-name-default`, `genome-name-own`, `button-continue`, `button-card-back`, `restart-tutorial`, `restart-all`, `zoom-manual`, `zoom-follow`.

### fastforward

Why: Use the familiar control name.

```html
Fast forward
```

### seed

Why: Explain what the number changes.

```html
Random seed (sets the puzzle layout)
```

## Illumina film

Fine — `film-short`, `film-title`, `pair-zoom`, `pair-step-whole`, `pair-step-cut`, `pair-step-focus`, `pair-step-library`, `pair-step-denature`, `pair-surface`, `pair-capture`, `pair-step-extend`, `pair-step-bend`, `pair-step-split`, `pair-step-pick`, `pair-upper`, `pair-lower`, `pair-cluster`, `pair-adapter`, `pair-adapter-tip`, `pair-index`, `pair-polymerase`, `pair-primer`, `pair-forward-strand`, `pair-reverse-strand`, `pair-site`, `pair-insert`, `pair-r1`, `pair-r2`, `pair-raw`.

### film

Why: Keep the teacher’s first paragraph and match the first button.

```html
<p>A real genome is written using just four nucleotides, or "letters": A, C, G, and T. The human genome is approximately 3 billion base pairs (3,000,000,000 bp) long. That may sound huge, but some organisms have even larger genomes. For example, the onion genome is around 16 billion base pairs (16 Gbp), over five times larger than the human genome.</p><p>In this example, we use Illumina sequencing to read short pieces of DNA from both ends. Select Zoom in to see how.</p>
```

### pair-step-overview

Why: The film opens the game.

```html
We start with a long DNA molecule. Zoom in to see the two strands and the base pairs that hold them together.
```

### pair-step-sites

Why: Describe the site by its role as well as its colour.

```html
A short strand of DNA called a <b>sequencing primer</b> binds to the marked site beside the insert. Copying starts here, so the first base added pairs with the first base of the insert at this end.
```

### pair-step-index

Why: Explain when the barcode helps at the first mention.

```html
To sequence several samples together, we give each one a combination of short DNA barcodes called <b>indexes</b>. The marked stretch in each adapter is an index. The sequencer records the indexes separately, so we can sort the reads by sample.
```

### pair-step-tip

Why: Give the labelled region a name learners can use.

```html
The outer tip of each adapter can pair with DNA on the sequencer’s surface. This part of the adapter is the <b>flow-cell binding region</b>.
```

### pair-step-attach

Why: Scope the surface chemistry to the illustrated example.

```html
The <b>flow cell</b> is the chamber where sequencing takes place. In the flow cell shown here, short DNA strands are attached to glass. One adapter tip pairs with a surface strand and holds our DNA in place.
```

### pair-step-copy

Why: Make the bridge-copying step distinct from the earlier base-pairing lesson.

```html
DNA polymerase extends the second surface strand along the bridge. The new strand is complementary to the first. Together they form a double-stranded bridge.
```

### pair-card-strands

Why: Give the arrows a meaning before asking learners to follow them.

```html
The arrows show the two strands running in opposite directions. We call them <b>forward</b> and <b>reverse</b> in this diagram. Read each strand from its 5′ end to its 3′ end. To get the sequence of the other strand, reverse the order of the bases and swap each for its partner. This gives its <b>reverse complement</b>.
```

### pair-step-cluster

Why: Name bridge amplification where the repeated cycles are visible.

```html
Repeated rounds of bridge formation and copying are called <b>bridge amplification</b>. They produce a <b>cluster</b> of DNA copies from one fragment. The copies stay close enough for the camera to measure their signals together.
```

### pair-step-r1

Why: Separate copying the template from recording its sequence.

```html
A sequencing primer binds to each forward template. In each cycle, DNA polymerase adds one base to the growing strand. The camera records the cluster’s signal so the sequencer can identify the added base. These base calls make up <b>Read 1</b> (R1).
```

### pair-r1-note

Why: Explain why reading the other end adds information.

```html
Read 1 covers only part of this fragment. Reading from the other end gives us a second stretch of its sequence.
```

### pair-step-turn

Why: The new DNA strand can wash away while its recorded sequence persists.

```html
The strand made during Read 1 is washed away. Each forward template forms another bridge and is copied. The forward templates are then removed, leaving reverse templates for the second read.
```

### pair-step-r2

Why: Introduce R2 at the cycle that produces it.

```html
A primer binds to each reverse template. Copying starts from the other end of the insert. The sequencer records the bases added to make <b>Read 2</b> (R2).
```

### pair-step-reads

Why: Define read and paired-end sequencing before the first assembly exercise.

```html
Each recorded sequence is a <b>read</b>. In <b>paired-end sequencing</b>, Read 1 and Read 2 come from opposite ends of the same fragment. We keep the two reads as a pair. Next, we’ll use reads to reconstruct a speech.
```

## The genome

Fine — `genome-short`, `genome-title`, `genome`, `own-text-button`, `own-text-short`, `own-text-long`.

### genome-length

Why: Spaces and punctuation are characters.

```html
Genome length: {genome_length} characters, including spaces and punctuation.
```

### own-text-help

Why: Limit the promise to the relevant stages.

```html
Type or paste your own text ({own_min}–{own_max} characters, including at least {own_min_letters} letters a–z). Select Use this text. The game changes it to lower case and uses single spaces between words. Your passage supplies the reads for the text assembly puzzles.
```

### own-text-used

Why: The DNA examples and several demonstrations stay fixed.

```html
✔ Your passage is ready for the text assembly puzzles.
```

## Sequencing the passage

Fine — `sequencing-short`, `seq-slide-1`, `seq-slide-4`, `seq-slide-6`, `seq-continue`, `seq-again`, `copy-label`.

### sequencing-title

Why: Works with the speech and a learner’s own text.

```html
Sequencing the passage
```

### sequencing-one

Why: Give the slideshow its own purpose and retain optional further reading.

```html
<p>Our reads are about {read_mean} letters long so they fit on the screen. Press <b>Continue</b> to see what the reads tell us about the order of the passage.</p><p><a href="https://en.wikipedia.org/wiki/Illumina_dye_sequencing" target="_blank" rel="noopener">More about Illumina sequencing</a></p>
```

### seq-slide-2

Why: Keep preparation separate from sequencing.

```html
Here we cut one copy of the passage into pieces and record the letters in each piece as a read.
```

### seq-slide-3

Why: The output is a set of sequences.

```html
We have {n} reads. Their order in the pile gives us no clue to their order in the passage.
```

### seq-slide-5

Why: Separate coverage, overlap and the definition of de novo assembly.

```html
Every letter in this copy was read exactly once. That gives <b>1× coverage</b> at every position. In <b>de novo assembly</b>, we work out the sequence from the reads without using a reference. These reads give us no overlaps to put them in order.
```

### seq-slide-7

Why: Finish the sentence for read-aloud.

```html
Reads from different copies now <b>overlap</b>. Some of the same letters occur at the end of one read and the start of another.
```

### seq-slide-8

Why: Expand the acronym before the board.

```html
Your dataset contains {n_reads} reads from {copies} copies of the genome. Next we’ll use their overlaps in <b>overlap, layout, consensus</b> (OLC) assembly.
```

## Overlap, layout and consensus

Fine — `block-olc`, `olc-short`, `olc-title`, `olc`, `olc-hints`, `olc-success`, `assemble-this`, `label-reads`, `demo-2`, `demo-4`, `demo-5`, `note-board-olc`, `label-consensus`, `label-depth`, `label-depth-note`, `button-hint`, `button-reset`, `button-solve`, `keyboard-help`, `msg-tie`, `msg-gap`, `msg-wrong`, `msg-taken`.

### demo-1

Why: Distinguish the automatic demonstration from the learner’s turn.

```html
Watch the first read move from the Reads box onto the board. It begins the sentence.
```

### demo-3

Why: Explain both highlights in words when the card is read aloud.

```html
The first placement is one column out. A letter is <b style="background:var(--error-bg);color:var(--error-ink);padding:0 4px">a mismatch</b> if no other letter in its column matches it. A <b style="background:var(--repeat-bg);color:var(--repeat-ink);padding:0 4px">partial match</b> means some letters agree and others differ.
```

### hint-start

Why: This hint is shared by text and DNA boards.

```html
The first read is in place. Find another read whose start overlaps its end.
```

## Coverage and errors

Fine — `errors`, `errors-success`, `coverage-short`, `coverage-title`, `coverage-gap`, `coverage-gap-wrong`, `coverage-gap-success`, `coverage-single`, `coverage-single-hints`, `coverage-single-success`, `note-board-gap`, `note-board-single`, `note-board-errors`.

### coverage

Why: Distinguish depth at a position from the average used in recall.

```html
<p>The numbers below the consensus show the coverage at each position. A 1 means that one read covers that letter. Average coverage describes the passage as a whole and can hide positions with few or no reads.</p>
```

### coverage-gap-hints

Why: The hint reader needs list items inside this existing list.

```html
<li>Build as much as you can. Look for the two pieces that can each be assembled from overlapping reads.</li>
```

### errors-hints

Why: Connect the error to what the learner should inspect.

```html
<li>{n_errors} reads contain a wrong letter. Place them and check which letter the other reads support in that column.</li>
```

## The whole passage

Fine — `whole-short`, `whole-title`, `whole`, `whole-hints`, `button-keep-going`, `note-board-whole`, `assemble-whole`.

### compare-question

Why: The panel counts possible pairs.

```html
How many pairs of reads could we compare?
```

### compare-answer

Why: State the all-pairs assumption once and keep the worked scale.

```html
<p>With {n} reads, there are <b>{pairs} possible pairs</b> to check for overlaps.</p><p>At 30× average coverage, a human genome gives about 600 million reads of 150 bases each. That makes about <b>180,000,000,000,000,000 possible pairs</b>. Checking them all at a billion pairs per second would take nearly <b>6 years</b>.</p><p style="margin:0">OLC assemblers use shortcuts to find likely overlaps.</p>
```

### button-give-up

Why: Name the action without judging the learner.

```html
Show the solution
```

### whole-success

Why: The timed board can also be solved automatically.

```html
✔ The reads cover the whole {genome_name}. Their consensus spells the passage.
```

## Active Recall · OLC

Fine — `whole-next`, `label-points`, `recall-short`, `recall-title`, `recall`, `recall-count`, `recall-retry`, `recall-right`, `recall-wrong`, `recall-wrong-again`, `recall-done`, `recall-olc-3`, `recall-olc-6`, `recall-olc-7`.

### recall-olc-1

Why: A matching end gives a possible join.

```html
<p>What suggests that two reads could overlap?</p><ul><li>✔ The end of one matches the start of the other. <i>The matching letters could come from the same part of the passage.</i></li><li>They came out of the sequencer one after the other. <i>The order in the output gives no information about where these reads came from in the passage.</i></li><li>They have the same length. <i>Reads of the same length can come from different places.</i></li></ul>
```

### recall-olc-2

Why: Test why the simulated copies help.

```html
<p>Why did we cut several copies of the passage at different places?</p><ul><li>✔ To get reads that overlap. <i>A read from one copy can span a cut in another copy.</i></li><li>To make each read longer. <i>Cutting more copies gives us more reads. Individual reads can still be short.</i></li></ul>
```

### recall-olc-4

Why: An uncovered base is only one reason for a break.

```html
<p>Only one read covers a letter, and that read has an error. What happens?</p>
    <ul>
    <li>✔ The error ends up in the assembly. <i>With only one read, there's nothing to compare it to.</i></li>
    <li>The other reads outvote it. <i>No other reads cover that letter.</i></li>
    <li>The assembly breaks there. <i>The read covers this position, so the board includes its letter in the consensus.</i></li>
    </ul>
```

### recall-olc-5

Why: Specify average coverage and give feedback on either choice.

```html
<p>Does 10× average coverage guarantee that every position has been read?</p><ul><li>Yes. <i>The average can include positions with no reads.</i></li><li>✔ No. <i>Some positions can have more than ten reads while others have none.</i></li></ul>
```

### whole-points

Why: Combine the fragments and keep the three reasons learners need.

```html
<ul><li>Matching ends help us put reads in order.</li><li>When several reads cover a position, their consensus can correct a sequencing error. Low coverage can leave gaps or let errors through.</li><li>OLC looks for overlaps between whole reads. Doubling the number of reads roughly quadruples the number of possible pairs.</li></ul>
```

## K-mers and the first graph

Fine — `block-dbg`, `kmers-short`, `kmers-title`, `kmers-one`, `kmers-one-done`, `button-chop`, `kmers-walk`, `kmers-walk-intro`, `kmers-walk-wrong`, `kmers-walk-right`, `kmers-walk-done`, `note-kmers-graph`, `label-sequence`, `label-pool`, `label-pool-plain`, `label-spelled`, `label-contigs`.

### kmers

Why: Keep one example and one operation.

```html
<p>A <b>k-mer</b> is a stretch of k consecutive letters. In <code>caesar</code>, <code>caes</code> and <code>esar</code> are 4-mers. <code>aes</code> is a 3-mer.</p><p>Slide a window of k letters along a read, one letter at a time. Each step gives a new window that overlaps the previous one by <code>k − 1</code> letters.</p>
```

### graphs-chain

Why: State this graph’s exact overlap rule and preserve the two visual cues.

```html
<h3>From k-mers to a graph</h3><p>Each box shows a k-mer from the selected read. An arrow leads to the next k-mer along that read. The last <code>k − 1</code> letters of one match the first <code>k − 1</code> of the other.</p><p>Hover over a box. The <b style="color:var(--match-ink)">line above</b> marks letters shared with a preceding k-mer. The <b style="color:var(--look-line)">line below</b> marks letters shared with a following k-mer. Click a box to find its k-mer in the reads.</p>
```

### contig-note

Why: Explain the output as it grows on screen.

```html
The first box supplies a whole k-mer. Each step along an arrow adds one letter to the contig shown below the graph.
```

## Repeats and loops

Fine — `fork-quote-default`, `fork-quote-own`, `graphs-kinfo`, `graphs-consensus-ok`, `graphs-consensus-walk`, `graphs-walk-same`, `graphs-walk-different`, `graphs-consensus-fork`, `note-fork-graph`, `repeats-short`, `repeats-title`, `repeats-start`, `repeats-chop`, `repeats-grow`, `repeats-walk`, `note-repeats-graph`, `repeats-loop-note`.

### repeats-thick-note

Why: Count occurrences within the sentence, independently of read support.

```html
This arrow was drawn twice. The same pair of neighbouring k-mers occurs in both copies of “to be”.
```

### repeats-contigs-note

Why: Describe the contigs the game actually prints.

```html
The pieces below are contigs. Each spells a stretch we can follow through the graph. At the repeated sequence, the arrows leave their order uncertain.
```

### repeats-k-note

Why: A count is visible and longer k only helps with distinguishing flanks.

```html
Both copies of “to be” share boxes. A longer window can include a different letter beside each copy and keep the two routes apart.
```

### repeats-rerun-note

Why: Focus the card on its one action.

```html
Select <b>6</b> for k and run the three steps again.
```

### repeats

Why: Use the persistent text for the available experiment.

```html
<p>Try the same sentence with a different k. After you reconstruct the sentence, you can also enter your own text and look for loops.</p>
```

### repeats-longer-note

Why: Keep the trade-off and avoid a claim about every custom sentence.

```html
<p>With k set to {k}, the walk reconstructs this sentence.</p><p>Longer k-mers can distinguish repeats, but fewer fit in each read. A sequencing error can affect several overlapping k-mers.</p>
```

### graphs-fork

Why: Allow for custom text and choices of k that give no fork.

```html
<h3>A line that repeats itself</h3><p>{fork_quote}. When a repeated k-mer has different letters after it, its box has more than one outgoing arrow. This is a <b>fork</b>.</p><p>Change k and compare the number of forks.</p>
```

## Build a graph

Fine — `build-short`, `build-title`, `build-chop`, `build-grow`, `note-build-graph`, `build-seq-done`, `build-short-note`, `build-chop-done`, `build-auto-note`, `build-auto`, `build-auto-back`, `build-turn`, `build-legend-label`, `build-legend-n`, `build-legend-0`, `build-find`, `build-pick`, `build-pick-back`, `build-no-loop`, `build-done`, `error-title`.

### build

Why: Save the seed explanation and the fork choice for their cards.

```html
<p>We cut {build_copies} copies of a line at different places and introduce an error into {build_errors} reads. Break the reads into k-mers of length {build_k}. At each fork, use the reads to choose a path.</p>
```

### build-seq

Why: Match the coverage notation on the board.

```html
1. Sequence at {copies}× coverage ▶
```

### build-again

Why: Match the coverage notation on the board.

```html
1. Sequence again at {copies}× coverage ▶
```

### build-seed-note

Why: Distinguish a starting box for construction from the genome’s beginning.

```html
We’ll start at the k-mer <b>{seed}</b> and follow its outgoing arrows. We can come back here to extend the same path in the other direction.
```

### build-fork-note

Why: Ask for a decision the letters alone can support.

```html
The k-mers {options} all start with <b>{suffix}</b>. Each could follow <b>{a}</b>. Check the reads for evidence of the join.
```

### build-fork-reads-note

Why: Weights count consecutive occurrences, including two in one read.

```html
Each number counts how often those two k-mers occur one step apart in the reads. A higher count gives that join more support here.
```

### build-multi-note

Why: Use the same counting unit as the arrows.

```html
Across the reads, <b>{b}</b> follows <b>{a}</b> a total of <b>{w}</b> times. The thicker arrow marks this repeated connection.
```

### build-never-note

Why: Separate a possible overlap from an observed transition.

```html
The end of <b>{a}</b> matches the start of <b>{b}</b>, so this graph includes an arrow. Its label says <b>never seen</b> because no read contains the two k-mers in consecutive windows.
```

### build-no-zero

Why: Missing evidence does not prove a false join.

```html
The letters overlap, but no read shows “{a}” followed by “{b}”. Look for a join supported by the reads.
```

### build-no-weak

Why: Keep the feedback grammatical at any count.

```html
This join occurs {w} times in the reads. Another join occurs {best} times. Choose the one with more support for this puzzle.
```

### build-yes

Why: State the evidence without implying unique superiority in a tie.

```html
The step from “{a}” to “{b}” occurs {w} times in the reads. This is a best-supported way to extend the path.
```

### build-error-note

Why: Do not assume all sequencing errors are independent.

```html
Here, <b>{wrong}</b> has little support and the other reads agree on a different sequence. That makes a sequencing error a likely explanation.
```

### build-back-note

Why: Explain just the change in direction.

```html
Nothing follows <b>{end}</b> here. Return to <b>{seed}</b> and look for a k-mer that ends with <b>{prefix}</b>. It can add a letter to the start of the contig.
```

### build-real-note

Why: Replace the universal assembly recipe with an explanation of the view.

```html
Your path is in colour. The faded boxes and arrows show other possible overlaps. An assembler can use evidence from reads to resolve a fork. Where the route remains uncertain, it can report separate contigs.
```

## Whole-passage graph

Fine — `dbg-short`, `dbg-title`, `dbg-reads-label`, `dbg-k-label`, `dbg-help`, `dbg-assemble`, `dbg-again`, `dbg-step-seq`, `dbg-step-chop`, `dbg-step-build`, `dbg-step-walk`, `dbg-seq-done`, `dbg-build-seed`, `dbg-build-no`, `dbg-build-yes`, `dbg-build-fast`, `dbg-build-new-seed`, `dbg-build-done`, `dbg-coverage-label`, `note-dbg-step3`, `dbg-contigs-label`.

### dbg

Why: Describe the four controls and avoid teaching an assembler-specific order.

```html
<p>Build a graph from the reads for the whole {genome_name}. Sequence the passage, count the k-mers, build the graph and follow its paths.</p><p>Changing k or coverage restarts the activity. Compare the contigs you get.</p>
```

### dbg-chop-done

Why: Distinguish types from occurrences.

```html
We found <b>{kmers}</b> distinct k-mers in {n} reads. A count beside a k-mer shows how often it occurs.
```

### dbg-walk-drop

Why: Explain the cost of the filter before the RNA questions.

```html
This model hides k-mers seen just once. There are <b>{n}</b> of them here. Filtering can remove sequencing errors, but it can also remove real sequence with low coverage.
```

### dbg-walk

Why: State how the first box contributes to the sequence.

```html
The coloured line follows a path through the graph. The contig below starts with the first k-mer, then gains one letter at each step.
```

### dbg-step4-status

Why: Report exactly which k-mers the game hid.

```html
<b>{contigs}</b> contigs. The longest has <b>{longest}</b> letters. The filter hid {hidden} k-mers that occurred only once.
```

## Active Recall · graphs

Fine — `dbg-next`, `recall-dbg-1`, `recall-dbg-5`.

### recall-dbg-2

Why: The repeats stage and build stage use different edge rules.

```html
<p>In Build a graph, when can an arrow join two k-mers?</p>
    <ul>
    <li>✔ When the boxes contain different k-mers and the last <code>k − 1</code> letters of one are the first <code>k − 1</code> letters of the other. <i>That's their overlap.</i></li>
    <li>When they share any letter. <i>They have to share <code>k − 1</code> letters, at the end of one and the start of the other.</i></li>
    <li>Only when a read has them side by side. <i>In this puzzle, an arrow can have zero observations in the reads.</i></li>
    </ul>
```

### recall-dbg-3

Why: Give the incorrect choice feedback about the comparison being avoided.

```html
<p>True or false: a De Bruijn assembler doesn't need to compare reads in pairs.</p>
    <ul>
    <li>✔ True <i>It cuts the reads into k-mers and joins those, which is why it copes with so many reads.</i></li>
    <li>False <i>Matching the ends of k-mers can reveal overlaps without comparing whole reads in pairs.</i></li>
    </ul>
```

### recall-dbg-4

Why: A construction seed need not mark a biological endpoint.

```html
<p>Must the first k-mer chosen to build the graph be at the start of the genome?</p><ul><li>Yes. <i>A k-mer in the middle can also have neighbours on both sides.</i></li><li>✔ No. <i>The assembler can start building from an internal k-mer and look for neighbours in both directions.</i></li></ul>
```

### recall-dbg-6

Why: Test unresolved ambiguity, rather than treating repeat length as decisive.

```html
<p>A repeat leaves two possible routes and the reads cannot distinguish them. What can the assembler report?</p><ul><li>✔ Separate contigs. <i>It can report the stretches it can follow with confidence.</i></li><li>A single, certain route through the repeat. <i>Either route still fits the evidence.</i></li><li>The repeat copied indefinitely. <i>A loop gives a possible route. It does not tell us how many copies are present.</i></li></ul>
```

### recall-dbg-7

Why: Give an actionable reason for either response.

```html
<p>Is the longest possible k always the best choice?</p><ul><li>Yes. <i>Fewer long k-mers fit in each read. Some joins may lose support.</i></li><li>✔ No. <i>A useful k distinguishes repeats while leaving enough overlap to connect the reads.</i></li></ul>
```

### recall-dbg-8

Why: State the sampling assumption for the likely-error answer.

```html
<p>One k-mer occurs only once in reads from a single genome. Other reads cover the same position deeply and agree on a different base. What is the most likely explanation?</p><ul><li>✔ A sequencing error. <i>The other reads support the same alternative base.</i></li><li>A repeat. <i>A repeated stretch usually adds observations of the same k-mer.</i></li><li>A gene present once in the genome. <i>Even one copy of a gene can be covered by many reads.</i></li></ul>
```

### dbg-points

Why: Summarise the construction and the two trade-offs.

```html
<ul><li>Assemblers can find overlaps between k-mers without comparing every pair of reads.</li><li>Short k-mers can merge repeated stretches. Longer k-mers can distinguish them, but fewer fit in a read.</li><li>Filtering rare k-mers can remove errors. Genuine sequence can also have low coverage. For example, fewer reads may come from a less abundant RNA transcript.</li></ul>
```

## Paired reads

Fine — `block-dna`, `paired-short`, `paired-title`, `pair-film-8`, `pair-reversed`, `pair-aligned`, `pair-assembled`, `pair-board-title`, `pair-board-open`, `paired-fragment`, `paired-gap`, `pair-board-intro`, `pair-board-start`, `pair-board-flip`, `pair-board-rc`, `pair-board-as-read`, `pair-board-success`, `pair-board-hints`, `note-board-paired`.

### paired

Why: Return to the two records after the break.

```html
<p>Read 1 and Read 2 come from opposite ends of one DNA fragment. In the Shakespeare puzzle every read faced the same way. Here we need to put the reads in the same orientation before we compare their bases.</p>
```

### pair-film-flip

Why: Keep the two actions together and use the term already taught.

```html
First reverse the order of the bases in Read 2. Then replace each base with its partner, swapping A with T and C with G. This gives the reverse complement of Read 2 in the same orientation as Read 1.
```

### paired-bridge

Why: Use the familiar term in the control.

```html
What if the paired reads don’t overlap?
```

### paired-gap-caption

Why: Explain the eight missing bases before naming a scaffold.

```html
The two 12-base reads leave eight bases unread in this 32-base fragment. If one read matches only one contig and its partner matches only another, their positions and directions can help place the contigs in order. Contigs linked across gaps in this way form a <b>scaffold</b>.
```

### pair-board-read

Why: Use the name of the operation beside the selector.

```html
Read to reverse-complement
```

### pair-board-wrong

Why: Replace offset with the action the learner can take.

```html
Check where the reads start and which strand each one shows. Bases in the same column should agree on this board.
```

## DNA overlaps

Fine — `dna-overlaps-short`, `dna-overlaps-title`, `dna-read-name`, `note-board-dna`.

### dna-overlaps

Why: Distinguish a real reference sequence from the simulated reads and explain the control.

```html
<p>These six practice reads were made from the first 30 bases of the bacteriophage PhiX174, a virus that infects bacteria. Its sequence is known, so a PhiX sample can be used to check an Illumina run. Some reads on the board represent the opposite strand.</p>
```

### dna-assemble

Why: Give the board one direct instruction.

```html
Drag the reads onto the board so that overlapping bases line up in the same columns.
```

### dna-hints

Why: Tie the numbered hints to the orientation of the starting read.

```html
<ul><li>Keep read 1 as sequenced. Find a read whose start matches its end.</li><li>For this orientation, select read 2 and use Reverse-complement read. Then do the same for read 5.</li></ul>
```

### dna-wrong

Why: Offer two concrete corrections.

```html
Check where the reads overlap. If a read clashes across the overlap, try its reverse complement or move it to a different column.
```

### dna-success

Why: The single-coverage column moves when the board is reversed.

```html
✔ All six reads fit. Look for the 1 in the coverage row. Only one read covers that base, so there is no second read to check it against.
```

## DNA k-mers

Fine — `dna-kmers-short`, `dna-kmers-title`, `dna-kmers-chop`, `dna-kmers-grow`, `dna-kmers-walk`, `note-dna-kmers-graph`.

### dna-kmers

Why: Name the starting k and use the same spelling for the phage.

```html
<p>Break these 24 bases of PhiX174 into 4-mers. Watch what happens to the graph when the same four bases occur twice.</p>
```

### dna-kmers-thick-note

Why: Correct even if a future example activates this card.

```html
A thicker arrow means the same connection was counted more than once.
```

### dna-kmers-loop-note

Why: Identify the actual return and the end of the input.

```html
Both copies of TTTC share one box. The second copy ends the sequence, but the arrow from the first copy is still there. Following it takes the walk round again.
```

### dna-kmers-contigs-note

Why: Explain the separate pieces without inventing two exits at TTTC.

```html
The graph shows how to keep going round the loop. Its arrows give no signal to stop at the second TTTC. The game reports the stretches it can follow unambiguously as separate contigs.
```

### dna-kmers-k-note

Why: Use the identity of the neighbours to motivate the change in k.

```html
The two copies of TTTC have different bases before them. A longer window can include those bases and distinguish the copies.
```

### dna-kmers-rerun-note

Why: Use the exact value and action.

```html
Set k to 6 and run the three steps again.
```

### dna-kmers-more

Why: Keep the DNA-specific counting argument in one place.

```html
<p>With only four bases to choose from at each position, there are just 256 possible 4-mers. Real assemblers often use k-mers of 21 bases or more because longer sequences are less likely to recur by chance.</p>
```

### dna-kmers-longer-note

Why: Tie the successful walk to this example.

```html
Each {k}-mer occurs just once in this stretch. The walk now spells the whole sequence.
```

## Phred scores and FASTQ

Fine — `phred-short`, `phred-title`, `phred-format`, `phred-base`, `phred-base-number`, `phred-score-number`, `phred-table-char`, `phred-table-score`, `phred-table-chance`, `phred-scale-chance`, `phred-scale-accuracy`, `phred-score`.

### phred

Why: Separate the general definition from selecting a base.

```html
<p>A <b>Phred score</b> tells us how confident the sequencer was about an individual base. Higher scores mean a smaller estimated chance of error. Select a base in Read 2 to see its score and what it means.</p>
```

### phred-scale

Why: Interpret the ten-point step without implying a universal upper limit.

```html
<p>A rise of 10 points means a tenfold drop in the estimated chance of error. At Q30, that chance is 1 in 1,000. Compare Q30 with Q20 and Q40 in the table.</p>
```

### phred-show-chars

Why: Name the display that the button reveals.

```html
Show FASTQ characters ▶
```

### phred-chars

Why: Explain one visible character and introduce the format at the reveal.

```html
<p>A <b>FASTQ</b> record stores a read’s sequence and one quality character per base. In this example, the character <code>?</code> represents Q30. The same position in the sequence and quality lines refers to the same base.</p>
```

### phred-fastq

Why: Both records were generated for the example.

```html
Show the two FASTQ records
```

## N50

Fine — `n50-short`, `n50-title`, `n50-summary`, `n50-bar`, `n50-yes`.

### n50

Why: Introduce N50 before asking the learner to calculate it.

```html
<p>To find <b>N50</b>, add the contig lengths from longest to shortest. Select the first bar that takes the total to at least half of all the assembled bases. The length of that contig is N50.</p>
```

### n50-fasta

Why: Explain what the unfamiliar file label opens.

```html
Show contig sequences (FASTA)
```

### n50-no

Why: The total can pass the halfway value.

```html
The total reaches {sum} bp here. Find the first contig that takes the total to at least {half} bp.
```

### n50-join

Why: Use a label that works in both toggle states.

```html
Unsupported join
```

### n50-joined

Why: Ask for an observation and tie it to the evidence.

```html
<p>We joined two contigs without read evidence. Find N50 again. A longer contig can raise N50 even when the join is wrong.</p>
```

## Active Recall · Real DNA

Fine — `recall-practice-4`, `recall-practice-5`.

### recall-practice-1

Why: Make the question self-contained even when the optional gap panel was skipped.

```html
<p>Two reads come from the ends of one fragment. Each matches just one place, on a different side of a repeat. Their spacing and directions fit the fragment. What does the pair tell us?</p><ul><li>✔ The two sides are likely linked. <i>The read positions support placing these contigs together in a scaffold.</i></li><li>We know every base between the reads. <i>The pair records only the two ends of the fragment.</i></li></ul>
```

### recall-practice-2

Why: Explain contiguity in words and preserve the evidence question.

```html
<p>An unsupported join raises N50. What changed?</p><ul><li>✔ The assembly now has longer pieces. <i>N50 measures contig lengths. The join still needs read support.</i></li><li>There is stronger evidence for the join. <i>Joining sequences does not supply evidence that they belong together.</i></li></ul>
```

### recall-practice-3

Why: Make the RNA case a supported application.

```html
<p>An RNA transcript is a copy made from DNA. Two versions contain the sections <code>A–B–C</code> and <code>A–C</code>. Could the version containing B be real even if fewer reads support it?</p><ul><li>✔ Yes. <i>A cell can make fewer copies of one version, so fewer reads may come from it.</i></li><li>No. <i>A low count by itself does not establish a sequencing error.</i></li></ul>
```

### recall-practice-6

Why: Check orientation first without treating it as the only explanation.

```html
<p>A read clashes with the others wherever you place it. What should you check first?</p>
<ul><li>✔ Whether it came from the opposite strand. <i>Try its reverse complement to see if the bases line up.</i></li>
<li>Whether it has a single sequencing error. <i>A single mistake would cause a mismatch at just one position in an otherwise matching overlap.</i></li></ul>
```

### recall-practice-7

Why: Test the reason for a longer k and use a distinct wrong answer.

```html
<p>Why do assemblers often use k-mers of 21 bases or more?</p>
<ul><li>✔ Longer k-mers are less likely to repeat by chance. <i>With only four possible bases at each position, the same 4-mer can occur in many places and create extra routes through the graph.</i></li>
<li>Longer k-mers give us more k-mers per read. <i>A longer window fits in fewer positions along the same read.</i></li></ul>
```

### practice-points

Why: Keep one useful rule per example, in the order played.

```html
<ul><li>Paired reads can link contigs across a gap. The sequence in the gap can still be unknown.</li><li>Reads can come from either strand. Compare a read’s reverse complement if its overlaps do not fit.</li><li>Longer k-mers are less likely to match by chance, but fewer fit in each read.</li><li>A higher Phred score means a lower estimated chance of a base error.</li><li>N50 measures contig lengths. Check the reads for evidence that a join is correct.</li><li>A less abundant RNA transcript can have fewer supporting reads.</li></ul>
```

## Credits

Fine — `footer`, `passage-credit`.
