export = streamChunksOfCombinedSourceMap;
/** @import { RawSourceMap } from "../Source.js" */
/** @import { GeneratedSourceInfo } from "./getGeneratedSourceInfo.js" */
/** @import { OnChunk as onChunk, OnName, OnSource } from "./streamChunks.js" */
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
declare function streamChunksOfCombinedSourceMap(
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
): GeneratedSourceInfo;
import type { RawSourceMap } from "../Source.js";
import type { OnChunk as onChunk } from "./streamChunks.js";
import type { OnSource } from "./streamChunks.js";
import type { OnName } from "./streamChunks.js";
import type { GeneratedSourceInfo } from "./getGeneratedSourceInfo.js";
