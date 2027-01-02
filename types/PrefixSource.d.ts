export = PrefixSource;
import Source = require("./Source");
import type {
	GeneratedSourceInfo,
	HashLike,
	OnChunk,
	OnName,
	OnSource,
	Options,
} from "./helpers/getFromStreamChunks.js";
import type {
	MapOptions,
	RawSourceMap,
	SourceAndMap,
	SourceValue,
} from "./helpers/sourceMap.js";
import type { ClearCacheOptions } from "./helpers/stringBufferUtils.js";
/** @extends {Source<Buffer>} */
declare class PrefixSource extends Source<Buffer> {
	/**
	 * @type {string}
	 */
	_prefix: string;
	/**
	 * @type {Source}
	 */
	_source: Source;
	/**
	 * @param {string} prefix prefix
	 * @param {string | Uint8Array | Source} source source
	 */
	constructor(prefix: string, source: string | Uint8Array | Source);
	getPrefix(): string;
	/**
	 * @returns {Source} original source
	 */
	original(): Source;
	/**
	 * @returns {SourceValue} source
	 */
	source(): SourceValue;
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
	 * @param {HashLike} hash hash
	 * @returns {void}
	 */
	updateHash(hash: HashLike): void;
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
}
