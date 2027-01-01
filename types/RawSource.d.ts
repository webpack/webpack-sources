export = RawSource;
import Source = require("./Source");
import type {
	ClearCacheOptions,
	HashLike,
	MapOptions,
	RawSourceMap,
	SourceValue,
} from "./Source.js";
import type { GeneratedSourceInfo } from "./helpers/getGeneratedSourceInfo.js";
import type {
	OnChunk,
	OnName,
	OnSource,
	Options,
} from "./helpers/streamChunks.js";
declare class RawSource extends Source {
	/**
	 * @type {boolean}
	 */
	_valueIsBuffer: boolean;
	/**
	 * @type {undefined | string | Buffer}
	 */
	_value: undefined | string | Buffer;
	/**
	 * @type {undefined | Buffer}
	 */
	_valueAsBuffer: undefined | Buffer;
	/**
	 * @type {undefined | string}
	 */
	_valueAsString: undefined | string;
	_cachedSize: number | undefined;
	/**
	 * @param {string | Uint8Array} value value
	 * @param {boolean=} convertToString convert to string
	 */
	constructor(
		value: string | Uint8Array,
		convertToString?: boolean | undefined,
	);
	isBuffer(): boolean;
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
	bytes: RawSource["buffer"];
	bytesList: RawSource["buffers"];
}
