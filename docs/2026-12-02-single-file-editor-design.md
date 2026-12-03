# One file that is both master and student copy (short design)

**Why:** the page will be hosted on GitHub Pages as a single HTML file. The master is mostly for rewording the text so
it sounds less machine-written. One file should do both jobs: open it, reword in the hidden editor, save, upload.

**Goals**
- All text back inside `assembly-game.html` (the TEXT block at the start of `<body>`, as before); `assembly-text.js`
  is removed.
- The editor stays as it is (hidden behind Ctrl+Shift+backquote, live preview, find-on-page, placeholder legend,
  edits kept in the browser), but "Save" downloads the whole page, `assembly-game.html`, with the edits written into
  its TEXT block. That file is what goes on GitHub Pages, and the next master.
- Saving works from a file opened from disk (no fetching the page's own source).
- The sidebar's top (title, buttons, search) is a sticky header, always in view.
- While the sidebar is open, every puzzle board gets a Solve button next to Hint and Reset, and the whole-passage
  timer gets a "+90 s" button (jumps the clock on, to reach the comparisons note). Hidden when the sidebar is closed.
  My call: "all games" means the OLC puzzle boards (the only ones with Hint and Reset); the k-mer and graph stages
  already have the Fastforward box.

**Non-goals:** a designer layout, typing straight onto the page, editing settings, stage order or colours, a separate
student export without the editor.

**Anti-goals:** a saved file that differs from the master in anything but the text; a saved file that loses or breaks
a `{placeholder}`, a backtick or a script.

**Approaches considered**
- A (picked): one file, editor hidden inside it, Save writes the whole page.
- B: master plus a stripped student export: two files to keep apart, easy to edit the wrong one.
- C: full designer layout: several times the work, no better wording.

**How (my calls)**
- When the main script starts, before it changes anything, it keeps a copy of the page as written so far (head and
  body up to and including the main script). Save puts the current text into that copy's TEXT block, adds the rest
  of the page as written (the D3 comment and script), and downloads it. The editor panel, pencil and tooltips added
  later are never part of it.
- Saved text is escaped only where needed for HTML (it is no longer inside a JS string, so backticks are fine).
- The "missing assembly-text.js" warning goes.

**Check:** save with no edits gives a file that works and has the same text; open the saved file, save again: the
second file is identical to the first; an edit (with a placeholder, a backtick and "<b>") survives a save and a reload
of the new file; console clean; the game plays as before.
