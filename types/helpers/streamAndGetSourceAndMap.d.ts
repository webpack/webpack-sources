export = streamAndGetSourceAndMap;
/**
 * @param {SourceMaybeWithStreamChunksFunction} inputSource input source
 * @param {Options} options options
 * @param {OnChunk} onChunk on chunk
 * @param {OnSource} onSource on source
 * @param {OnName} onName on name
 * @returns {{ result: GeneratedSourceInfo, source: string, map: RawSourceMap | null }} result
 */
declare function streamAndGetSourceAndMap(
	inputSource: streamChunks.SourceMaybeWithStreamChunksFunction,
	options: streamChunks.Options,
	onChunk: streamChunks.OnChunk,
	onSource: streamChunks.OnSource,
	onName: streamChunks.OnName,
): {
	result: GeneratedSourceInfo;
	source: string;
	map: RawSourceMap | null;
};
import streamChunks = require("./streamChunks");
import type { GeneratedSourceInfo } from "./getGeneratedSourceInfo.js";
import type { RawSourceMap } from "../Source.js";
