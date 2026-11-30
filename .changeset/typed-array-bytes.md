---
"webpack-sources": minor
---

Add `Source#bytes()` and `Source#bytesList()`, which return `Uint8Array` (a future replacement for `buffer()` / `buffers()`, which keep returning `Buffer`). Accept `Uint8Array` everywhere a `Buffer` was accepted, and run without `Buffer` (e.g. in browsers, no polyfills needed). In Node.js `Buffer` stays the internal fast path, so CPU and memory use are unchanged, and `bytes()` returns the same object as `buffer()` at no extra cost.
