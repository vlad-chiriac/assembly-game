# Prose brief: the words in the slideshows' pointy boxes

You are writing on-screen text only (no code, and do not edit `assembly-game.html`). Research first, then write your
answer to the file named at the end.

## What this is

`assembly-game.html` is a single-page teaching game on genome assembly. Its three slideshows (stage 1, the Illumina
slideshow; stage 3, paired reads; stage 6, coverage) are getting **pointy boxes**: small boxes drawn over the picture,
with a point touching the thing they are about. A slide with motion now plays in **steps**: each step is

- **look**: the animation is paused; the box points where the change will happen and says what to watch for. The
  box holds the button that plays the step.
- **watch**: the change plays; the box holds still and its point follows the moving part. Its words do not change.
- **explain**: paused again; the box says what just happened and why.

A slide with no motion has one or two still boxes. Read `pedagogy.md` (next to this brief) for why it works this way.
Pedagogy comes first: every box must help a novice see and understand the one thing it points at.

## Who reads it

Second/third-year biology undergraduates, in a hard, mandatory week of maths and coding. Almost none have done
bioinformatics before. Afterwards they assemble genomes on the command line, so the sequencing ideas must be right.

## What to read

1. `pedagogy.md`: the rules (look / watch / explain; few predictions; no repeating the slide text).
2. `step-map.md`: every slide, its steps, and what each box points at. This decides **where** boxes go; you decide
   **what they say**. If the map misses a step or points at the wrong thing for the teaching, say so in your notes
   section (below), but still write the boxes as mapped.
3. Each slide's current main text: the `<div data-key="...">` entries in `assembly-game.html` (search for the key in
   the map: `pair-step-*`, `pair-files-*`, `seq-slide-*`, and the note cards `pair-card-strands`, `pair-card-phase`,
   `pair-r1-note`). Follow the main text where you can: same terms, same facts, same order. "[stand-in]" in it marks
   text the teacher has not approved yet.
4. `../2026-12-08-review/style-examples.md`: every caption the teacher rewrote, earlier text then the teacher's
   version. Learn the teacher's style from the pairs; your own reading comes first. Notes from an earlier comparison:
   the teacher spends words on *why* something happens and cuts words where the picture already shows *what*; prefers
   plain statements to questions; full sentences, friendly but not chatty; `<b>` for a new term the first time it is
   used. Also: plain British English, no jargon left unexplained, no exclamation marks.

## Research first

Before writing, check the science of every claim you will make against reliable sources (Illumina's own
documentation of sequencing by synthesis and bridge amplification, and textbook or review sources): adapters, index,
primer-binding sites, the flow cell's surface strands, bridge amplification, which strands are cut before Read 1 and
Read 2, dye and terminator cleavage, phasing and pre-phasing, why quality falls along a read, paired-end reads, FASTQ
lines, Phred scores. Where the game simplifies, keep the simplification but never say something false. List what you
checked, with links, in your notes section.

## Rules for the words

- **Look**: at most about 10 words; says where to look and what to watch for ("Watch this end: ..."), not the
  answer. Where the map says **Predict**, write a short question the student can answer from what they have already
  seen, and make the explain box give the answer.
- **Watch**: no new text (the look box's words stay).
- **Explain**: one or two short sentences, at most about 25 words; what happened and why it matters.
- **Still boxes**: a few words naming the thing, plus why it matters if that fits (at most about 15 words).
- Do not repeat the slide's main text word for word. If a box now says what the main text said, propose a shorter
  main text for that slide (it gives the big picture and the *why*, once).
- With More detail on, boxes may say more; mark detail-only wording with `<span class="only-detail">...</span>` and
  the plain version with `<span class="only-simple">...</span>`, as the main text does.
- Keep `{placeholders}` exactly where you use the main text's numbers (`{read_length}`, `{overlap}` and so on).
- Bold (`<b>`) a term the first time any box or text uses it.

## Your answer

Write `sol-box-prose.md` next to this brief:

1. One section per slideshow, one `###` heading per slide (the slide's key), then for each step `look:`, `explain:`
   (and `still:` for still boxes), each with the box's target as in the map, then its HTML text. Then, if needed,
   `main text:` with your proposed shorter main text.
2. A last section, **Notes**: steps or targets you would change and why; facts you checked, with links; anything
   that could not be said truthfully in the space.

Reply with one line saying it is written.
