# Brief: a critical re-review of the whole assembly game

You are reviewing an educational browser game about genome assembly. Its author is a teacher, and they want genuine,
blunt critique with pedagogy first. Do not edit any file in the repository. Write your review to the output file
named at the end of this brief.

## The teacher's own words (the lens for this review)

> the OLC and k-mer blocks are in my opinion very strong (if a bit long) and pretty much finished, and should be
> considered the target standard. The end of the Illumina slideshow, the 3rd stage with the shakespear genome, and
> the real DNA block are all still undercooked.
> here's my two cents: finish the illumina slideshow to the same standard as the first 1-15~ish slides, rethink the
> shakespear genome slideshow to be a very simple reinforcement of illumina sequencing and the shakespear analogy.
> And the real DNA block feels very AI-made (which it is tbf, i need to do a human pass of the text and games and
> general feel). consider my points, and the to-do, and re-review the entire game through the lens of what i've just
> said, the to-do, and the previous reviews. i want you to push back on my points, give me genuine critique, dont
> mince words, and put pedagogy first. I will have some non-negotiables but i need genuine critique and good
> reviewing.

## What to read (repository root is the working directory)

- `assembly-game.html`: the whole game, a single file. All learner-facing text is in the TEXT section near the top
  (`<div id="words">`, one element per `data-key`). The stage list is `const stages = [` in the script.
  - Stages (0-based index for `go(n)`): 0 film (Illumina slideshow, 20 slides: 9 prep slides `PREP_STAGES`, then 11
    flow-cell slides `flow_steps` in `film_slides`), 1 genome, 2 sequencing (Shakespeare slideshow), 3 olc,
    4 coverage, 5 whole, 6 recall, 7 kmers, 8 repeats, 9 build, 10 dbg, 11 recall, 12 paired, 13 dna-overlaps,
    14 dna-kmers, 15 phred, 16 n50, 17 recall. The teacher numbers them 1–18.
  - Text marked `[stand-in]` is placeholder prose not yet approved.
- `TODO.md`: the backlog.
- `HANDOFF.md`: the latest state, timing estimates and the summary of the earlier reviews.
- `docs/2026-12-08-review/`: the earlier reviews (`astra-text-review.md`, `astra-layout-review.md`,
  `claude-layout-review.md`) with screenshots, and `style-examples.md` (the teacher's own before → after rewrites,
  which show their voice).
- Earlier design docs in `docs/` if you need the history of a decision.

Play the game, don't only read it. Serve it with `python -m http.server 8765 --bind 127.0.0.1` from the repository
root and open `http://127.0.0.1:8765/assembly-game.html` (add `?v=N` after any reload to dodge the cache). In the
console, `go(n)` opens stage n. The text editor (Ctrl+Shift+backquote, then the pencil) adds Solve buttons to the
puzzles. Stop the server when you finish.

## What to deliver

1. **The teacher's points, one by one:** agree, disagree or partly agree, with your reasons. Push back where you
   think they are wrong, including on "OLC and k-mers are pretty much finished".
2. **The Illumina film:** what a learner should take from it for the rest of this game; which slides earn their
   place and which don't; what slides 16–20 need; accuracy problems; length.
3. **The Shakespeare genome and sequencing stages (2 and 3):** what their job is in the sequence of stages, and what
   they should contain.
4. **The Real DNA block (stages 13–18):** structure, through-line, redundancy, whether each stage earns its place,
   whether the final quiz tests only what was taught, and what "AI-made" feel you see in text, games and pacing.
5. **The whole game:** the through-line from first stage to last, time against the session (about 60 minutes before
   a break and 20 after), what to cut, and the most important problems you see that the teacher has not mentioned.
6. **Your recommended plan,** most important first, and the questions only the teacher can answer.

Be concrete: name keys, stages and slides, and quote text. Rank by impact on learning. Don't rewrite prose; the
review is about what to teach and how, not wording. Keep it under about 2,000 words.

Write the review to:
`C:\Users\vlad\AppData\Local\Temp\claude\s\103265892562\scratchpad\astra-rereview.md`
