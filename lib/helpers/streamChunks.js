/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { decodeUtf8 } = require("./bytes");
const streamChunksOfRawSource = require("./streamChunksOfRawSource");
const streamChunksOfSourceMap = require("./streamChunksOfSourceMap");

/** @import { GeneratedSourceInfo, OnChunk, OnName, OnSource, Options, SourceMaybeWithStreamChunksFunction } from "./getFromStreamChunks.js" */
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
	if (code !== value) {
		info.source = /** @type {string} */ (value);
	}
	return info;
};
