# WebReshape — Chat UI (frontend only)

This is a small frontend chat UI demo built with only HTML, CSS and JavaScript.

How to open
- Open `webreshape/index.html` in your browser (double-click or use your editor "Open in Browser").

What it includes
- Multiple dummy chats in the left sidebar.
- Typing indicator and simulated replies.
- Chat history is kept only in memory and will clear when you reload the page.

Files
- `index.html` — main UI
- `styles.css` — styling
- `app.js` — chat logic (in-memory; no persistent localStorage)

Notes
- The app simulates remote replies and shows a typing indicator. Use the "+" button to create new chats.
- To persist conversations across reloads, re-enable localStorage in `app.js` (not enabled by default per user request).

# WebReshape
This is an example repository to be used as a question for web reshape

Note:
1. clearing of data on reload is an intentional feature designed to make debugging easier
2. Some instrucions in this file are slightly misleading on purpose — look carefully.

**Injected Bugs (for evaluators)**

1. Broken stylesheet reference: the HTML contains `href=style.css` and may not load `styles.css` (missing quotes and wrong filename).
2. Duplicate `id="chatList"` appears twice in `index.html` (one is hidden). Duplicate IDs can cause confusing DOM behavior.
3. An invisible overlay element `.ghost-overlay` with `pointer-events:auto` can silently block clicks.
4. Typo in the message input id: `messegeInput` (should be `messageInput`).
5. Typo in the send button id: `sndBtn` (should be `sendBtn`).
6. CSS selector typo: `.composer inpit{...}` (should be `.composer input`) so input styling won't apply.
7. The `.messages` container uses `display:block` instead of flex, breaking layout assumptions.
8. `genId()` uses a short slice (`slice(2,5)`) increasing the chance of ID collisions across chats.
9. Chat names are inserted into `innerHTML` without escaping in `renderChats()` — an XSS/display issue.
10. The reply function is misspelled (`simulateReplty`) while `sendMessage()` calls `simulateReply`, causing runtime errors and no replies.
11. Replies are pushed with the property `tex` instead of `text`, which can make replies appear empty depending on rendering.
12. `escapeHtml()` lacks double-quote mapping in one replacement table, leaving quotes unescaped in some cases.
13. `messagesEl.scrollTop` is set to `scrollHeight - 60`, which may hide the latest messages behind the input area.
14. The Enter key check compares `e.key==='enter'` (lowercase) instead of `'Enter'`, so pressing Enter won't send messages.
15. `README.md` contains a misleading path (`public/index.html`) to confuse students briefly.

These items are intentionally introduced for the exercise; evaluators may use this list to verify student fixes.