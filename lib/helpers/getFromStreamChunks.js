/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { createMappingsWriter } = require("./createMappingsSerializer");

/** @import { ScopeBindings } from "./scopes.js" */
/** @import { MapOptions, RawSourceMap, SourceAndMap, SourceValue } from "./sourceMap.js" */
/** @import { ClearCacheOptions } from "./stringBufferUtils.js" */

// An `@import` of the class needs `esModuleInterop` in projects using the types.
// eslint-disable-next-line webpack/prefer-import-tag
/** @typedef {import("../Source")} Source */

/**
 * @typedef {object} GeneratedSourceInfo
 * @property {number=} generatedLine generated line
 * @property {number=} generatedColumn generated column
 * @property {string=} source source
 */

/** @typedef {(chunk: string | undefined, generatedLine: number, generatedColumn: number, sourceIndex: number, originalLine: number, originalColumn: number, nameIndex: number) => void} OnChunk */

/** @typedef {(sourceIndex: number, source: string | null, sourceContent: string | undefined, scopeBindings?: ScopeBindings) => void} OnSource */

/** @typedef {(nameIndex: number, name: string) => void} OnName */

/** @typedef {{ source?: boolean, finalSource?: boolean, columns?: boolean, scopes?: boolean }} Options */

/**
 * @callback StreamChunksFunction
 * @param {Options} options options
 * @param {OnChunk} onChunk on chunk
 * @param {OnSource} onSource on source
 * @param {OnName} onName on name
 * @returns {GeneratedSourceInfo} generated source info
 */

/** @typedef {Source & { streamChunks?: StreamChunksFunction }} SourceMaybeWithStreamChunksFunction */

/**
 * @typedef {object} HashLike
 * @property {(data: string | Buffer, inputEncoding?: string) => HashLike} update make hash update
 * @property {(encoding?: string) => string | Buffer} digest get hash digest
 */

/**
 * @typedef {object} SourceLike
 * @property {() => SourceValue} source source
 * @property {(() => Buffer)=} buffer buffer
 * @property {(() => Buffer[])=} buffers buffers
 * @property {(() => Uint8Array)=} bytes bytes
 * @property {(() => Uint8Array[])=} bytesList list of bytes
 * @property {(() => number)=} size size
 * @property {((options?: MapOptions) => RawSourceMap | null)=} map map
 * @property {((options?: MapOptions) => SourceAndMap)=} sourceAndMap source and map
 * @property {((hash: HashLike) => void)=} updateHash hash updater
 * @property {((options?: ClearCacheOptions, visited?: WeakSet<Source>) => void)=} clearCache clear cache
 */

/** @typedef {string | Source | SourceLike} Child */

/** @typedef {{ streamChunks: StreamChunksFunction }} SourceLikeWithStreamChunks */

/** @type {typeof import("./scopes") | undefined} */
let scopesHelpers;

/**
 * Loads the scopes helpers on first use. They are only reachable through the
 * `scopes` option, so requiring them eagerly would put the encoder in the
 * module graph of every caller that never asks for the field.
 * @returns {ReturnType<typeof import("./scopes").createScopesWriter>} writer
 */
const createScopesWriter = () => {
	if (scopesHelpers === undefined) scopesHelpers = require("./scopes");
	return scopesHelpers.createScopesWriter();
};

/**
 * Assign `value` at index `i` of `arr`, padding earlier slots with `null`.
 * Hoisted helper so `getMap` and `getSourceAndMap` share one
 * implementation. Uses `push` rather than `arr.length = i + 1` because the
 * latter forces V8's HOLEY_ELEMENTS kind permanently — push keeps the
 * backing store PACKED, which the downstream source-map serializer iterates
 * over far more efficiently.
 * @template T
 * @param {(T | null)[]} arr destination array
 * @param {number} i index to assign
 * @param {T} value value to assign
 * @returns {void}
 */
const setAtIndex = (arr, i, value) => {
	while (arr.length < i) arr.push(null);
	// `arr[i] = value` where `i === arr.length` extends the array exactly
	// like `push` (V8 keeps PACKED_ELEMENTS); after the while-loop
	// `i <= arr.length` always, so the hole case that would force HOLEY is
	// impossible here.
	arr[i] = value;
};

/**
 * @param {SourceLikeWithStreamChunks} source source
 * @param {Options=} options options
 * @returns {RawSourceMap | null} map
 */
