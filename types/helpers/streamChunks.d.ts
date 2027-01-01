export = _exports;
/** @import Source from "../Source.js" */
/** @import { GeneratedSourceInfo } from "./getGeneratedSourceInfo.js" */
/** @typedef {(chunk: string | undefined, generatedLine: number, generatedColumn: number, sourceIndex: number, originalLine: number, originalColumn: number, nameIndex: number) => void} OnChunk */
/** @typedef {Map<string, string>} ScopeBindings */
/** @typedef {(sourceIndex: number, source: string | null, sourceContent: string | undefined, scopeBindings?: ScopeBindings) => void} OnSource */
/** @typedef {(nameIndex: number, name: string) => void} OnName */
/** @typedef {{ source?: boolean, finalSource?: boolean, columns?: boolean, scopes?: boolean }} Options */
/**
 * @callback StreamChunksFunction
 * @param {Options} options options
 * @param {OnChunk} onChunk on chunk
 * @param {OnSource} onSource on source
 * @param {OnName} onName on name
 */
/** @typedef {Source & { streamChunks?: StreamChunksFunction }} SourceMaybeWithStreamChunksFunction */
/**
 * @param {SourceMaybeWithStreamChunksFunction} source source
 * @param {Options} options options
 * @param {OnChunk} onChunk on chunk
 * @param {OnSource} onSource on source
 * @param {OnName} onName on name
 * @returns {GeneratedSourceInfo} generated source info
 */
declare function _exports(
	source: SourceMaybeWithStreamChunksFunction,
	options: Options,
	onChunk: OnChunk,
	onSource: OnSource,
	onName: OnName,
): GeneratedSourceInfo;
import type Source from "../Source.js";
import type { GeneratedSourceInfo } from "./getGeneratedSourceInfo.js";
type OnChunk = (
	chunk: string | undefined,
	generatedLine: number,
	generatedColumn: number,
	sourceIndex: number,
	originalLine: number,
	originalColumn: number,
	nameIndex: number,
) => void;
type ScopeBindings = Map<string, string>;
type OnSource = (
	sourceIndex: number,
	source: string | null,
	sourceContent: string | undefined,
	scopeBindings?: ScopeBindings,
) => void;
type OnName = (nameIndex: number, name: string) => void;
type Options = {
	source?: boolean;
	finalSource?: boolean;
	columns?: boolean;
	scopes?: boolean;
};
type StreamChunksFunction = (
	options: Options,
	onChunk: OnChunk,
	onSource: OnSource,
	onName: OnName,
) => any;
type SourceMaybeWithStreamChunksFunction = Source & {
	streamChunks?: StreamChunksFunction;
};
declare namespace _exports {
	export {
		OnChunk,
		ScopeBindings,
		OnSource,
		OnName,
		Options,
		StreamChunksFunction,
		SourceMaybeWithStreamChunksFunction,
	};
}
