# Progress bar blocks: steady hover (short design, approved 2026-12-02)

**Why:** the blocks jumped and flickered: a clicked block stayed open (keyboard focus), two open blocks wrapped the
row, and the gaps between blocks closed the open one, so the row snapped back under the pointer.

**Approaches:** two rows (blocks fixed on top, stages below) was offered; the user chose to keep one row, opening on
hover only.

**Behaviour**
- Blocks open on hover only; clicking never keeps one open. The current block keeps its purple outline.
- One block open at a time: opening another closes the last in the same moment (same speed, real widths, so the row
  doesn't wrap or wobble).
- The gaps and the empty end of the bar count as the bar: the open block stays open until the pointer leaves the bar
  (closes after 0.25 s, so a slip doesn't close it).
- A block opens once the pointer has rested on it for 0.1 s; while the row is moving, and for pointer events that
  come from the row moving rather than the mouse, nothing switches.
- Keyboard: tabbing onto a block opens it; tabbing out of the bar closes it.
- Closed pills lose the blank space on their right.

**Check:** scripted pointer paths (left to right and back, every gap, jump to the last block, leave and re-enter, with
the editor open): never two blocks open, no block opens and closes more than once per move.
