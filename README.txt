Samurai Notebook
================
Requirements: Node.js 18+ (https://nodejs.org)

Run:
  npm install
  npm start

Build a Windows installer (run on Windows):
  npm run dist
  -> dist/Samurai-Notebook-Setup-3.2.0.exe  (this single file is the installer; share/run it to install)
  (the dist/win-unpacked folder is only an intermediate build folder - ignore it)

Your notes are stored locally (Electron userData folder, samurai-notes.json).
Language, theme and animations can be changed in Settings.
Full-screen scroll: the Full screen button (or Ctrl+Shift+F). Esc to exit.
Images: double-click an image to cycle its size; click below it to keep writing.

What's new in 3.2
-----------------
- Deleting a scroll (Delete / Delete forever) now burns it: fire front, embers, smoke and ash powder.
  Turn "Animations" off in Settings to skip the effect. A "Restore" button appears after a normal delete.
- Writing toolbar: active buttons light up, paragraph styles (title/heading/quote/code), strikethrough,
  justify, RTL/LTR toggle, indent, link, divider, clear formatting, more fonts/sizes, custom colors with "no color".
- Floating bar on selected text; table bar (add/remove row & column) with a size picker for new tables.
- Page options (button at the end of the toolbar): plain / lined / grid paper, line spacing, text size.
- Shortcuts: "- " list, "1. " numbered list, "[] " checklist, "# ## ###" headings, "> " quote, "---" divider,
  Ctrl+K link, Ctrl+Alt+1/2/3 headings, Tab / Shift+Tab for lists and table cells.
