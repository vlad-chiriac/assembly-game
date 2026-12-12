# Does the game teach? A short concept test and a think-aloud guide

No published study has tested whether an assembly game helps undergraduates learn (see
`~/.claude/knowledge/pedagogy-interactive-science-tutorials.md`). Engagement figures do not answer it: in a
600-person study of explorable explanations, engagement did not predict learning. This kit gives a quick way to
check.

## How to run it

1. Give the test on paper or in a form **before** the session (5 minutes), and the same test **after** it (or a week
   later, to see what lasts).
2. Mark each item right or wrong, then compare the share right per item before and after. An item that does not
   move points to the stage that teaches it.
3. Ask students how sure they were (sure / unsure) on each item. A confident wrong answer is a misconception worth
   a slide.
4. The questions differ from the game's own recall questions on purpose, so they test understanding, not memory of
   the questions.

## The test (✔ marks the answer)

1. A sequencer reads a genome in short pieces. Why is the genome not read in one go?
   - ✔ The chemistry loses accuracy after a few hundred bases, so it is read in short stretches.
   - The genome is too big to fit in the machine.
   - Only the genes need reading.
2. What is a cluster on a flow cell?
   - ✔ About a thousand copies of one DNA fragment, read together so their light is bright enough to see.
   - A group of different fragments that are read together.
   - The part of the genome with the most genes.
3. Read 2 of a pair is the reverse complement of the fragment's other end. Before looking for an overlap with Read 1,
   what must you do with it?
   - ✔ Reverse it and swap each base for its partner.
   - Nothing; the reads can be compared as they are.
   - Only reverse it.
4. Two reads share their last and first 3 bases. Is that enough to say they overlap?
   - ✔ Not on its own: in DNA, 3 matching bases turn up by chance all the time.
   - Yes: any shared bases mean they overlap.
   - Only if the reads are the same length.
5. At one position, 9 reads say G and 1 read says T. What does the consensus say, and why?
   - ✔ G: most reads agree, so the single T is probably a sequencing error.
   - T: the newest read wins.
   - Both: the assembly keeps every base.
6. With k = 4, how many k-mers does the read ACGTAC give?
   - ✔ 3 (ACGT, CGTA, GTAC).
   - 6.
   - 4.
7. A stretch of the genome repeats, and the repeat is longer than k. What happens to the assembly?
   - ✔ The graph forks at the repeat, so the assembler stops there and gives separate contigs.
   - The repeat is removed.
   - Nothing; a longer repeat is easier.
8. Assembly A has N50 = 4 kb and Assembly B has N50 = 5 kb, and B joined two contigs that no read supports. Which is
   better?
   - ✔ A: a bigger N50 only means a better assembly when the joins are supported.
   - B: a bigger N50 is always better.
   - They are the same.

## Think-aloud (3 to 5 students, 20 minutes each)

- Ask the student to work through stages 1, 7 and 12 out loud while you note: where they hesitate, what they click
  first, what they say the picture shows, and what they skip.
- Prompts, only when they fall silent: "What are you looking at now?", "What do you expect to happen?", "What did that
  just show?"
- Don't help unless they are stuck for over a minute; note where.
- Afterwards: "Which part would you explain to a friend, and how?" Their own words show the mental model they built.

Five think-alouds usually find most usability problems; the concept test shows the learning.
