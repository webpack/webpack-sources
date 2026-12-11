export = SourceMapSource;
/** @import { ClearCacheOptions, HashLike, MapOptions, RawSourceMap, SourceAndMap, SourceValue } from "./Source.js" */
/** @import { GeneratedSourceInfo } from "./helpers/getGeneratedSourceInfo.js" */
/** @import { OnChunk, OnName, OnSource, Options } from "./helpers/streamChunks.js" */
declare class SourceMapSource extends Source {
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
		sourceMap?: (string | Uint8Array | Source.RawSourceMap) | undefined,
		originalSource?: (string | Uint8Array) | undefined,
		innerSourceMap?:
			(null | string | Uint8Array | Source.RawSourceMap) | undefined,
		removeOriginalSource?: boolean | undefined,
	);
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
	_sourceMapAsObject: undefined | Source.RawSourceMap;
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
	_originalSourceAsBuffer: Buffer<ArrayBufferLike> | undefined;
	_hasInnerSourceMap: boolean;
	/**
	 * @type {undefined | RawSourceMap}
	 */
	_innerSourceMapAsObject: undefined | Source.RawSourceMap;
	/**
	 * @type {undefined | string}
	 */
	_innerSourceMapAsString: undefined | string;
	/**
	 * @type {undefined | Buffer}
	 */
	_innerSourceMapAsBuffer: undefined | Buffer;
	_removeOriginalSource: boolean | undefined;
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
	_cachedSize: number | undefined;
	/**
	 * @returns {undefined | Buffer} buffer
	 */
	_originalSourceBuffer(): undefined | Buffer;
	_originalSourceString(): string | undefined;
	_innerSourceMapObject(): any;
	_innerSourceMapBuffer(): Buffer<ArrayBufferLike> | undefined;
	/**
	 * @returns {string} result
	 */
	_innerSourceMapString(): string;
	_sourceMapObject(): any;
	_sourceMapBuffer(): Buffer<ArrayBufferLike>;
	_sourceMapString(): string;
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
	bytes: () => Buffer;
	bytesList: () => Buffer[];
}
import Source = require("./Source");
import type { Options } from "./helpers/streamChunks.js";
import type { OnChunk } from "./helpers/streamChunks.js";
import type { OnSource } from "./helpers/streamChunks.js";
import type { OnName } from "./helpers/streamChunks.js";
import type { GeneratedSourceInfo } from "./helpers/getGeneratedSourceInfo.js";
