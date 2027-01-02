export = streamAndGetSourceAndMap;
import type {
	GeneratedSourceInfo,
	OnChunk,
	OnName,
	OnSource,
	Options,
	SourceMaybeWithStreamChunksFunction,
} from "./getFromStreamChunks.js";
import type { RawSourceMap } from "./sourceMap.js";
/**
 * @param {SourceMaybeWithStreamChunksFunction} inputSource input source
 * @param {Options} options options
 * @param {OnChunk} onChunk on chunk
 * @param {OnSource} onSource on source
 * @param {OnName} onName on name
 * @returns {{ result: GeneratedSourceInfo, source: string, map: RawSourceMap | null }} result
 */
declare const streamAndGetSourceAndMap: (
	inputSource: SourceMaybeWithStreamChunksFunction,
	options: Options,
	onChunk: OnChunk,
	onSource: OnSource,
	onName: OnName,
) => {
	result: GeneratedSourceInfo;
	source: string;
	map: RawSourceMap | null;
};
