# Recap stages

**Why:** students recall each block's main points from memory, and learn why an answer is wrong.
No puzzles: every question has one right answer. Trick questions are fine.

**Where:** a new last stage in the OLC block (after stage 5) and in the De Bruijn block (after the whole passage).
Later stages move up in number, so check any stage number written in the text or code.

**How it works**
- One question at a time, multiple choice or true/false. Multiple-choice answers are shuffled.
- After an answer: ✔ or ✘, why, and the right answer if they missed it. Then Continue.
- Missed questions come back once at the end.
- Then the block's "Key points" box, moved here from the stage before so it doesn't give the answers away.
- "Start again" repeats the recap. No score, no timer.
- All wording goes in the TEXT block. One shared function builds both recaps.

**Approaches:** multiple choice only (each mistake gets its own explanation), true/false only (quick, easy to guess),
or both. Vlad chose both, with one or two questions for each important point.

The final wording is in the TEXT block. Two true-or-false questions were turned round so the answer is not always "false".

## OLC questions (✔ = right answer)

1. **What tells us that two reads go next to each other?**
   - ✔ The end of one matches the start of the other. *That's an overlap.*
   - They came out of the sequencer one after the other. *Reads come out shuffled, so their order tells us nothing.*
   - They're the same length. *Reads from anywhere in the genome can be the same length.*
2. **True or false: one copy of the genome is enough to put the reads back together.**
   - ✔ False. *With one copy, every letter is read once, so no reads overlap.*
3. **What happens in the consensus step?**
   - ✔ Each column is read, and the letter most reads agree on is kept.
   - Reads that share sequence are found. *That's the overlap step.*
   - Reads are put in their positions. *That's the layout step.*
4. **Only one read covers a letter, and that read has an error. What happens?**
   - ✔ The error ends up in the assembly. *With only one read, there's nothing to compare it to.*
   - The other reads outvote it. *No other reads cover that letter.*
   - The assembly breaks there. *That only happens when no read covers the letter.*
5. **True or false: at 10× coverage, there can't be any gaps.**
   - ✔ False. *10× is an average. Reads land at random, so some spots can still be missed.*
6. **No read covers a stretch in the middle of the genome. What do we get?**
   - ✔ Two contigs. *Each side is assembled, but nothing joins them.*
   - One sequence, with the missing letters guessed. *The reads say nothing about those letters.*
   - Nothing: the assembly fails. *The reads on each side still fit together.*
7. **Why is OLC slow with lots of reads?**
   - ✔ Reads are compared in pairs, and the number of pairs grows very fast.
   - More reads mean more errors to fix. *More reads make it easier to outvote errors.*
   - The genome gets longer. *The genome stays the same, however many reads we have.*

## De Bruijn questions

1. **A read is 5 letters long and k is 6. How many k-mers does it give?**
   - ✔ None. *A k-mer can't be longer than the read.*
   - One. *One k-mer needs 6 letters, and the read has 5.*
   - Five. *A k-mer is 6 letters long, not one.*
2. **When are two k-mers joined by an arrow?**
   - ✔ When the last k − 1 letters of one are the first k − 1 letters of the other.
   - When they share any letter. *They have to share k − 1 letters, at the end of one and the start of the other.*
   - Only when a read has them side by side. *Every overlap is joined, even one no read has.*
3. **True or false: a De Bruijn assembler compares every read with every other read.**
   - ✔ False. *It cuts reads into k-mers and joins those, which is why it copes with so many reads.*
4. **True or false: the first k-mer the assembler picks is the start of the genome.**
   - ✔ False. *The graph has no start marked on it. It can begin anywhere and grow both ways.*
5. **What does a fork in the graph mean?**
   - ✔ More than one k-mer could come next.
   - The reads ran out. *Then the path would just end.*
   - The genome splits in two. *The genome is one sequence. The graph just can't tell which way it goes.*
6. **A repeat is longer than k. What does the assembler give you?**
   - ✔ Separate contigs. *It stops where it can't tell which way to go.*
   - The whole sequence. *Every copy of the repeat shares the same k-mers, so the order is lost.*
   - The repeat, over and over. *The graph does loop there, but the assembler stops instead of guessing.*
7. **True or false: the longest possible k is always best.**
   - ✔ False. *Long k-mers separate repeats, but each read gives fewer of them, so the graph can break.*
8. **Coverage is high, but one k-mer was seen only once. What is it, most likely?**
   - ✔ A sequencing error. *Errors are random, so the same one rarely turns up twice.*
   - A repeat. *Repeats are seen more often, not less.*
   - A rare gene. *A gene found once in the genome is still read many times.*
