/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { decodeUtf8 } = require("./bytes");
const streamChunksOfRawSource = require("./streamChunksOfRawSource");
const streamChunksOfSourceMap = require("./streamChunksOfSourceMap");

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
module.exports = (source, options, onChunk, onSource, onName) => {
	if (typeof source.streamChunks === "function") {
		return source.streamChunks(options, onChunk, onSource, onName);
	}
	const sourceAndMap = source.sourceAndMap(options);
	const value = sourceAndMap.source;
	const code = typeof value === "string" ? value : decodeUtf8(value);
	const info = sourceAndMap.map
		? streamChunksOfSourceMap(
				code,
				sourceAndMap.map,
				onChunk,
				onSource,
				onName,
				Boolean(options && options.finalSource),
				Boolean(options && options.columns !== false),
			)
		: streamChunksOfRawSource(
				code,
				onChunk,
				onSource,
				onName,
				Boolean(options && options.finalSource),
			);
	// The decoded text only drives line and column counting: hand back the
	// original bytes, so bytes that are not valid UTF-8 pass through unchanged.
	if (code !== value && info.source !== undefined) {
		info.source = /** @type {string} */ (value);
	}
	return info;
};
