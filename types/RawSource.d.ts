export = RawSource;
declare class RawSource extends Source {
	/**
	 * @param {string | Uint8Array} value value
	 * @param {boolean=} convertToString convert to string
	 */
	constructor(
		value: string | Uint8Array,
		convertToString?: boolean | undefined,
	);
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
	isBuffer(): boolean;
	_cachedSize: number | undefined;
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
