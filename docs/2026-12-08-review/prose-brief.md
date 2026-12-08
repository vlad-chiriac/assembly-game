# Prose brief: captions for the restructured assembly game

You are writing on-screen text only (no code). Write your answer to the file named at the end.

## Who reads it

Second/third-year biology undergraduates, in the third session of a hard, mandatory week of maths and coding. Almost
none had done bioinformatics before this week. They play this game for about an hour in a 3-hour workshop. The real
DNA block comes after a break, when they are tired, so its text must be short and easy. Afterwards they assemble
genomes with Unicycler on the command line.

## The teacher's style (learn it from style-examples.md)

`style-examples.md` (next to this brief) holds every caption the teacher rewrote: the earlier text, then the
teacher's version. Study what changed and write the same way. Your own reading of the pairs comes first; notes from an
earlier comparison: the teacher spends words on *why* something happens and cuts words where the picture already shows
*what* happens; prefers plain statements to questions; full sentences, friendly but not chatty; bold (`<b>`) for a
new term the first time it is used.

## The order of the game now

1. Illumina film (stage 1): genomics paragraph, then slides of library prep and the flow cell, ending at Read 2.
2. Shakespeare: the passage as a "genome", a sequencing slideshow, OLC boards, k-mers, repeats, graphs.
3. Real DNA block (new): paired reads (Read 2 turned round, a four-read board) → DNA overlaps → DNA k-mers →
   Phred scores → N50 → Active Recall.

## Keys to write

Write each key below. Keep HTML tags the way the current text uses them (`<p>`, `<b>`, `<ul><li>`, `<i>`,
`<code>`), keep every `{placeholder}` exactly, and keep `✔` where the current text starts with it (in recall
questions, `✔` marks the right answer and `<i>` holds the feedback shown after answering). Remove every
"[stand-in]". Lengths: stage intros 2–4 short sentences; tutorial cards 1–2 sentences; buttons a few words.

- `film-title` (heading, now "Illumina sequencing"), `film-short` (progress-bar label, now "Illumina").
- `film`: the first paragraph is the teacher's own genomics paragraph: keep it word for word. Rewrite only the
  stand-in second paragraph that leads into the slides (Continue button steps through them).
- `sequencing-title`: the Shakespeare sequencing slideshow's heading. The film now covers Illumina, so this heading
  should say we now sequence the speech. (Do not rewrite `sequencing-one`; that is for later.)
- `block-dna` (progress-bar block name, now "Real DNA").
- DNA overlaps stage (`dna-overlaps-title`, `dna-overlaps-short`, `dna-overlaps`, `dna-assemble`, `dna-hints`,
  `dna-success`, `dna-wrong`). The screen: six reads from bases 1–30 of phiX174 (a small virus Illumina adds to every
  run as a control) on the same drag-and-drop board as the paired reads, with a "Reverse-complement read" button.
  Reads 2 and 5 came off the other strand and must be turned round. A coverage row shows how many reads cover each
  base; base 18 is covered by one read only. `dna-hints` is a list shown one hint at a time.
- DNA k-mers stage (`dna-kmers-title`, `dna-kmers-short`, `dna-kmers`, `dna-kmers-more`, `dna-kmers-chop`,
  `dna-kmers-grow`, `dna-kmers-walk`, and the tutorial cards `dna-kmers-thick-note`, `dna-kmers-loop-note`,
  `dna-kmers-contigs-note`, `dna-kmers-k-note`, `dna-kmers-rerun-note`, `dna-kmers-longer-note`). The screen: 24
  bases of phiX174 (`GAAGTTAACACTTTCGGATATTTC`) are chopped into 4-mers; `TTTC` occurs twice, so the graph loops and
  the assembler reports separate contigs; k buttons 4 and 6; at k = 6 nothing repeats and the walk spells the whole
  line. The point: with only four letters, short k-mers repeat by chance (in English a repeat is a whole word or
  phrase); real assemblers use k of 21 or more. `dna-kmers-more` appears after the first walk. These mirror the
  Shakespeare repeats cards (`repeats-*` in style-examples.md and in the current page) and must not repeat them.
- Phred (`phred`, `phred-show-chars`, `phred-chars`). The screen: Read 2's 12 bases each show a Q score (Q10–Q40);
  clicking one says its chance of being wrong. A button then shows the same bases as their FASTQ characters
  (`+ 5 ? I` for Q10 20 30 40), with a table, then the FASTQ record. Numbers first, characters second.
- Recall: `recall-practice-6` (a read clashes everywhere: it came off the other strand) and `recall-practice-7` (why
  real k is 21+). Same format as `recall-practice-1..5`: a question in `<p>`, then a `<ul>` of 2–3 answers.
- `practice-points`: the key-points list for the Real DNA block; keep the teacher's existing items, tidy the two new
  ones.

The current text of every key is in `current-captions.md` next to this brief.

## Your answer

Write `captions.md` next to this brief: for each key, a line `### key` followed by the new text exactly as it should
appear in the page (HTML included). Nothing else in the file. Then reply with one line saying it is written.
