# To do

**Dyslexia support**
- [x] Main text at 16 px and no labels in capitals, for everyone
- [x] "Easier reading" toggle: larger text, wider spacing, cream background
- [x] "Read aloud" button on each stage's text and tutorial cards
- [ ] Have a dyslexic student try the game, and note where they slow down: the text or comparing reads
- [ ] Only if comparing reads is the problem: a coloured shape for each base in the DNA stages, with its letter inside

**Restructure (Illumina slideshow first, then Shakespeare, then real DNA)**
- [x] just-dna branch: the whole game on phiX DNA, no Shakespeare; k-mer stages at k = 25 (see HANDOFF)
- [ ] Choose between `revision` (Shakespeare, then DNA) and `just-dna` after a test run
- [x] The Shakespeare sequencing slideshow: shorter intro, analogy table, a "which read crosses the cut?" question (revision branch)
- [x] Stage 1 Illumina slideshow: core route of 16 slides with a More detail toggle (21), predict-the-first-base, phasing slide (revision branch)
- [ ] Test-run the Illumina slideshow's core route: is it short enough, and is anything in the detail slides needed?
- [ ] Cut stages down to fit the two 30-minute game blocks (break after stage 7), after a test run
- [ ] Final recall: add one question in a different form from the text questions (e.g. a letter grid: which read crosses this cut?)
- [x] Paired stage's gap slide cut, with its recall question (revision branch)
- [ ] Human pass of every `[stand-in]` text (the revision added many)
- [ ] Stages 8–11: what an arrow means drifts (next window; seen side by side; possible but unseen); one read-support guess at the first fork is in
- [ ] Human pass check at the move to the DNA graph (Astra): can a learner point to the reads that support an arrow, and say what the assembler knew before anyone checked the reference?

**Slideshows: the words next to the change** (see HANDOFF, "Next: slideshow words")
- [ ] Pick the design from B (label at the change, change lit up), C (pointer card) and E (side notes), or a mix
- [ ] Mock one stage 1 flow-cell slide in the chosen design before building (the diagrams fill the panel there)
- [ ] Build it once in `make_slides`, so every slideshow (stage 1 and 3.1) uses the same design and code
- [ ] Rewrite each slide's text to fit it: a few words at the change, the rest in a short line or note (about 30 slides)

**Later topics**
- [x] Forward and reverse reads (paired stage: R1/R2 files, reverse, complement, overlap)
- [x] Phred scores (per-letter quality, FASTQ / FastQC)
- [x] Trimming bad read ends and adapters (fastp): trimming stage
- [ ] FASTA files: headers are shown in the Real DNA stages (revision branch); a stage of its own is still open
- [x] N50: the assembly report stage (QUAST-style, forced join, k = 4 or 5)
- [x] Real DNA sequences in the later stages (phiX174, one set of settings)
- [ ] Long reads (Nanopore, PacBio): they span repeats, and OLC-style assemblers are used for them today
- [x] DNA has two strands: a read can come from either, so overlaps are checked against the reverse complement too
- [ ] Scaffolds: contigs put in order, with gaps of unknown sequence between them
- [ ] Checking an assembly is right, not just long (BUSCO)
- [ ] Two copies of each chromosome: differences between them make bubbles in the graph
- [ ] Show that a longer k isn't always best: too long, and the assembly breaks into lots of small contigs

## Code review (2026-12-14): research done, nothing changed yet

Best-practice research (WCAG 2.2 AA, MDN, web.dev, OWASP) and a review of the code. Already fine: localStorage wrapped, typed input checked and escaped, reduced motion respected, decorative SVGs hidden, board keyboard-usable, focus outlines, a11y-dialog menu.

- [ ] Read aloud: `last.onend` throws if a button finds no text; speak one sentence at a time (Chrome cuts long utterances).
- [ ] One teardown per stage: restart tutorials / remake rebuild stages without stopping timers and ResizeObservers (the slideshow's text observer is never disconnected).
- [ ] Reduced motion read once at load: listen for changes to the media query.
- [ ] Changing stage: move focus to the stage heading (tabindex -1) and update document.title.
- [ ] K-mer pool chips are spans (mouse only): make them buttons; give each graph a short text description (WCAG 2.1.1).
- [ ] Slideshows: slide text and caption are both aria-live, so each step is announced twice; keep the caption only.
- [ ] Measure: a click-then-click way to place a read without dragging (WCAG 2.5.7); small controls at least 24x24 px (2.5.8).
- [ ] Move the headless probes (whole-stage walk, slideshow walk, placeholder check) and a run script into tests/ in the repo.
- Leave as is: innerHTML only takes our own text or escaped input; the text editor's saved HTML is per browser; D3 v4.8 works offline; no CSP needed for a local file.
