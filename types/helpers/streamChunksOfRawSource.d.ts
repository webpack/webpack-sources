export = _exports;
/**
 * @param {string} source source
 * @param {OnChunk} onChunk on chunk
 * @param {OnSource} onSource on source
 * @param {OnName} onName on name
 * @param {boolean} finalSource is final source
 * @returns {GeneratedSourceInfo} source info
 */
declare function _exports(
	source: string,
	onChunk: OnChunk,
	onSource: OnSource,
	onName: OnName,
	finalSource: boolean,
): GeneratedSourceInfo;
import type {
	GeneratedSourceInfo,
	OnChunk,
	OnName,
	OnSource,
} from "./getFromStreamChunks.js";
