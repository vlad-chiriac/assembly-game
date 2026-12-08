# Restructure: Illumina first, Shakespeare, then real DNA

## Why

The game is used in a 3-hour workshop for biology students who are new to bioinformatics (session 3 of a hard,
maths/coding-heavy week): intro lecture, the game, a cap-off lecture, a break, then coding a Unicycler loop. The
teacher wants the concepts (OLC, De Bruijn graphs, coverage, repeats) learnt while attention is fresh, a break
(run by the teacher), then a gentler block on real DNA that goes back over the same ideas, followed by the numbers
students meet in the practical (Phred scores, N50).

## Goals

- New order:
  1. **Introduction**: some genomics text, then the Illumina flow-cell film (today's paired-stage slides, from the
     DNA molecule to Read 1 and Read 2); then the Shakespeare analogy (the passage) and the sequencing slideshow.
  2. **OLC** and 3. **De Bruijn graphs**: as they are now.
  4. **Real DNA** (new block): paired reads (Read 2 turned round and complemented, then the existing four-read
     board), a simple DNA overlap board, a simple DNA k-mer/graph stage, Phred scores (numbers first, then the
     quality characters), N50, then recall.
- Real DNA stages are deliberately easy: students will be tired. They reinforce overlaps, k-mers and coverage, and
  add only what DNA brings: four letters (short overlaps and short k-mers are not unique) and two strands (a read
  can come from either, so it may need turning round).
- All prose for new or changed text is drafted by Astra Sol (gpt-6.2-sol, medium effort), in the teacher's style.

## Non-goals

- No cutting or shortening of existing stages yet: the teacher will test-run the new order first.
- No break card in the HTML: the teacher runs the break.
- The Shakespeare sequencing slideshow may repeat the film; leave it (noted in TODO.md).
- The lecture decks are context only and will change (they will cover Hamiltonian graphs too): do not redraw the
  game's graphs to match them, and no Hamiltonian/overlap-graph view for now.
- No merging or pushing.

## Anti-goals

- A tired student meeting a new kind of screen in the DNA block: DNA stages must look and work like the earlier
  ones.
- Losing any of the teacher's manual text edits (see "Prose").
- Copy-pasted stage code: new stages are made from existing activities plus data.

## Constraints

- One file, `assembly-game.html`; R-style JS (snake_case, few functions, short lowercase comments, no classes, no
  eval); diagrams and animations from shared data; reuse renderers (AGENTS.md).
- Edit with Python scripts (`assert s.count(old) == 1`, `newline=""`); syntax check the main script with
  `node --check`; check in the browser; commit each checked step (only `assembly-game.html`, plus docs/TODO when
  they change); message ends with the Co-Authored-By line. Leave `HANDOFF.md` and `AGENTS.md` alone.
- Work on a new branch `restructure` from `flow-cell-3d` (the 3D flow cell is the version being kept).
- Nothing may refer to a stage by its number or index: the order changes. Known cases: `assemble-whole` says
  "from stage 1"; the own-text box is shown "in stage 1" and opened with `go(0)`; comments name stages by number
  (comments can stay, but code must look stages up by name).

## Approaches

**DNA stages.** (A) reuse the existing activities with DNA data: the OLC board (`make_board`) with DNA reads and
the flip button the four-read pair board already has; the repeats stage's chop/build/walk with a DNA sequence and k
buttons. (B) write small purpose-built DNA stages. **Chosen: A**: same look as the earlier stages, least new code;
cost: a few Shakespeare assumptions (spaces shown as dots, word-based examples, "letters" wording) must be switched
off for DNA.

**Prose.** (A) Sol drafts one captions file (key → text) from before/after examples of the teacher's edits; the
teacher reads it in one place, then it is applied to the TEXT block. (B) Sol edits the HTML directly. **Chosen: A.**

## Design, in the order to build it (easy first)

