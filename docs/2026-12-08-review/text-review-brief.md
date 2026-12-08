# Brief: review every piece of text in the assembly game

Read-only review. Do not edit, create or commit anything in the repository. The only file you write is the answer file
named at the end.

## The game

`assembly-game.html` (path below) is a single-file offline teaching game on genome sequencing and assembly. All the
text learners read lives in the `TEXT` object near the end of the file (keys such as `film`, `pair-step-r1`,
`repeats-...`, `recall-practice-3`). Code builds a few labels from data (for example the Phred table rows); the rest
of the code only places the text. Serve the file locally to see each key where it appears, for example
`python -m http.server 8790` in the repository folder (do not use port 8765).

The order of the game:

1. Illumina film: the teacher's genomics paragraph, then 20 slides (library prep, then the flow cell: bridge
   amplification, clusters, Read 1, turning round, Read 2, and a closing slide with the two reads).
2. Shakespeare: a passage as a "genome", a sequencing slideshow, overlap boards (OLC), k-mers, repeats, graphs.
3. Real DNA block (after a break, when learners are tired): paired reads, DNA overlaps, DNA k-mers, Phred scores
   (with a Q10 to Q40 table), N50, Active Recall.

## Who reads it

Second/third-year biology undergraduates, in the third session of a hard, mandatory week of maths and coding. Almost
none had done bioinformatics before this week. They play this game for about an hour in a 3-hour workshop, then
assemble genomes with Unicycler on the command line. Some are dyslexic (the game has an "easier reading" mode and a
read-aloud button), so short sentences and plain words matter.

## The teacher's style

`style-examples.md` holds every caption the teacher rewrote: the earlier text, then the teacher's version. It is your
style guide: study what changed and judge the text against it. Notes from an earlier comparison: the teacher spends
words on *why* something happens and cuts words where the picture already shows *what* happens; prefers plain
statements to questions; full sentences, friendly but not chatty; bold (`<b>`) for a new term the first time it is
used.

`captions.md` holds a writer's proposed rewrites of 31 keys (the Illumina film intro, the DNA overlaps, DNA k-mers and
Phred stages, two recall questions and the Real DNA key points). The teacher has not yet approved them. Review them
too: for each, say whether it is better than the text now in the page, and fix it if needed.

## What to check

Every key, in the order learners meet it (main stage text, slide captions, tutorial cards, hints, success and error
messages, buttons, quiz questions and their feedback, key-point lists):

- Correct science: anything wrong, misleading or out of date about Illumina sequencing, reads, Phred scores, FASTQ,
  overlaps, k-mers, de Bruijn graphs, contigs, N50.
- Fit to the teacher's style (above), and to these readers: sentence length, jargon used before it is explained,
  questions where a statement would do.
- One idea per step: text that explains more than the screen shows, or less than it needs.
- Consistency across the game: the same thing called by the same name everywhere (Read 1 / R1, k-mer, contig,
  strand, cluster...), bold used only for the first use of a term, the same tone and length across similar keys.
- Repetition: the same point made in two places (for example the Illumina film and the Shakespeare sequencing
  slideshow, which now follows it; or the Shakespeare repeats cards and the DNA k-mers cards). Say which one should
  keep it.
- Gaps: a term or idea a later key relies on that no earlier key introduces.
- Text a learner could skip without losing anything: say what to cut.
- Keep HTML tags the way the current text uses them, keep every `{placeholder}` exactly, keep `✔` where the text
  starts with it (in recall questions `✔` marks the right answer and `<i>` holds the feedback).

Do not rewrite text that is already fine: say "fine" for whole stretches rather than touching them. Do not rewrite
the first paragraph of `film` (the teacher's own genomics paragraph).

## Your answer

Write `text-review.md` next to this brief, with:

1. **Main findings** (up to 12, most important first): each a short paragraph naming the keys involved and the fix.
2. **Repetition and consistency**: a short list (term, where it differs, which form to use everywhere).
3. **Sol's captions**: one line per key in `captions.md`: keep as proposed / keep the current page text / use the
   fixed version given in section 4.
4. **Rewrites**: for each key you would change, a line `### key`, then one line starting `Why:` with the reason in a
   few words, then the new text exactly as it should appear in the page (HTML included). Group them by stage, in game
   order, under `## Stage name` headings.

Then reply with one line saying it is written.
