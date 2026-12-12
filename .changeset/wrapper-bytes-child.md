---
"webpack-sources": patch
---

Fix `ReplaceSource` and `PrefixSource` when the wrapped source's `source()` returns bytes (for example a `RawSource` built from a `Buffer` or `Uint8Array`). `ReplaceSource` applied replacements as byte offsets instead of character offsets and corrupted non-ASCII text, and `PrefixSource` threw a `TypeError`.
