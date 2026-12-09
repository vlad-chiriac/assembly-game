# Revision branch: design

Branch `revision`, from `restructure` at `dcceab3`. Approved by the teacher on 2026-12-09 ("you have approval to
build the revision branch"). Built long, at the standard of the OLC and k-mer blocks; the teacher cuts to time later.

## Why

The game is not assessed; students pass their assessments anyway. It exists so they genuinely understand assembly.
In the session they normally meet genomics, bioinformatics and coding all at once and come away having copied
commands without learning anything. The game separates the ideas out first, with no Linux and no files, so the
practical has something to hang on.

The session: intro lecture 15–20 min, game 30, break 5–10, game 30, cap-off lecture ~10, then coding (course page
2.2, mostly copied from the screen): FastQC → fastp → FastQC → Unicycler on short paired reads (`-1 R1 -2 R2`) →
QUAST (contigs, total length, N50). No Bandage, no long reads.

**Success:** at the practical, a student can say in plain words why each step is there:
- FastQC and fastp: reads come with quality scores and sometimes adapter on the end, so we check them and trim.
- `-1 R1 -2 R2`: every fragment was read from both ends.
- Unicycler: chops reads into k-mers, builds a graph, walks it into contigs; repeats and coverage gaps break it.
- QUAST: N50 describes how long the pieces are, not whether they are right.

**Anti-goal:** the game becomes a fourth thing to get lost in (chemistry terms, file-format trivia, a topic per
stage). Detail stays available as optional depth, off the core route.

## Non-negotiables (teacher)

- The game never uses the students' practical dataset and gives no way to get data out and into Unicycler (no
  FASTQ/FASTA downloads). On-screen views of the game's own data are fine.
- Keep the current block layout (Introduction, OLC, De Bruijn graphs, Real DNA) and stage order, but build every
  change so the "practical in miniature" order is a matter of moving entries in `stages` (below).
- Remove the "use your own text" feature (feature creep).
- Code style: the teacher's R-like JS (snake_case, few small functions, short lowercase `//` comments, no classes);
  AGENTS.md: pedagogy first, derive diagrams from shared data, reuse renderers.
- Never push or merge; commit each checked change.

## Approaches considered

- **A. The practical in miniature** (chosen): one small phiX dataset followed through the practical's steps.
- **B. One disputed join** (Astra): the block argues one join from pair evidence to N50. Used once, at the end: the
  assembly report forces a join across a repeat; N50 goes up; the join turns out wrong.
- **C. Fix in place**: rejected; leaves six unconnected topics.

## Shared data (one source for every Real DNA stage and the film)

In SETTINGS, next to `phix_bases` (first 54 bases of phiX174, NCBI J02482):

| Name | Value | Used by |
|---|---|---|
| `fragment_at`, `fragment_length`, `read_length` | 6, 19, 12 | film and paired stage: the followed fragment is `phix_bases.slice(6, 25)`; R1 = its first 12 bases, R2 = reverse complement of its last 12; they overlap by 5 |
| `phix_stretch`, `dna_reads` | bases 1–30, six reads (as now) | DNA overlaps board |
| `phix_kmer_line` | bases 29–54 (was 25–48) | DNA k-mers and the assembly report: TTTC occurs twice mid-line with different next bases; k = 4 gives contigs of 10, 4, 11 and 9; k = 5 gives one contig of 26 |
| `dna_ks` | [4, 5] | both of the above |
| `r2_quality` | `IIIIII?5?I++` (as now) | Phred and trimming: the same R2 |
| `adapter_seq`, `short_insert_at`, `short_insert_length` | `AGATCGGAAGAGC` (start of the TruSeq adapter), 40, 8 | trimming: an 8-base insert read for 12 cycles runs 4 bases into the adapter |
| `trim_q` | 20 | trimming: trailing bases below Q20 are cut |

Every stage derives its content from these with shared helpers (`reverse_complement`, `find_contigs`, `spell`,
`kmers_of`, `count_kmers`); no stage reads another stage's run-time state, so stages can move. Texts take values
through `{placeholders}` (overlap, lengths, repeat k-mer) rather than writing letters in.

