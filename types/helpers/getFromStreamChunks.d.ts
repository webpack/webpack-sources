export declare var getMap: (
	source: SourceLikeWithStreamChunks,
	options?: Options | undefined,
) => RawSourceMap | null;
export declare var getSourceAndMap: (
	inputSource: SourceLikeWithStreamChunks,
	options?: Options | undefined,
) => SourceAndMap;
import type { RawSourceMap, SourceAndMap } from "../Source.js";
import type { Options, StreamChunksFunction } from "./streamChunks.js";
export type SourceLikeWithStreamChunks = {
	streamChunks: StreamChunksFunction;
};
