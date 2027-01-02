export = streamChunksOfCombinedSourceMap;
import type {
	GeneratedSourceInfo,
	OnChunk as onChunk,
	OnName,
	OnSource,
} from "./getFromStreamChunks.js";
import type { RawSourceMap } from "./sourceMap.js";
/** @import { GeneratedSourceInfo, OnChunk as onChunk, OnName, OnSource } from "./getFromStreamChunks.js" */
/** @import { RawSourceMap } from "./sourceMap.js" */
/**
 * @param {string} source source
 * @param {RawSourceMap} sourceMap source map
 * @param {string} innerSourceName inner source name
 * @param {string} innerSource inner source
 * @param {RawSourceMap} innerSourceMap inner source map
 * @param {boolean | undefined} removeInnerSource do remove inner source
 * @param {onChunk} onChunk on chunk
 * @param {OnSource} onSource on source
 * @param {OnName} onName on name
 * @param {boolean} finalSource finalSource
 * @param {boolean} columns columns
 * @returns {GeneratedSourceInfo} generated source info
 */
declare const streamChunksOfCombinedSourceMap: (
	source: string,
	sourceMap: RawSourceMap,
	innerSourceName: string,
	innerSource: string,
	innerSourceMap: RawSourceMap,
	removeInnerSource: boolean | undefined,
	onChunk: onChunk,
	onSource: OnSource,
	onName: OnName,
	finalSource: boolean,
	columns: boolean,
) => GeneratedSourceInfo;
