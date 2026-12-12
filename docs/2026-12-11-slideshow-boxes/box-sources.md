# Where each pointy box's words come from

Each box is a light rewording of a sentence from one of these sources. Since the label change, those sentences sit
in the slide texts (`<span data-say="x">`) and the boxes are short labels (`label-x` keys) that link to them; only
the prediction questions are still full boxes (`box-*` keys). The table keeps the old box names. Since the pedagogical review
(2026-12-12) many of those sentences have no label any more; the sentences stay in the texts, and the table still says
where they come from. The captions over the legend (`now-*` keys) are new `[stand-in]` text with no source yet.

Sources:

- **FAQ**: GTN, *Illumina MiSeq sequencing* (CC BY 4.0)
- **QC**: GTN, *Quality Control* tutorial (CC BY 4.0)
- **ASM**: GTN, *An Introduction to Genome Assembly* slides (CC BY 4.0)
- **NHGRI**: NHGRI Talking Glossary entries *Base Pair*, *Double Helix*, *Primer* and *Shotgun Sequencing*
  (US government)
- **ILMN**: Illumina, *An Introduction to Next-Generation Sequencing Technology*, including its glossary
- **IDX**: Illumina, *Indexed Sequencing Overview Guide* (15057455 v08)
- **FQ**: Illumina BaseSpace help, *FASTQ Files*
- **QS**: Illumina technical note, *Quality Scores for Next-Generation Sequencing*

Illumina's documents are copyrighted, so their wording is reworded rather than copied. GTN and NHGRI wording stays
close to the original.

The OpenStax Biology text was not used. It is CC BY-NC-SA, and its pages forbid use in generative AI.

| Box | Source | Original wording (short) |
|---|---|---|
| overview-1 | NHGRI Base Pair | "two complementary DNA nucleotide bases that pair together to form a 'rung of the DNA ladder'" |
| overview-2 | NHGRI Double Helix | "two linked strands that wind around each other … backbone made of alternating sugar (deoxyribose) and phosphate groups" |
| whole | NHGRI Base Pair | "held together by hydrogen bonds between pairs of bases" |
| cut-1 | FAQ, ILMN | "cut into small DNA fragments (differs per kit/device)"; "random fragmentation of the DNA" |
| cut-2 | NHGRI Shotgun Sequencing | "randomly breaking up the genome into small DNA fragments that are sequenced individually … looks for overlaps" |
| focus | ILMN glossary, *insert* | "ligated or 'inserted' in between two oligo adapters … typically 200–500 bp" |
| library | ILMN glossary, *adapters* | "oligos bound to the 5′ and 3′ end of each DNA fragment in a sequencing library" |
| sites | NHGRI Primer, IDX | "a short single-stranded DNA fragment"; "sequencing primer is annealed to the template strand" |
| index | ILMN, ILMN glossary | "unique index sequences are added … identified and sorted … demultiplexing"; "typically between 8–12 bp" |
| tip | ILMN glossary, FAQ | "complementary to the lawn of oligos"; "oligos (small single strand DNA strands)" |
| denature-1 | ILMN glossary, *bridge amplification* | "a single-stranded sequencing library … is loaded into the flow cell" |
| denature-2 | none | game-specific: the other strand |
| attach | ILMN glossary, *bridge amplification* | "molecules in the library bind to complementary oligos as they 'flow' across the oligo lawn" |
| extend-*, copy-* | none | game-specific steps and the prediction question |
| bend | ILMN glossary, *bridge amplification* | "the opposite end … bends over and 'bridges' to another complementary oligo" |
| split-1, split-2 | none | game-specific: forward and reverse strands |
| cluster | ILMN glossary, *bridge amplification* and *clusters* | "repeated denaturation and extension cycles (similar to PCR) … clonal clusters"; "~1000 copies" |
| pick-1 | FAQ | "The reverse string is washed away, making the clusters single stranded." |
| r1-look | FAQ | "Fluorescent bases are added one by one … basecalled (translation from light to a nucleotide)" |
| r1-phasing | QC | "The signal starts to blur … the cluster looses synchronicity … random failures of nucleotides to incorporate" |
| r1-quality | QC, FAQ | "fluorescent signal intensity decays with each cycle"; "For every base a quality score is determined" |
| turn-look-1 | IDX | "The Read 1 product is removed" |
| turn-look-2, turn-2 | IDX | "the original template strand is used to regenerate the complementary strand … removed to allow hybridization of the Read 2 sequencing primer" (Read 2 resynthesis) |
| r2-1 | FAQ | "repeated for the reverse strand on the same place on the flow cell" |
| reads-1, reads-2 | QC, FAQ | "first read in forward orientation and the second read in reverse-complement orientation"; "linked together and should always be processed together" |
| files-seq-1, files-seq-2 | QC | "One file with the sequences corresponding to forward orientation of all the fragments" |
| files-header-1 | QC | "Always begins with @ followed by the information about the read" |
| files-header-2 | FQ | "Read number. 1 can be single read or Read 2 of paired-end" |
| files-plus | QC | "Always begins with a + and contains sometimes the same info in line 1" |
| files-quality | QC, QS | "quality scores associated with each base"; Q score "indicates the probability that a given base is called incorrectly" |
| reverse-*, complement-*, assembled-* | none | game-specific steps and questions |
| seq-1 | ASM | "Millions of pieces, much, much shorter than the genome" |
| seq-3 | ILMN glossary, *read* | "the data string of A, T, C, and G bases" |
| seq-5, seq-7 | ASM | "Instinctively like a jigsaw puzzle … find reads which 'fit together' (overlap)" |
| seq-6 | NHGRI Shotgun Sequencing | "randomly breaking up the genome" |
