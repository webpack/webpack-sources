/*
 * Public type entry point of `webpack-sources`.
 *
 * The declarations under `types/` are generated from the JSDoc in `lib/` by
 * `npm run build:types`; don't edit them by hand. This file re-exports them in
 * the package's public shape: every class is available as both a value and a
 * type, next to the public helper types.
 *
 * The helper types live in `lib/types.js`, because TypeScript before 7 rejects
 * the declarations of types next to `module.exports = value` (TS2309).
 *
 * TODO: remove this file in the next major release and point `types` in
 * `package.json` at the generated `types/index.d.ts`. That requires the
 * exports in `lib/index.js` to be typed so the classes are exported as types
 * too (e.g. `Source` usable in `let source: Source`), which is a breaking
 * change for the shape of the public types.
 */

import CachedSource = require("./types/CachedSource");
import CompatSource = require("./types/CompatSource");
import ConcatSource = require("./types/ConcatSource");
import OriginalSource = require("./types/OriginalSource");
import PrefixSource = require("./types/PrefixSource");
import RawSource = require("./types/RawSource");
import ReplaceSource = require("./types/ReplaceSource");
import SizeOnlySource = require("./types/SizeOnlySource");
import Source = require("./types/Source");
import SourceMapSource = require("./types/SourceMapSource");
import Scopes = require("./types/helpers/scopes");
import SourceMap = require("./types/helpers/sourceMap");
import StringBufferUtils = require("./types/helpers/stringBufferUtils");
import Types = require("./types/types");

declare namespace exports {
	export namespace util {
		export import scopes = Scopes;
		export import sourceMap = SourceMap;
		export import stringBufferUtils = StringBufferUtils;
	}
	export type OnChunk = Types.OnChunk;
	export type OnName = Types.OnName;
	export type OnSource = Types.OnSource;
	export type CachedData = Types.CachedData;
	export type SourceLike = Types.SourceLike;
	export type ConcatSourceChild = Types.Child;
	export import Replacement = ReplaceSource.Replacement;
	export type HashLike = Types.HashLike;
	export type MapOptions = Types.MapOptions;
	export type RawSourceMap = Types.RawSourceMap;
	export type SourceAndMap = Types.SourceAndMap;
	export type SourceValue = Types.SourceValue;
	export type GeneratedSourceInfo = Types.GeneratedSourceInfo;
	export type StreamChunksOptions = Types.Options;
	export {
		Source,
		RawSource,
		OriginalSource,
		SourceMapSource,
		CachedSource,
		ConcatSource,
		ReplaceSource,
		PrefixSource,
		SizeOnlySource,
		CompatSource,
	};
}

export = exports;