## Changes, by part

### Removed: your own text
The tickbox, the passage textarea, `own_text`, `pick_kmer_reads`, `repeat_chunk`, `build_chunk`, `read_around`,
`puzzle_chunk`/`random_chunk` fallbacks, `unsupported` and the skipping in `step_to`, the `own-*`, `unsupported`,
`genome-name-own` and `fork-quote-own` keys, `.own-text` CSS, `own_*` settings. The repeats stage's own sentence box
(inside one stage) stays.

### Film (stage 1)
- **Core route and optional depth.** `make_slides` gets an `optional` flag per slide and a "More detail" toggle in its
  button row (key `film-detail`), counting only the slides shown. The film marks `index`, `tip`, `bend` and `copy` as
  optional (a settings list `film_detail_slides`; `film_detail` false by default). The cluster slide still shows
  copying round by round, so the core route keeps "one fragment becomes a cluster".
- **Strands.** `pair-card-strands` says the forward strand has the sequence of the strand we followed onto the glass
  (the code is consistent; the caption was ambiguous against the drawn insert).
- **Read 1 (slide r1):** one job: a primer on every forward strand, one base added per cycle, one colour per base,
  recorded as a letter. Before the cycles start, the learner predicts the first base (four buttons; the partner of
  the template base). The index-read detour goes.
- **New slide `phasing`** after r1: the same cluster, with some strands one cycle behind in the last cycles; their
  lights show the previous base's colour; the last recorded letters are marked unsure. Caption: over many cycles a
  few strands fall out of step, the colour blurs, the sequencer is less sure and records how sure it is (its
  quality score); sometimes it calls the wrong base.
- **turn / r2 / reads:** turn tracks that the new strand washes away while the recorded R1 stays; r2 names the other
  end and direction; reads ends on the pair: same fragment, two reads, genome position unknown, saved in two files
  (R1 and R2). No "first with a speech, then with real DNA".
- The fragment comes from `phix_bases` (above).

### Shakespeare genome and sequencing (stages 2–3)
- Stage 3's intro shrinks to two or three sentences plus a short analogy table (key `seq-analogy`): letter = base,
  speech = genome, copies = the DNA of many cells, each read = one cluster's read, a typo = a miscalled base. Keep
  "real reads are 100–300 bases; ours are about {read_mean} letters".
- The slideshow becomes a list of slide objects (key + draw), so slides can be added, cut or reordered.
- **New interactive slide** after "Now reads from different copies overlap": two neighbouring reads from copy 1 and
  three reads from copy 2; the learner picks the one that spans the cut between them (right: its overlaps are
  marked; wrong: why). Chosen from `passage_reads` by the seed.

### OLC block (stage 5, coverage)
- **Hidden sentence:** puzzle flag `hide_sentence` on the gap, single and errors boards: the Sequence line shows
  hidden text until the board is solved, then reveals the original.
- **One board at a time:** stage flag `one_at_a_time`: each board appears when the one before is solved.
- **Pre-placed reads:** puzzle flag `preplace`; the board starts with every read placed except those covering the
  puzzle's `focus` columns (gap edges, the single-coverage letter, the error columns), which the puzzle builders
  return. Used on boards 2 and 3.

