export = CompatSource;
import Source = require("./Source");
import type {
	ClearCacheOptions,
	HashLike,
	MapOptions,
	RawSourceMap,
	SourceAndMap,
	SourceValue,
} from "./Source.js";
type SourceLike = {
	/**
	 * source
	 */
	source: () => SourceValue;
	/**
	 * buffer
	 */
	buffer?: (() => Buffer) | undefined;
	/**
	 * buffers
	 */
	buffers?: (() => Buffer[]) | undefined;
	/**
	 * bytes
	 */
	bytes?: (() => Uint8Array) | undefined;
	/**
	 * list of bytes
	 */
	bytesList?: (() => Uint8Array[]) | undefined;
	/**
	 * size
	 */
	size?: (() => number) | undefined;
	/**
	 * map
	 */
	map?: ((options?: MapOptions) => RawSourceMap | null) | undefined;
	/**
	 * source and map
	 */
	sourceAndMap?: ((options?: MapOptions) => SourceAndMap) | undefined;
	/**
	 * hash updater
	 */
	updateHash?: ((hash: HashLike) => void) | undefined;
	/**
	 * clear cache
	 */
	clearCache?:
		| ((options?: ClearCacheOptions, visited?: WeakSet<Source>) => void)
		| undefined;
};
/** @import { ClearCacheOptions, HashLike, MapOptions, RawSourceMap, SourceAndMap, SourceValue } from "./Source.js" */
/**
 * @typedef {object} SourceLike
 * @property {() => SourceValue} source source
 * @property {(() => Buffer)=} buffer buffer
 * @property {(() => Buffer[])=} buffers buffers
 * @property {(() => Uint8Array)=} bytes bytes
 * @property {(() => Uint8Array[])=} bytesList list of bytes
 * @property {(() => number)=} size size
 * @property {((options?: MapOptions) => RawSourceMap | null)=} map map
 * @property {((options?: MapOptions) => SourceAndMap)=} sourceAndMap source and map
 * @property {((hash: HashLike) => void)=} updateHash hash updater
 * @property {((options?: ClearCacheOptions, visited?: WeakSet<Source>) => void)=} clearCache clear cache
 */
declare class CompatSource extends Source {
	/**
	 * @type {SourceLike}
	 */
	_sourceLike: SourceLike;
	/**
	 * @param {SourceLike} sourceLike source like
	 * @returns {Source} source
	 */
	static from(sourceLike: SourceLike): Source;
	/**
	 * @param {SourceLike} sourceLike source like
	 */
	constructor(sourceLike: SourceLike);
	/**
	 * @returns {SourceValue} source
	 */
	source(): SourceValue;
	/**
	 * @returns {Buffer} buffer
	 */
	buffer(): Buffer;
	/**
	 * @returns {Buffer[]} buffers
	 */
	buffers(): Buffer[];
	/**
	 * @returns {Uint8Array} bytes
	 */
	bytes(): Uint8Array;
	/**
	 * @returns {Uint8Array[]} list of bytes
	 */
	bytesList(): Uint8Array[];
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
declare namespace CompatSource {
	export { SourceLike };
}
