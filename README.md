# webpack-sources

Contains multiple classes which represent a `Source`. A `Source` can be asked for source code, size, source map and hash.

## `Source`

Base class for all sources.

### Public methods

All methods should be considered as expensive as they may need to do computations.

#### `source`

<!-- eslint-skip -->

```typescript
Source.prototype.source() -> String | Buffer
```

Returns the represented source code as string or Buffer (for binary Sources).

#### `buffer`

<!-- eslint-skip -->

```typescript
Source.prototype.buffer() -> Buffer
```

Returns the represented source code as Buffer. Strings are converted to utf-8.
Where `Buffer` does not exist (e.g. in browsers) it returns a `Uint8Array`.
Prefer [`bytes`](#bytes) in new code.

#### `buffers`

<!-- eslint-skip -->

```typescript
Source.prototype.buffers() -> Buffer[]
```

Returns the represented source code as an array of Buffers. This avoids the
intermediate `Buffer.concat` allocation performed by `buffer()` when the source
is composed of multiple children (for example `ConcatSource`). Consumers that
can accept an array of buffers (e.g. writing via `fs.createWriteStream` or
`writev`) should prefer this method for better performance.

The default implementation returns `[this.buffer()]`.

#### `bytes`

<!-- eslint-skip -->

```typescript
Source.prototype.bytes() -> Uint8Array
```

Returns the represented source code as utf-8 bytes. Unlike `buffer()`, the
contract is a `Uint8Array`, so it does not rely on Node.js `Buffer` and works
the same in browsers. In Node.js it returns the same object as `buffer()` (a
`Buffer` is a `Uint8Array`), so it costs nothing extra.

The default implementation returns `this.buffer()`. The built-in sources
use the very same function for `bytes` and `buffer` (no extra call), so a
subclass of a built-in source that overrides `buffer()` must override `bytes()`
too (and `bytesList()` along with `buffers()`).

#### `bytesList`

<!-- eslint-skip -->

```typescript
Source.prototype.bytesList() -> Uint8Array[]
```

Like `bytes()`, but as an array of chunks, avoiding the join of composite
sources, like `buffers()` does for `buffer()`.

The default implementation returns `this.buffers()`.

#### `size`

<!-- eslint-skip -->

```typescript
Source.prototype.size() -> Number
```

Returns the size in bytes of the represented source code.

#### `map`

<!-- eslint-skip -->

```typescript
Source.prototype.map(options?: Object) -> Object | null
```

Returns the SourceMap of the represented source code as JSON. May return `null` if no SourceMap is available.

The `options` object can contain the following keys:

- `columns: Boolean` (default `true`): If set to false the implementation may omit mappings for columns.
- `scopes: Boolean` (default `false`): If set to true the map carries the `scopes` field of the [Scopes proposal](https://github.com/tc39/ecma426/blob/main/proposals/scopes.md), naming for each source the bindings it declares and the expression each one reads in the generated code. Sources declare those bindings themselves — see `OriginalSource` — and a map whose sources declare none omits the field.

#### `sourceAndMap`

<!-- eslint-skip -->

```typescript
Source.prototype.sourceAndMap(options?: Object) -> {
	source: String | Buffer,
	map: Object | null
}
```

Returns both, source code (like `Source.prototype.source()` and SourceMap (like `Source.prototype.map()`). This method could have better performance than calling `source()` and `map()` separately.

See `map()` for `options`.

#### `updateHash`

<!-- eslint-skip -->

```typescript
Source.prototype.updateHash(hash: Hash) -> void
```

Updates the provided `Hash` object with the content of the represented source code. (`Hash` is an object with an `update` method, which is called with string values)

## `RawSource`

Represents source code without SourceMap.

<!-- eslint-skip -->

```typescript
new RawSource(
	sourceCode: String | Buffer | Uint8Array,
	convertToString?: Boolean
)
```

If `sourceCode` is a `Buffer` or `Uint8Array`, set `convertToString` to `true` to make `source()` return a UTF-8 decoded string. The default is `false`.

## `OriginalSource`

Represents source code, which is a copy of the original file.

<!-- eslint-skip -->

```typescript
new OriginalSource(
	sourceCode: String | Buffer | Uint8Array,
	name: String,
	scopeBindings?: Map<String, String>
)
```

- `sourceCode`: The source code.
- `name`: The filename of the original source code.
- `scopeBindings`: What each name this source declares reads in the generated code, keyed by the name the source uses. Only consulted when a map is asked for with `scopes: true`, and carried through wrapping sources such as `ReplaceSource` and `ConcatSource`.

OriginalSource tries to create column mappings if requested, by splitting the source code at typical statement borders (`;`, `{`, `}`).

## `SourceMapSource`

Represents source code with SourceMap, optionally having an additional SourceMap for the original source.

<!-- eslint-skip -->

```typescript
new SourceMapSource(
	sourceCode: String | Buffer | Uint8Array,
	name: String,
	sourceMap: Object | String | Buffer | Uint8Array,
	originalSource?: String | Buffer | Uint8Array,
	innerSourceMap?: Object | String | Buffer | Uint8Array,
	removeOriginalSource?: boolean
)
```

- `sourceCode`: The source code.
- `name`: The filename of the original source code.
- `sourceMap`: The SourceMap for the source code.
- `originalSource`: The source code of the original file. Can be omitted if the `sourceMap` already contains the original source code.
- `innerSourceMap`: The SourceMap for the `originalSource`/`name`.
- `removeOriginalSource`: Removes the source code for `name` from the final map, keeping only the deeper mappings for that file.

The `SourceMapSource` supports "identity" mappings for the `innerSourceMap`.
When original source matches generated source for a mapping it's assumed to be mapped char by char allowing to keep finer mappings from `sourceMap`.

## `CachedSource`

Decorates a `Source` and caches returned results of `map`, `source`, `buffer`, `size` and `sourceAndMap` in memory. `updateHash` is not cached.
It tries to reused cached results from other methods to avoid calculations, i. e. when `source` is already cached, calling `size` will get the size from the cached source, calling `sourceAndMap` will only call `map` on the wrapped Source.

<!-- eslint-skip -->

```typescript
new CachedSource(source: Source)
new CachedSource(source: Source | () => Source, cachedData?: CachedData)
```

Instead of passing a `Source` object directly one can pass an function that returns a `Source` object. The function is only called when needed and once.

### Public methods

#### `getCachedData()`

Returns the cached data for passing to the constructor. All cached entries are converted to Buffers and strings are avoided.

#### `original()`

Returns the original `Source` object.

#### `originalLazy()`

Returns the original `Source` object or a function returning these.

## `PrefixSource`

Prefix every line of the decorated `Source` with a provided string.

<!-- eslint-skip -->

```typescript
new PrefixSource(
	prefix: String,
	source: Source | String | Buffer | Uint8Array
)
```

## `ConcatSource`

Concatenate multiple `Source`s or strings to a single source.

<!-- eslint-skip -->

```typescript
new ConcatSource(
	...items?: Source | String
)
```

### Public methods

#### `add`

<!-- eslint-skip -->

```typescript
ConcatSource.prototype.add(item: Source | String)
```

Adds an item to the source.

## `ReplaceSource`

Decorates a `Source` with replacements and insertions of source code.

The `ReplaceSource` supports "identity" mappings for child source.
When original source matches generated source for a mapping it's assumed to be mapped char by char allowing to split mappings at replacements/insertions.

### Public methods

#### `replace`

<!-- eslint-skip -->

```typescript
ReplaceSource.prototype.replace(
	start: Number,
	end: Number,
	replacement: String
)
```

Replaces chars from `start` (0-indexed, inclusive) to `end` (0-indexed, inclusive) with `replacement`.

Locations represents locations in the original source and are not influenced by other replacements or insertions.

#### `insert`

<!-- eslint-skip -->

```typescript
ReplaceSource.prototype.insert(
	pos: Number,
	insertion: String
)
```

Inserts the `insertion` before char `pos` (0-indexed).

Location represents location in the original source and is not influenced by other replacements or insertions.

#### `original`

Get decorated `Source`.

## `CompatSource`

Converts a Source-like object into a real Source object.

### Public methods

#### static `from`

<!-- eslint-skip -->

```typescript
CompatSource.from(sourceLike: any | Source)
```

If `sourceLike` is a real Source it returns it unmodified. Otherwise it returns it wrapped in a CompatSource.

## `util.sourceMap`

Helpers for reading a source map.

### `originalPositionFor`

<!-- eslint-skip -->

```typescript
util.sourceMap.originalPositionFor(
	sourceMap: RawSourceMap | string | Buffer | Uint8Array,
	line: number,
	column: number,
): { source: string, line: number, column: number, name: string | null } | null
```

Returns where a generated position came from: the closest mapping at or before `column` on `line`, or `null` when nothing maps there. Lines count from one and columns from zero, on both sides. `source` is joined with the map's `sourceRoot`. It decodes the whole map, so it suits a one-off lookup such as an error location.

## Bytes and `Buffer`

Any `Uint8Array` (a `Buffer` is one) is accepted wherever bytes are accepted,
and nothing requires `Buffer`, so the package runs in browsers without
polyfills. Where `Buffer` exists, it is used for encoding, byte length and
concatenation, as it is faster there. Otherwise strings are encoded with
`TextEncoder` and decoded with `TextDecoder`.
