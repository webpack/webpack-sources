---
"webpack-sources": patch
---

Keep `$` in the prefix of `PrefixSource` as is. Prefixes such as `$&` or `$$` were changed on every line but the first.
