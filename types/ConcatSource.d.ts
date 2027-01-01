export = ConcatSource;
import Source = require("./Source");
import type { SourceLike } from "./CompatSource.js";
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
} from "./helpers/streamChunks.js";
type Child = string | Source | SourceLike;
declare class ConcatSource extends Source {
	/**
	 * @type {Child[]}
	 */
	_children: Child[];
	/**
	 * @type {boolean}
	 */
	_isOptimized: boolean;
	/**
	 * @param {Child[]} args children
	 */
	constructor(...args: Child[]);
	/**
	 * @returns {Source[]} children
	 */
	getChildren(): Source[];
	/**
	 * @param {Child} item item
	 * @returns {void}
	 */
	add(item: Child): void;
	/**
	 * @param {Child[]} items items
	 * @returns {void}
	 */
	addAllSkipOptimizing(items: Child[]): void;
	/**
	 * @returns {Buffer} buffer
	 */
	buffer(): Buffer;
	/**
	 * @returns {Buffer[]} buffers
	 */
	buffers(): Buffer[];
	/**
	 * @returns {SourceValue} source
	 */
	source(): SourceValue;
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
	_optimize(): void;
	bytes: ConcatSource["buffer"];
	bytesList: ConcatSource["buffers"];
}
declare namespace ConcatSource {
	export { Child };
}