module.exports.getMap = (source, options) => {
	/** @type {(string | null)[]} */
	const potentialSources = [];
	/** @type {(string | null)[]} */
	const potentialSourcesContent = [];
	/** @type {(string | null)[]} */
	const potentialNames = [];
	const mappingsWriter = createMappingsWriter(options);
	const addMapping = mappingsWriter.add;
	const scopesWriter =
		options && options.scopes ? createScopesWriter() : undefined;
	// Chosen once rather than tested per segment: this callback is the whole of
	// the mapping loop, so a branch in it is measurable on every map built.
	const generated = source.streamChunks(
		{ ...options, source: false, finalSource: true },
		scopesWriter === undefined
			? (
					chunk,
					generatedLine,
					generatedColumn,
					sourceIndex,
					originalLine,
					originalColumn,
					nameIndex,
				) => {
					addMapping(
						generatedLine,
						generatedColumn,
						sourceIndex,
						originalLine,
						originalColumn,
						nameIndex,
					);
				}
			: (
					chunk,
					generatedLine,
					generatedColumn,
					sourceIndex,
					originalLine,
					originalColumn,
					nameIndex,
				) => {
					addMapping(
						generatedLine,
						generatedColumn,
						sourceIndex,
						originalLine,
						originalColumn,
						nameIndex,
					);
					scopesWriter.add(
						generatedLine,
						generatedColumn,
						sourceIndex,
						originalLine,
					);
				},
		(sourceIndex, source, sourceContent, scopeBindings) => {
			setAtIndex(potentialSources, sourceIndex, source);
			if (sourceContent !== undefined) {
				setAtIndex(potentialSourcesContent, sourceIndex, sourceContent);
			}
			if (scopesWriter !== undefined) {
				scopesWriter.addSource(sourceIndex, scopeBindings);
			}
		},
		(nameIndex, name) => {
			setAtIndex(potentialNames, nameIndex, name);
		},
	);
	const mappings = mappingsWriter.finish();
	if (mappings.length === 0) return null;
	/** @type {RawSourceMap} */
	const map = {
		version: 3,
		file: "x",
		mappings,
		// We handle broken sources as `null`, in spec this field should be string, but no information what we should do in such cases if we change type it will be breaking change
		sources: /** @type {string[]} */ (potentialSources),
		sourcesContent:
			potentialSourcesContent.length > 0
				? /** @type {string[]} */ (potentialSourcesContent)
				: undefined,
		names: /** @type {string[]} */ (potentialNames),
	};
	if (scopesWriter !== undefined) {
		scopesWriter.finish(
			map,
			/** @type {number} */ (generated.generatedLine),
			/** @type {number} */ (generated.generatedColumn),
		);
	}
	return map;
};

/**
 * @param {SourceLikeWithStreamChunks} inputSource input source
 * @param {Options=} options options
 * @returns {SourceAndMap} map
 */
module.exports.getSourceAndMap = (inputSource, options) => {
	let code = "";
	/** @type {(string | null)[]} */
	const potentialSources = [];
	/** @type {(string | null)[]} */
	const potentialSourcesContent = [];
	/** @type {(string | null)[]} */
	const potentialNames = [];
	const mappingsWriter = createMappingsWriter(options);
	const addMapping = mappingsWriter.add;
	const scopesWriter =
		options && options.scopes ? createScopesWriter() : undefined;
	const generated = inputSource.streamChunks(
		// `source: true` overrides any `source: false` a caller forwarded
		// (e.g. the streamChunks fallback passing getMap options through
		// sourceAndMap) — this helper always consumes the source.
		{ ...options, finalSource: true, source: true },
		(
			chunk,
			generatedLine,
			generatedColumn,
			sourceIndex,
			originalLine,
			originalColumn,
			nameIndex,
		) => {
			if (chunk !== undefined) code += chunk;
			addMapping(
				generatedLine,
				generatedColumn,
				sourceIndex,
				originalLine,
				originalColumn,
				nameIndex,
			);
			if (scopesWriter !== undefined) {
				scopesWriter.add(
					generatedLine,
					generatedColumn,
					sourceIndex,
					originalLine,
				);
			}
		},
		(sourceIndex, source, sourceContent, scopeBindings) => {
			if (scopesWriter !== undefined) {
				scopesWriter.addSource(sourceIndex, scopeBindings);
			}
			while (potentialSources.length < sourceIndex) {
				potentialSources.push(null);
			}
			potentialSources[sourceIndex] = source;
			if (sourceContent !== undefined) {
				while (potentialSourcesContent.length < sourceIndex) {
					potentialSourcesContent.push(null);
				}
				potentialSourcesContent[sourceIndex] = sourceContent;
			}
		},
		(nameIndex, name) => {
			while (potentialNames.length < nameIndex) {
				potentialNames.push(null);
			}
			potentialNames[nameIndex] = name;
		},
	);
	const mappings = mappingsWriter.finish();
	const { source } = generated;
	/** @type {RawSourceMap | null} */
	let map = null;
	if (mappings.length > 0) {
		map = {
			version: 3,
			file: "x",
			mappings,
			// We handle broken sources as `null`, in spec this field should be string, but no information what we should do in such cases if we change type it will be breaking change
			sources: /** @type {string[]} */ (potentialSources),
			sourcesContent:
				potentialSourcesContent.length > 0
					? /** @type {string[]} */ (potentialSourcesContent)
					: undefined,
			names: /** @type {string[]} */ (potentialNames),
		};
		if (scopesWriter !== undefined) {
			scopesWriter.finish(
				map,
				/** @type {number} */ (generated.generatedLine),
				/** @type {number} */ (generated.generatedColumn),
			);
		}
	}
	return { source: source !== undefined ? source : code, map };
};
