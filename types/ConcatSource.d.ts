export = ConcatSource;
declare class ConcatSource extends Source {
	/**
	 * @param {Child[]} args children
	 */
	constructor(...args: Child[]);
	/**
	 * @type {Child[]}
	 */
	_children: Child[];
	/**
	 * @type {boolean}
	 */
	_isOptimized: boolean;
	/**
	 * @returns {Source[]} children
	 */
	getChildren(): Source[];
	/**
	 * @param {Child} item item
	 * @returns {void}
	 */
	add(item: Child): void;
	/**
	 * @param {Child[]} items items
	 * @returns {void}
	 */
	addAllSkipOptimizing(items: Child[]): void;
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
	_optimize(): void;
	bytes: () => Buffer;
	bytesList: () => Buffer[];
}
declare namespace ConcatSource {
	export { Child };
}
import Source = require("./Source");
import streamChunks = require("./helpers/streamChunks");
import type { GeneratedSourceInfo } from "./helpers/getGeneratedSourceInfo.js";
type Child = string | Source | SourceLike;
import type { SourceLike } from "./CompatSource.js";
