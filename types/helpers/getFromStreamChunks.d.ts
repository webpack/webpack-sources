export function getMap(
	source: SourceLikeWithStreamChunks,
	options?: Options | undefined,
): RawSourceMap | null;
export function getSourceAndMap(
	inputSource: SourceLikeWithStreamChunks,
	options?: Options | undefined,
): SourceAndMap;
export type SourceLikeWithStreamChunks = {
	streamChunks: StreamChunksFunction;
};
import type { Options } from "./streamChunks.js";
import type { RawSourceMap } from "../Source.js";
import type { SourceAndMap } from "../Source.js";
import type { StreamChunksFunction } from "./streamChunks.js";