1. **Branch and reorder** (no new content). Split today's `paired` stage in two, sharing `build_paired_slides`:
   - `film` stage (Introduction, first): the prep slides and the flow-cell deck, ending on Read 2.
   - `paired` stage (Real DNA, first): the two compare slides (Read 2 reversed and complemented; the assembled
     fragment with the "what if the mates don't overlap" box), then the four-read board.
   The film's last slide hands the same R1/R2 forward: the paired stage opens on them. Reorder `stages`; rename the
   last block (my call: "Real DNA"). Look stages up by name wherever code used an index. Stand-in text for new keys.
2. **Text moves.** Split today's `genome` text: the genomics half (four letters, genome sizes) goes above the film;
   the "imagine this speech is our genome" half stays with the passage. Fix "from stage 1". The RNA-seq recall questions stay;
   DNA questions are added with the DNA stages (stand-in wording until the prose step).
3. **Phred: numbers, then characters.** First the scores as numbers under R2's bases (Q20 → 1 in 100 wrong, Q30 →
   1 in 1,000), clicking a base gives its number and chance; then a step reveals the same bases as their FASTQ
   characters, with the Phred+33 lookup table; then the FASTQ record (as now).
4. **DNA k-mers** (new stage, repeats activity with DNA). A short real DNA sequence; small k gives repeated k-mers,
   a loop and several contigs, because with four letters short k-mers turn up in more than one place; a larger k
   gives one path. Spaces-as-dots and word wording off for DNA.
5. **DNA overlaps** (new stage, OLC board). A short real DNA stretch (my call: from the phiX174 genome, which every
   Illumina run spikes in), 5–6 reads, one or two from the other strand that need the flip button, and one spot
   covered by a single read (low coverage). Order in the block: paired → DNA overlaps → DNA k-mers → Phred → N50 →
   recall.
6. **Prose (last).** Build a before/after examples file of the teacher's edits from every source:
   - saved exports in Downloads: `assembly-game.html` (12-01) → `assembly-game(1).html` (12-02) →
     `assembly-game(2).html` (12-03);
   - commits `781426b` (saved copy, stages 1–6), `c004df8` (stage 7 text), `f9c46ee` (saved-copy edits),
     `aa6825f` (second loop card, teacher's wording), `b174b17` (fork cards, teacher's wording), `304e80c` (text
     fixes).
   Send Sol: the examples file, the keys to write with their current stand-ins and what each screen shows, and the
   audience. Sol returns a captions file; the teacher reads it; it is applied and checked in the browser.

## Answers to the builder check (calls marked "my call" can be overruled)

- **Sol** is called with the T3 `delegate_task` tool (provider codex, model `gpt-6.2-sol`, reasoningEffort
  `medium`), prose only, no code. The teacher reads the returned captions file before it is applied: the plan pauses
  there.
- **The live TEXT block is the latest version** of the teacher's edits (`781426b` was checked against the newest
  Downloads export; `f9c46ee` came after it). Exports and commits are only inputs for the examples file. Saved edits
  in a browser's localStorage are not carried over to renamed keys (my call: edits are folded into the file, not
  kept in browsers).
- **`genome` split** (my call): its first paragraph (four letters, human and onion genome sizes) goes above the film
  as a new key; the analogy paragraph, `genome-length` and the own-text box stay with the passage stage, which the
  own-text code finds by its name, not `go(0)`. New `-title`/`-short` keys for the film and the renamed block get
  stand-in wording.
- **Sequences must be real** (the teacher asked for real DNA): fetch phiX174 (NCBI J02482) once and pick stretches
  from it. With four letters, a real ~30-letter stretch already repeats short k-mers at k = 3, so the k-mer stage
  needs no invented sequence; pick a stretch that loops at small k and gives one path at a larger k.
- **Recall** (teacher, after review): the two RNA-seq questions stay ("let them think"); one question on DNA
  overlaps (a read from the other strand) and one on DNA k-mers (why short k-mers are not unique) are added;
  `practice-points` gets matching points.
- **Stage lookup** (my call): stages that must be found in code are found by `name` (unique apart from the three
  `recall` stages, which code never needs to find).

## Left to the builder

- Exact DNA sequences, reads and k values (kept small enough to fit on a phone screen at 16 px gutters).
- How the flip button is offered on the DNA overlap board (as on the four-read board).
- Stand-in wording before the prose step.
