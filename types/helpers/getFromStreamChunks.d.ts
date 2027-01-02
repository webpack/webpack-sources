export declare var getMap: (
	source: SourceLikeWithStreamChunks,
	options?: Options | undefined,
) => RawSourceMap | null;
export declare var getSourceAndMap: (
	inputSource: SourceLikeWithStreamChunks,
	options?: Options | undefined,
) => SourceAndMap;
import type {
	Options,
	RawSourceMap,
	SourceAndMap,
	StreamChunksFunction,
} from "../types.js";
export type SourceLikeWithStreamChunks = {
	streamChunks: StreamChunksFunction;
};
