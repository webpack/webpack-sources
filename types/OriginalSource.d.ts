export = OriginalSource;
import Source = require("./Source");
import type {
	GeneratedSourceInfo,
	HashLike,
	OnChunk,
	OnName,
	OnSource,
	Options,
} from "./helpers/getFromStreamChunks.js";
import type { ScopeBindings } from "./helpers/scopes.js";
import type {
	MapOptions,
	RawSourceMap,
	SourceAndMap,
	SourceValue,
} from "./helpers/sourceMap.js";
import type { ClearCacheOptions } from "./helpers/stringBufferUtils.js";
/** @import { GeneratedSourceInfo, HashLike, OnChunk, OnName, OnSource, Options } from "./helpers/getFromStreamChunks.js" */
/** @import { ScopeBindings } from "./helpers/scopes.js" */
/** @import { MapOptions, RawSourceMap, SourceAndMap, SourceValue } from "./helpers/sourceMap.js" */
/** @import { ClearCacheOptions } from "./helpers/stringBufferUtils.js" */
/** @extends {Source<Buffer>} */
declare class OriginalSource extends Source<Buffer> {
	/**
	 * @type {undefined | string}
	 */
	_value: undefined | string;
	/**
	 * @type {undefined | Buffer}
	 */
	_valueAsBuffer: undefined | Buffer;
	/**
	 * @type {string}
	 */
	_name: string;
	/**
	 * @type {undefined | ScopeBindings}
	 */
	_scopeBindings: undefined | ScopeBindings;
	_cachedSize: number | undefined;
	/**
	 * @param {string | Uint8Array} value value
	 * @param {string} name name
	 * @param {ScopeBindings=} scopeBindings what each name this source declares
	 * evaluates to in the generated code, for the map's `scopes` field
	 */
	constructor(
		value: string | Uint8Array,
		name: string,
		scopeBindings?: ScopeBindings | undefined,
	);
	getName(): string;
	/**
	 * @returns {SourceValue} source
	 */
	source(): SourceValue;
	/**
	 * @returns {Buffer} buffer
	 */
	buffer(): Buffer;
	/**
	 * @returns {number} size
	 */
	size(): number;
	/**
	 * @param {MapOptions=} options map options
	 * @returns {RawSourceMap | null} map
	 */
	map(options?: MapOptions | undefined): RawSourceMap | null;
	/**
	 * @param {MapOptions=} options map options
	 * @returns {SourceAndMap} source and map
	 */
	sourceAndMap(options?: MapOptions | undefined): SourceAndMap;
	/**
	 * @param {Options} options options
	 * @param {OnChunk} onChunk called for each chunk of code
	 * @param {OnSource} onSource called for each source
	 * @param {OnName} _onName called for each name
	 * @returns {GeneratedSourceInfo} generated source info
	 */
	streamChunks(
		options: Options,
		onChunk: OnChunk,
		onSource: OnSource,
		_onName: OnName,
	): GeneratedSourceInfo;
	/**
	 * Release cached data held by this source. clearCache is a memory
	 * hint: it never affects correctness or output, only how expensive
	 * the next read is. Subclasses override; the base is a no-op so
	 * every Source supports the call. Composite sources always recurse
	 * into wrapped sources. When the same child is reachable via several
	 * parents (e.g. modules shared across webpack chunks), pass a shared
	 * `visited` WeakSet so each subtree is walked at most once.
	 * Not safe to call concurrently with source/map/sourceAndMap/
	 * streamChunks/updateHash on the same instance.
	 * @param {ClearCacheOptions=} options selectors
	 * @param {WeakSet<Source>=} visited de-duplication set shared across calls
	 * @returns {void}
	 */
	clearCache(
		options?: ClearCacheOptions | undefined,
		visited?: WeakSet<Source> | undefined,
	): void;
	/**
	 * @param {HashLike} hash hash
	 * @returns {void}
	 */
	updateHash(hash: HashLike): void;
}
