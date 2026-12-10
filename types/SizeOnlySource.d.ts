export = SizeOnlySource;
/** @import { HashLike, MapOptions, RawSourceMap, SourceValue } from "./Source.js" */
declare class SizeOnlySource extends Source {
	/**
	 * @param {number} size size
	 */
	constructor(size: number);
	/**
	 * @type {number}
	 */
	_size: number;
	_error(): Error;
	bytes: () => Buffer;
	bytesList: () => Buffer[];
}
import Source = require("./Source");