### Real DNA block (current order kept; one new stage)
1. **Paired reads (13):** a new first slide shows two files, R1 and R2, each with the reads of three fragments in
   the same order; fragment 1 (the film's) is highlighted in both. Then flip and overlap (as now), then the "mates
   don't overlap" diagram as a slide on the main route (not hidden in a details box). The 4-read board starts with
   A R1 placed (guided), fragment B continues along phiX.
2. **DNA overlaps (14):** the independent strand challenge. Text: simulated reads from real phiX (no "every run").
   After solving, the learner clicks the base they would trust least in the coverage row (board flag
   `ask_weakest`; right when its depth is the minimum).
3. **DNA k-mers (15):** the new line and ks; notes name the repeat via `{repeat}`; the k note adds that Unicycler
   tries several k and keeps the best graph. Dead thick-arrow note stays harmless.
4. **Phred (16):** one decision: "Which base would you most want another read to confirm?" (right: the lowest
   score). Characters and FASTQ stay behind their button.
5. **New: Trimming (after Phred), activity `trim`:** (a) a 12-cycle read of an 8-base insert: the learner clicks
   where the insert ends; the 4 adapter bases (adapter colour, as in the film) are trimmed; (b) the same R2 as the
   Phred stage with its scores: "Trim bases below Q20 from the end" cuts the last two; (c) a FastQC-style chart of
   mean quality at each position across 40 simulated reads, before and after trimming (one shared chart renderer;
   seeded). Says that this is what fastp and the second FastQC check do.
6. **Assembly report (17, was N50):** from `phix_kmer_line` at a chosen k (buttons from `dna_ks`): a QUAST-style
   table (contigs, largest, total length, N50) and the running-total bars (existing interaction). After the first
   right answer, "Force a join across the repeat" appears: N50 rises (10 → 17 bp at k = 4); the question "N50 went
   up. What evidence did we gain?"; then "Check against phiX": the joined contig is not in the genome. At k = 5:
   one contig, N50 = total length (what a good small-genome assembly looks like).
7. **Recall (18):** questions on what was taught: mates across a gap; why trim a high-quality adapter base; why two
   files; Q20 vs Q30; a read that clashes everywhere (try the reverse complement first); why k = 5 fixed this repeat;
   what an unsupported join does to N50. The RNA questions go. Key points map to the practical's steps.

### Reordering into the practical's order
A comment above `stages` gives the order: paired → phred → trim → dna-overlaps → dna-kmers → n50 → recall. Moving
those entries is the whole change; no text or code assumes the order.

## Amendments after Astra's builder check

1. **Say what is simplified.** The DNA k-mer stage (like the Shakespeare repeats stage) chops a known stretch, not
   reads; its text says so ("an assembler chops every read; here we chop the stretch they came from, to keep the
   graph small"). The QC chart's 40 reads are labelled as simulated reads from the same run.
2. **The forced join, exactly:** at k = 4 the contigs are 10, 4, 11 and 9 bp (total 34; N50 10). The join walks the
   10-bp contig, through the 4-bp repeat contig, into the 9-bp contig, counting each three-base overlap once: one
   17-bp contig (TTAACACTTTCTGATGA); the 11-bp contig stays. New total 28, N50 17. A note explains why the bars add
   up to more than the 26-base stretch (contigs share k − 1 bases where they meet). The check is against "the known
   stretch". No claim that one contig is a good assembly; at k = 5 there is no join to force (button hidden).
3. **Film core route:** the whole bridge demonstration is optional (`bend`, `copy`, `split`, with `index` and `tip`).
   The core goes attach → extend → cluster → pick, and `pair-step-pick` names forward and reverse strands itself.
   The paired stage's files slide shows two labelled strips (R1 file, R2 file) with the same fragment name, not
   three rows of file contents.
4. **One read-support decision at the first fork** of the build-a-graph stage (10): the learner chooses between the
   possible next k-mers, then sees which the reads support.
5. **Acceptance checks:** Phred accepts either of the two Q10 bases at the end. The post-trim chart takes each
   position's mean from the calls that survive and shows how many remain. Test direct entry and fastforward in both
   stage orders, including the report at k = 5.

## Text

New and changed captions are drafted by Claude in the teacher's style and marked `[stand-in]`, as before, for the
teacher's human pass (and Task 7, Sol's drafts) later. Keys keep the existing naming (`trim-*`, `report-*`).

## Out of scope (into TODO)

- Stages 8–11: what an arrow means drifts (next window; seen transition; possible but unseen). One "which arrow
  has read support?" moment at the first fork (Astra).
- Timing and cuts (after a test run); the dyslexia trial.
- Long reads (extension 2.3).

## Checks

Syntax check of both scripts after each change; each part checked in the browser (stage opens, interaction works,
console clean, fastforward finishes it); `go(n)` through every stage at the end; Save edits in the text editor still
exports.
