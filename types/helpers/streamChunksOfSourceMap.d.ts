export = _exports;
/**
 * @param {string} source source
 * @param {RawSourceMap} sourceMap source map
 * @param {OnChunk} onChunk on chunk
 * @param {OnSource} onSource on source
 * @param {OnName} onName on name
 * @param {boolean} finalSource final source
 * @param {boolean} columns columns
 * @returns {GeneratedSourceInfo} generated source info
 */
declare function _exports(
	source: string,
	sourceMap: RawSourceMap,
	onChunk: OnChunk,
	onSource: OnSource,
	onName: OnName,
	finalSource: boolean,
	columns: boolean,
): GeneratedSourceInfo;
import type { RawSourceMap } from "../Source.js";
import type { GeneratedSourceInfo } from "./getGeneratedSourceInfo.js";
import type { OnChunk, OnName, OnSource } from "./streamChunks.js";
