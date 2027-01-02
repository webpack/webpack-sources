export = SourceMapSource;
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
/** @import { GeneratedSourceInfo, HashLike, OnChunk, OnName, OnSource, Options } from "./helpers/getFromStreamChunks.js" */
/** @import { MapOptions, RawSourceMap, SourceAndMap, SourceValue } from "./helpers/sourceMap.js" */
/** @import { ClearCacheOptions } from "./helpers/stringBufferUtils.js" */
/** @extends {Source<Buffer>} */
declare class SourceMapSource extends Source<Buffer> {
	/**
	 * @type {undefined | string}
	 */
	_valueAsString: undefined | string;
	/**
	 * @type {undefined | Buffer}
	 */
	_valueAsBuffer: undefined | Buffer;
	_name: string;
	_hasSourceMap: boolean;
	/**
	 * @type {undefined | RawSourceMap}
	 */
	_sourceMapAsObject: undefined | RawSourceMap;
	/**
	 * @type {undefined | string}
	 */
	_sourceMapAsString: undefined | string;
	/**
	 * @type {undefined | Buffer}
	 */
	_sourceMapAsBuffer: undefined | Buffer;
	_hasOriginalSource: boolean;
	_originalSourceAsString: string | undefined;
	/** @type {Buffer | undefined} */
	_originalSourceAsBuffer: Buffer | undefined;
	_hasInnerSourceMap: boolean;
	/**
	 * @type {undefined | RawSourceMap}
	 */
	_innerSourceMapAsObject: undefined | RawSourceMap;
	/**
	 * @type {undefined | string}
	 */
	_innerSourceMapAsString: undefined | string;
	/**
	 * @type {undefined | Buffer}
	 */
	_innerSourceMapAsBuffer: undefined | Buffer;
	_removeOriginalSource: boolean | undefined;
	_cachedSize: number | undefined;
	/**
	 * @param {string | Uint8Array} value value
	 * @param {string} name name
	 * @param {string | Uint8Array | RawSourceMap=} sourceMap source map
	 * @param {string | Uint8Array=} originalSource original source
	 * @param {(null | string | Uint8Array | RawSourceMap)=} innerSourceMap inner source map
	 * @param {boolean=} removeOriginalSource do remove original source
	 */
	constructor(
		value: string | Uint8Array,
		name: string,
		sourceMap?: (string | Uint8Array | RawSourceMap) | undefined,
		originalSource?: (string | Uint8Array) | undefined,
		innerSourceMap?: (null | string | Uint8Array | RawSourceMap) | undefined,
		removeOriginalSource?: boolean | undefined,
	);
	/**
	 * @returns {[Buffer, string, Buffer, Buffer | undefined, Buffer | undefined, boolean | undefined]} args
	 */
	getArgsAsBuffers(): [
		Buffer,
		string,
		Buffer,
		Buffer | undefined,
		Buffer | undefined,
		boolean | undefined,
	];
	/**
	 * @returns {Buffer} buffer
	 */
	buffer(): Buffer;
	/**
	 * @returns {number} size
	 */
	size(): number;
	/**
	 * @returns {SourceValue} source
	 */
	source(): SourceValue;
	/**
	 * @returns {undefined | Buffer} buffer
	 */
	_originalSourceBuffer(): undefined | Buffer;
	_originalSourceString(): string | undefined;
	/**
	 * @returns {RawSourceMap | undefined} inner source map
	 */
	_innerSourceMapObject(): RawSourceMap | undefined;
	/**
	 * @returns {Buffer | undefined} buffer
	 */
	_innerSourceMapBuffer(): Buffer | undefined;
	/**
	 * @returns {string} result
	 */
	_innerSourceMapString(): string;
	/**
	 * @returns {RawSourceMap} source map
	 */
	_sourceMapObject(): RawSourceMap;
	/**
	 * @returns {Buffer} buffer
	 */
	_sourceMapBuffer(): Buffer;
	_sourceMapString(): string;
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
}
