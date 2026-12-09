# Transcript: teacher and Claude, from when your re-review started until now

(Messages in order. "Teacher" is the game's author; "Claude" is the main session.)

---

**Teacher:** im ok with building things up to be too long at a high standard and then cutting down to the required size.

**Claude:** Astra 6.2 High is now running the same whole-game review, independently. It has your message word for
word, the TODO, the handoff, both earlier reviews and your style examples, and it's asked to play the game. It doesn't
see my critique, so where we agree means more. Its review will land in `astra-rereview.md`, and I'll put it side by
side with mine.

Building long and cutting afterwards: fair, and that settles my first objection. I've saved it as a working rule. My
point about the film's content still holds, though: sequencing by synthesis and the cycle blurring that causes errors
deserve more slides whatever length the film ends up, because the rest of the game uses them. The adapter, index and
tip slides teach things nothing later uses, so they're where I'd cut first when the time comes.

The question from my review is still open: what do students do in the practical right after this session?

---

**Teacher:** My idea for the 3 hour session:
Small intro powerpoint/lecture ~15-20min
HTML game ~30 min
small break ~5-10min
HTML game ~30min
cap-off lecture and break ~10min
coding, however they'll be copying the previous day's scripts and editing a bit of text which shouldnt take too long.
they usually just copy the code off the lecture displays.

**Claude:** The session as described: intro lecture 15–20 min; game part 1, 30 min; break 5–10; game part 2, 30 min;
cap-off lecture and break ~10; then coding, mostly copied from the screen (the Unicycler practical, building on the
previous day's QC scripts).

What follows from that:
1. The game gets 60 minutes in two halves of 30. The last estimate was ~85 minutes, so about 25 minutes must go
   eventually. Building long first is fine; this is just the target.
2. The break should come after the OLC recall (stage 7), not before Real DNA, which changes the restructure agreed on
   8 December. Film + Shakespeare + OLC come to about 34 minutes, roughly one half; De Bruijn + Real DNA come to about
   48, so part 2 is where the squeeze is (~18 minutes over). Ending a half on a quiz is also a good break point.
3. The coding is copy-paste, so the game is where understanding happens. That makes Real DNA's job clearer than "more
   topics": it should be about what students will see when they run Unicycler an hour later: two FASTQ files, R1 and
   R2 (that's why paired reads matter), quality scores (yesterday's QC), an assembler building a k-mer graph at
   several k, and contigs, a graph and N50 at the end.
4. That's the through-line Real DNA is missing: "What will the assembler do with your files?" It also gives clear
   grounds to drop the RNA transcript quiz, which teaches nothing they'll meet.
5. Anything the cap-off lecture covers can leave the game; the intro lecture could take the genome-size paragraph that
   opens the film.

Question: in the coding part, do they run Unicycler on short reads only, or with long reads as well?

---

**Teacher:** the coding session is on the github bioinformatics training web link

**Claude:** I read page 2.2, "Genome Assembly"
(https://peter-kille.github.io/Bioinformatics_TrainingWeb/2.2_genome_assembly.html). Short reads only. Students run
FastQC → fastp (adapter removal and trimming) → FastQC again; Unicycler with `-1 R1 -2 R2` (on short reads,
effectively SPAdes, a de Bruijn assembler); QUAST, which reports total length, GC, number of contigs and N50; and,
optionally, Bandage, which shows the assembly graph (`.gfa`) with the "links between contigs". Long reads only come in
extension 2.3. The page itself doesn't explain k-mers, graphs, repeats or coverage, so the game is the only place
students learn why any of these steps happen.

What that changes, including a correction to my own review:
1. I was partly wrong about the film's adapter slides. Adapters come back in fastp, which trims them off. The game has
   to make that link explicit: an adapter shows up inside a read when the insert is shorter than the read, and that's
   what fastp removes. Indexes, tips, primer sites, denaturing and bridges still never come back.
2. Real DNA gets a clear target: R1/R2 → paired reads; FastQC → Phred; fastp → adapters and trimming; Unicycler → the
   k-mer graph and repeats; QUAST → contigs and N50; Bandage → a graph whose nodes are contigs, joined where a repeat
   stopped the walk. The game's de Bruijn stages already draw exactly what Bandage shows.
3. Long reads belong at most as a one-line teaser at the end, for the extension. The RNA transcript questions should go.
4. N50 should look like a QUAST report (contigs, total length, N50), measured on contigs the learner built, not three
   made-up bars.

What are your non-negotiables?

---

**Teacher:** i will not have their actual dataset get used here, or have any way to get their data from the HTML game
and into unicycler.

**Teacher:** its just short reads

---

(Your review then arrived. Claude checked two of its claims in the code and confirmed both: the gap board prints the
target sentence, and the strand labelled FORWARD is the reverse complement of the displayed insert. Claude's own
review, written before yours and independently of it, is in `docs/2026-12-09-rereview/claude-rereview.md` if you want
to compare.)
