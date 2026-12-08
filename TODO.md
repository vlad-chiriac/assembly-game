# To do

**Dyslexia support**
- [x] Main text at 16 px and no labels in capitals, for everyone
- [x] "Easier reading" toggle: larger text, wider spacing, cream background
- [x] "Read aloud" button on each stage's text and tutorial cards
- [ ] Have a dyslexic student try the game, and note where they slow down: the text or comparing reads
- [ ] Only if comparing reads is the problem: a coloured shape for each base in the DNA stages, with its letter inside

**Restructure (Illumina film first, then Shakespeare, then real DNA)**
- [ ] The Shakespeare sequencing slideshow may repeat what the Illumina film now shows before it: rework it once the new order has been test-run
- [ ] Reconsider the stage 1 Illumina slideshow: how long it is (20 slides, ~8 min), how accurate it is (the text review flags simplified chemistry: primers, bridge amplification, what Read 1 and Read 2 copy) and how in-depth it needs to be for this session
- [ ] Cut stages down to fit ~30 min for the Shakespeare part, after a test run

**Later topics**
- [ ] Forward and reverse reads (paired-end reads, spanning repeats in stage 8)
- [ ] Phred scores (per-letter quality, FASTQ / FastQC)
- [ ] Trimming bad read ends and adapters (fastp)
- [ ] FASTA files
- [ ] N50 (stage 12 is still empty)
- [ ] Real DNA sequences in the later stages
- [ ] Long reads (Nanopore, PacBio): they span repeats, and OLC-style assemblers are used for them today
- [ ] DNA has two strands: a read can come from either, so overlaps are checked against the reverse complement too
- [ ] Scaffolds: contigs put in order, with gaps of unknown sequence between them
- [ ] Checking an assembly is right, not just long (BUSCO)
- [ ] Two copies of each chromosome: differences between them make bubbles in the graph
- [ ] Show that a longer k isn't always best: too long, and the assembly breaks into lots of small contigs
