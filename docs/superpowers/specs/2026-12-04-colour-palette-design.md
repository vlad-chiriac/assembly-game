# One colour palette for the whole game

**Why:** the slideshow's reads vanished on the purple card, similar yellows and oranges meant different things, and the
colour-blind buttons left the purple, the reads and the cards unchanged.

**Approaches:** A, purple buttons; B, charcoal buttons, so colour always carries meaning (picked). The user then asked for
a toggle between the two, so both are in, with charcoal the default.

**Design**
- Four meanings, one colour each: match, look here, repeat, error. Text contrast at least 4.5:1.
- Every colour is a variable at the top of the file, and each colour-blind palette redefines all that need it.
- Cards are nearly white with an outline; reads sit on white, in stronger tints.
- With "Red-green safe", purple looks like the blue for matches, so the toggle is hidden and the buttons are charcoal.
- Texts no longer name a colour the palettes can change.
