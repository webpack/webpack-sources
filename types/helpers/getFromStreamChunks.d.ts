export declare var getMap: (
	source: SourceLikeWithStreamChunks,
	options?: Options | undefined,
) => RawSourceMap | null;
export declare var getSourceAndMap: (
	inputSource: SourceLikeWithStreamChunks,
	options?: Options | undefined,
) => SourceAndMap;
import type { ScopeBindings } from "./scopes.js";
import type {
	MapOptions,
	RawSourceMap,
	SourceAndMap,
	SourceValue,
} from "./sourceMap.js";
import type { ClearCacheOptions } from "./stringBufferUtils.js";
export type Source = import("../Source");
export type GeneratedSourceInfo = {
	/**
	 * generated line
	 */
	generatedLine?: number | undefined;
	/**
	 * generated column
	 */
	generatedColumn?: number | undefined;
	/**
	 * source
	 */
	source?: string | undefined;
};
export type OnChunk = (
	chunk: string | undefined,
	generatedLine: number,
	generatedColumn: number,
	sourceIndex: number,
	originalLine: number,
	originalColumn: number,
	nameIndex: number,
) => void;
export type OnSource = (
	sourceIndex: number,
	source: string | null,
	sourceContent: string | undefined,
	scopeBindings?: ScopeBindings,
) => void;
export type OnName = (nameIndex: number, name: string) => void;
export type Options = {
	source?: boolean;
	finalSource?: boolean;
	columns?: boolean;
	scopes?: boolean;
};
export type StreamChunksFunction = (
	options: Options,
	onChunk: OnChunk,
	onSource: OnSource,
	onName: OnName,
) => GeneratedSourceInfo;
export type SourceMaybeWithStreamChunksFunction = Source & {
	streamChunks?: StreamChunksFunction;
};
export type HashLike = {
	/**
	 * make hash update
	 */
	update: (data: string | Buffer, inputEncoding?: string) => HashLike;
	/**
	 * get hash digest
	 */
	digest: (encoding?: string) => string | Buffer;
};
export type SourceLike = {
	/**
	 * source
	 */
	source: () => SourceValue;
	/**
	 * buffer
	 */
	buffer?: (() => Buffer) | undefined;
	/**
	 * buffers
	 */
	buffers?: (() => Buffer[]) | undefined;
	/**
	 * bytes
	 */
	bytes?: (() => Uint8Array) | undefined;
	/**
	 * list of bytes
	 */
	bytesList?: (() => Uint8Array[]) | undefined;
	/**
	 * size
	 */
	size?: (() => number) | undefined;
	/**
	 * map
	 */
	map?: ((options?: MapOptions) => RawSourceMap | null) | undefined;
	/**
	 * source and map
	 */
	sourceAndMap?: ((options?: MapOptions) => SourceAndMap) | undefined;
	/**
	 * hash updater
	 */
	updateHash?: ((hash: HashLike) => void) | undefined;
	/**
	 * clear cache
	 */
	clearCache?:
		| ((options?: ClearCacheOptions, visited?: WeakSet<Source>) => void)
		| undefined;
};
export type Child = string | Source | SourceLike;
export type SourceLikeWithStreamChunks = {
	streamChunks: StreamChunksFunction;
};
