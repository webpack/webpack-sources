export = PrefixSource;
declare class PrefixSource extends Source {
	/**
	 * @param {string} prefix prefix
	 * @param {string | Uint8Array | Source} source source
	 */
	constructor(prefix: string, source: string | Uint8Array | Source);
	/**
	 * @type {string}
	 */
	_prefix: string;
	/**
	 * @type {Source}
	 */
	_source: Source;
	getPrefix(): string;
	original(): Source;
	/**
	 * @param {Options} options options
	 * @param {OnChunk} onChunk called for each chunk of code
	 * @param {OnSource} onSource called for each source
	 * @param {OnName} onName called for each name
	 * @returns {GeneratedSourceInfo} generated source info
	 */
	streamChunks(
		options: streamChunks.Options,
		onChunk: streamChunks.OnChunk,
		onSource: streamChunks.OnSource,
		onName: streamChunks.OnName,
	): GeneratedSourceInfo;
	bytes: () => Buffer;
	bytesList: () => Buffer[];
}
import Source = require("./Source");
import streamChunks = require("./helpers/streamChunks");
import type { GeneratedSourceInfo } from "./helpers/getGeneratedSourceInfo.js";
