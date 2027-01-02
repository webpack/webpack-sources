/*
 * Public type entry point of `webpack-sources`.
 *
 * The declarations under `types/` are generated from the JSDoc in `lib/` by
 * `npm run build:types`; don't edit them by hand. This file re-exports them in
 * the package's public shape: every class is available as both a value and a
 * type, next to the public helper types.
 *
 * The helper types live in helpers with named exports: TypeScript before 7 rejects
 * the declarations of types next to `module.exports = value` (TS2309).
 *
 * TODO: remove this file in the next major release and point `types` in
 * `package.json` at the generated `types/index.d.ts`. That requires the
 * exports in `lib/index.js` to be typed so the classes are exported as types
 * too (e.g. `Source` usable in `let source: Source`), which is a breaking
 * change for the shape of the public types.
 */

import CachedSourceClass = require("./types/CachedSource");
import CompatSourceClass = require("./types/CompatSource");
import ConcatSourceClass = require("./types/ConcatSource");
import OriginalSource = require("./types/OriginalSource");
import PrefixSource = require("./types/PrefixSource");
import RawSource = require("./types/RawSource");
import ReplaceSource = require("./types/ReplaceSource");
import SizeOnlySource = require("./types/SizeOnlySource");
import SourceClass = require("./types/Source");
import SourceMapSource = require("./types/SourceMapSource");
import GetFromStreamChunks = require("./types/helpers/getFromStreamChunks");
import Scopes = require("./types/helpers/scopes");
import SourceMap = require("./types/helpers/sourceMap");
import StringBufferUtils = require("./types/helpers/stringBufferUtils");

declare namespace exports {
	export namespace util {
		export import scopes = Scopes;
		export import sourceMap = SourceMap;
		export import stringBufferUtils = StringBufferUtils;
	}
	export type OnChunk = GetFromStreamChunks.OnChunk;
	export type OnName = GetFromStreamChunks.OnName;
	export type OnSource = GetFromStreamChunks.OnSource;
	export type CachedData = StringBufferUtils.CachedData;
	export type SourceLike = GetFromStreamChunks.SourceLike;
	export type ConcatSourceChild = GetFromStreamChunks.Child;
	export import Replacement = ReplaceSource.Replacement;
	export type HashLike = GetFromStreamChunks.HashLike;
	export type MapOptions = SourceMap.MapOptions;
	export type RawSourceMap = SourceMap.RawSourceMap;
	export type SourceAndMap = SourceMap.SourceAndMap;
	export type SourceValue = SourceMap.SourceValue;
	export type GeneratedSourceInfo = GetFromStreamChunks.GeneratedSourceInfo;
	export type StreamChunksOptions = GetFromStreamChunks.Options;
	// These classes are also namespaces of their helper types. `Source` has no type
	// parameter here, so a subclass stays assignable to `typeof Source`.
	export class Source extends SourceClass {}
	export namespace Source {
		export type MapOptions = SourceMap.MapOptions;
		export type RawSourceMap = SourceMap.RawSourceMap;
		export type SourceValue = SourceMap.SourceValue;
		export type SourceAndMap = SourceMap.SourceAndMap;
		export type HashLike = GetFromStreamChunks.HashLike;
		export type ClearCacheOptions = StringBufferUtils.ClearCacheOptions;
	}
	export class CachedSource extends CachedSourceClass {}
	export namespace CachedSource {
		export type BufferedMap = SourceMap.BufferedMap;
		export type ScopesReplay = Scopes.ScopesReplay;
		export type BufferEntry = SourceMap.BufferEntry;
		export type BufferedMaps = SourceMap.BufferedMaps;
		export type CachedData = StringBufferUtils.CachedData;
	}
	export class CompatSource extends CompatSourceClass {}
	export namespace CompatSource {
		export type SourceLike = GetFromStreamChunks.SourceLike;
	}
	export class ConcatSource extends ConcatSourceClass {}
	export namespace ConcatSource {
		export type Child = GetFromStreamChunks.Child;
	}
	export {
		RawSource,
		OriginalSource,
		SourceMapSource,
		ReplaceSource,
		PrefixSource,
		SizeOnlySource,
	};
}

export = exports;
