export = Source;
import type { HashLike } from "./helpers/getFromStreamChunks.js";
import type {
	MapOptions,
	RawSourceMap,
	SourceAndMap,
	SourceValue,
} from "./helpers/sourceMap.js";
import type { ClearCacheOptions } from "./helpers/stringBufferUtils.js";
/** @import { HashLike } from "./helpers/getFromStreamChunks.js" */
/** @import { MapOptions, RawSourceMap, SourceAndMap, SourceValue } from "./helpers/sourceMap.js" */
/** @import { ClearCacheOptions } from "./helpers/stringBufferUtils.js" */
/**
 * The sources whose `bytes()` is a `Buffer` extend `Source<Buffer>`.
 * @template {Uint8Array} [Bytes=Uint8Array]
 */
declare class Source<Bytes extends Uint8Array = Uint8Array> {
	/**
	 * @returns {SourceValue} source
	 */
	source(): SourceValue;
	/**
	 * The represented code as utf8 bytes, as a Node.js `Buffer` (a plain
	 * `Uint8Array` where `Buffer` does not exist, e.g. in browsers).
	 * Prefer {@link Source#bytes} in new code.
	 * @returns {Buffer} buffer
	 */
	buffer(): Buffer;
	/**
	 * @returns {Buffer[]} buffers
	 */
	buffers(): Buffer[];
	/**
	 * The represented code as utf8 bytes. Unlike {@link Source#buffer}, the
	 * contract is a `Uint8Array`, so nothing may rely on `Buffer` methods. In
	 * Node.js the result is the same `Buffer` object `buffer()` returns (a
	 * `Buffer` is a `Uint8Array`), so it costs nothing extra.
	 *
	 * The built-in sources use the very same function for `bytes` and
	 * `buffer` (and for `bytesList` and `buffers`), so a subclass of one of
	 * them that overrides `buffer()` / `buffers()` must override `bytes()` /
	 * `bytesList()` too. This base implementation delegates, so direct
	 * subclasses of `Source` get them for free.
	 * @returns {Bytes} bytes
	 */
	bytes(): Bytes;
	/**
	 * Like {@link Source#bytes}, but as a list of chunks, which avoids joining
	 * the children of composite sources (see {@link Source#buffers}).
	 * @returns {Bytes[]} list of bytes
	 */
	bytesList(): Bytes[];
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
