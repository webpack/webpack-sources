export = CachedSource;
import Source = require("./Source");
import type {
	ClearCacheOptions,
	HashLike,
	MapOptions,
	RawSourceMap,
	SourceAndMap,
	SourceValue,
} from "./Source.js";
import type { GeneratedSourceInfo } from "./helpers/getGeneratedSourceInfo.js";
import type {
	OnChunk,
	OnName,
	OnSource,
	Options,
	ScopeBindings,
} from "./helpers/streamChunks.js";
type BufferedMap = {
	/**
	 * version
	 */
	version: number;
	/**
	 * sources
	 */
	sources: string[];
	/**
	 * name
	 */
	names: string[];
	/**
	 * source root
	 */
	sourceRoot?: string | undefined;
	/**
	 * sources content
	 */
	sourcesContent?: (Buffer | "")[] | undefined;
	/**
	 * mappings
	 */
	mappings?: Buffer | undefined;
	/**
	 * file
	 */
	file: string;
};
type ScopesReplay = {
	/**
	 * bindings by source index
	 */
	bindings: (ScopeBindings | undefined)[];
	/**
	 * number of names the stream reported
	 */
	names: number;
};
type BufferEntry = {
	map?: null | RawSourceMap;
	bufferedMap?: null | BufferedMap;
	scopes?: ScopesReplay;
};
type BufferedMaps = Map<string, BufferEntry>;
type CachedData = {
	/**
	 * source
	 */
	source?: boolean | undefined;
	/**
	 * buffer
	 */
	buffer: Buffer;
	/**
	 * size
	 */
	size?: number | undefined;
	/**
	 * maps
	 */
	maps: BufferedMaps;
	/**
	 * hash
	 */
	hash?: (string | Buffer)[] | undefined;
};
/**
 * @typedef {object} CachedData
 * @property {boolean=} source source
 * @property {Buffer} buffer buffer
 * @property {number=} size size
 * @property {BufferedMaps} maps maps
 * @property {(string | Buffer)[]=} hash hash
 */
declare class CachedSource extends Source {
	/**
	 * @type {Source | (() => Source)}
	 */
	_source: Source | (() => Source);
	/**
	 * @type {undefined | string}
	 */
	_cachedSource: undefined | string;
	/**
	 * @type {boolean | undefined}
	 */
	_cachedSourceType: boolean | undefined;
	/**
	 * @type {Buffer | undefined}
	 */
	_cachedBuffer: Buffer | undefined;
	/**
	 * @type {number | undefined}
	 */
	_cachedSize: number | undefined;
	/**
	 * @type {BufferedMaps | undefined}
	 */
	_cachedMaps: BufferedMaps | undefined;
	/**
	 * @type {(string | Buffer)[] | undefined}
	 */
	_cachedHashUpdate: (string | Buffer)[] | undefined;
	_cachedBuffers: Buffer<ArrayBufferLike>[] | undefined;
	/**
	 * @param {Source | (() => Source)} source source
	 * @param {CachedData=} cachedData cached data
	 */
	constructor(
		source: Source | (() => Source),
		cachedData?: CachedData | undefined,
	);
	/**
	 * The map cache, created on first use: a source nobody asks a map of holds
	 * none, since V8 allocates a Map's hash table whether or not it is filled.
	 * @returns {BufferedMaps} map cache
	 */
	_getOrCreateCachedMaps(): BufferedMaps;
	/**
	 * @returns {CachedData} cached data
	 */
	getCachedData(): CachedData;
	originalLazy(): Source | (() => Source);
	original(): Source;
	/**
	 * @returns {SourceValue} source
	 */
	source(): SourceValue;
	/**
	 * @param {BufferEntry} cacheEntry cache entry
	 * @returns {null | RawSourceMap} raw source map
	 */
	_getMapFromCacheEntry(cacheEntry: BufferEntry): null | RawSourceMap;
	/**
	 * @returns {undefined | string} cached source
	 */
	_getCachedSource(): undefined | string;
	/**
	 * @returns {Buffer} buffer
	 */
	buffer(): Buffer;
	/**
	 * @returns {Buffer[]} buffers
	 */
	buffers(): Buffer[];
	/**
	 * @returns {number} size
	 */
	size(): number;
	/**
	 * @param {MapOptions=} options map options
	 * @returns {SourceAndMap} source and map
	 */
	sourceAndMap(options?: MapOptions | undefined): SourceAndMap;
	/**
	 * @param {Options} options options
	 * @param {OnChunk} onChunk called for each chunk of code
	 * @param {OnSource} onSource called for each source
	 * @param {OnName} onName called for each name
	 * @returns {GeneratedSourceInfo} generated source info
	 */
	streamChunks(
		options: Options,
		onChunk: OnChunk,
		onSource: OnSource,
		onName: OnName,
	): GeneratedSourceInfo;
	/**
	 * @param {MapOptions=} options map options
	 * @returns {RawSourceMap | null} map
	 */
	map(options?: MapOptions | undefined): RawSourceMap | null;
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
	bytes: CachedSource["buffer"];
	bytesList: CachedSource["buffers"];
}
declare namespace CachedSource {
	export { BufferedMap, ScopesReplay, BufferEntry, BufferedMaps, CachedData };
}
