# Picture-in-Picture WMP-style Demo

This repository is a small demo showing a custom HTML/CSS/JS player using the Document Picture-in-Picture API. The visual styling intentionally mimics the look-and-feel of the old Windows Media Player.

Files:
- [index.html](index.html) — demo page and player markup
- [main.css](main.css) — styles used in the demo (includes PiP-specific styling)
- [main.js](main.js) — code that moves the player into a Picture-in-Picture window and adds custom controls

Notes:
- This demo targets Chrome. The `documentPictureInPicture.requestWindow()` API used here currently works in Chrome (and may require an experimental flag or newer versions). It will not work in browsers that do not implement the Document Picture-in-Picture API.
- The HTML and CSS are arbitrary and crafted to resemble the old Windows Media Player aesthetic; they are not exact replicas.

Quick usage:
1. Open repo in VsCode.
2. Open `index.html` in the browser with live server.
3. Click "Open Picture-in-Picture window" to see the player moved into a PiP window with custom controls.

![Picture of the PIP window](./Demo.png)

License: demo code — use freely for learning and prototyping.
