---
"webpack-sources": patch
---

Fix the source map of `PrefixSource` when the wrapped source is empty: code after it on the same line was mapped too far left.
