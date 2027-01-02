export = SizeOnlySource;
import Source = require("./Source");
import type {
	HashLike,
	MapOptions,
	RawSourceMap,
	SourceValue,
} from "./types.js";
/** @import { HashLike, MapOptions, RawSourceMap, SourceValue } from "./types.js" */
/** @extends {Source<Buffer>} */
declare class SizeOnlySource extends Source<Buffer> {
	/**
	 * @type {number}
	 */
	_size: number;
	/**
	 * @param {number} size size
	 */
	constructor(size: number);
	_error(): Error;
	/**
	 * @returns {number} size
	 */
	size(): number;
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
	 * @param {MapOptions=} options map options
	 * @returns {RawSourceMap | null} map
	 */
	map(options?: MapOptions | undefined): RawSourceMap | null;
	/**
	 * @param {HashLike} hash hash
	 * @returns {void}
	 */
	updateHash(hash: HashLike): void;
}
