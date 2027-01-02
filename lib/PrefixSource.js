/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const RawSource = require("./RawSource");
const Source = require("./Source");
const { decodeUtf8 } = require("./helpers/bytes");
const { getMap, getSourceAndMap } = require("./helpers/getFromStreamChunks");
const streamChunks = require("./helpers/streamChunks");
const streamChunksOfRawSource = require("./helpers/streamChunksOfRawSource");

/** @import { GeneratedSourceInfo, HashLike, OnChunk, OnName, OnSource, Options } from "./helpers/getFromStreamChunks.js" */
/** @import { MapOptions, RawSourceMap, SourceAndMap, SourceValue } from "./helpers/sourceMap.js" */
/** @import { ClearCacheOptions } from "./helpers/stringBufferUtils.js" */

// `/\n/g` (no lookahead) lets V8's regex compiler take its
// literal-character fast path; the previous `/\n(?=.|\s)/g` form
// disabled it. Output stays identical because `buildPrefixed` strips
// the spurious trailing prefix when the input ended with a newline.
const NEWLINE_REGEX = /\n/g;

/**
 * Prepend `prefix` and insert `prefix` after every newline that has
 * content following — the original `/\n(?=.|\s)/g` semantics, but
 * implemented as a fast-path regex + tail-strip.
 * @param {string} prefix prefix
 * @param {string} node underlying source string
 * @returns {string} prefixed string
 */
const buildPrefixed = (prefix, node) => {
	if (prefix.length === 0) return node;
	const replacement = `\n${prefix}`;
	// `$` is special in a replacement string (e.g. `$&`), but not in the result
	// of a function. The string is faster, so use it when there is no `$`.
	const replaced = node.replace(
		NEWLINE_REGEX,
		/** @type {string} */
		(prefix.includes("$") ? () => replacement : replacement),
	);
	const len = node.length;
	// `/\n/g` matches the trailing newline too, so the replace appended
	// a spurious prefix at the end. Trim it.
	if (len > 0 && node.charCodeAt(len - 1) === 10) {
		return prefix + replaced.slice(0, replaced.length - prefix.length);
	}
	return prefix + replaced;
};

/** @extends {Source<Buffer>} */
class PrefixSource extends Source {
	/**
	 * @param {string} prefix prefix
	 * @param {string | Uint8Array | Source} source source
	 */
	constructor(prefix, source) {
		super();
		/**
		 * @type {string}
		 */
		this._prefix = prefix;
		/**
		 * @type {Source}
		 */
		this._source =
			typeof source === "string" || source instanceof Uint8Array
				? new RawSource(source, true)
				: source;
	}

	getPrefix() {
		return this._prefix;
	}

	/**
	 * @returns {Source} original source
	 */
	original() {
		return this._source;
	}

	/**
	 * @returns {SourceValue} source
	 */
	source() {
		const value = this._source.source();
		// An empty prefix leaves the child untouched, bytes included.
		if (this._prefix.length === 0) return value;
		return buildPrefixed(
			this._prefix,
			typeof value === "string" ? value : decodeUtf8(value),
		);
	}

	// buffer() / buffers() / size() inherit from Source.prototype.
	// Source.buffer() utf8-encodes this.source() in one go — cheaper
	// in CodSpeed instruction count than any safe override we tried
	// (caching is unsafe with mutable child; a JS-side splice loop
	// regressed ~5x in instruction count). Speeding up source() via the
	// simpler regex above lifts buffer(), buffers(), size(), and any
	// other `this.source()`-using path with no override needed.

	/**
	 * @param {MapOptions=} options map options
	 * @returns {RawSourceMap | null} map
	 */
	map(options) {
		return getMap(this, options);
	}

	/**
	 * @param {MapOptions=} options map options
	 * @returns {SourceAndMap} source and map
	 */
	sourceAndMap(options) {
		return getSourceAndMap(this, options);
	}

	/**
	 * @param {Options} options options
	 * @param {OnChunk} onChunk called for each chunk of code
	 * @param {OnSource} onSource called for each source
	 * @param {OnName} onName called for each name
	 * @returns {GeneratedSourceInfo} generated source info
	 */
	streamChunks(options, onChunk, onSource, onName) {
		const prefix = this._prefix;
		const prefixOffset = prefix.length;
		const linesOnly = Boolean(options && options.columns === false);
		const { generatedLine, generatedColumn, source } = streamChunks(
			this._source,
			options,
			(
				chunk,
				generatedLine,
				generatedColumn,
				sourceIndex,
				originalLine,
				originalColumn,
				nameIndex,
			) => {
				if (generatedColumn !== 0) {
					// In the middle of the line, we just adject the column
					generatedColumn += prefixOffset;
				} else if (chunk !== undefined) {
					// At the start of the line, when we have source content
					// add the prefix as generated mapping
					// (in lines only mode we just add it to the original mapping
					// for performance reasons)
					if (linesOnly || sourceIndex < 0) {
						chunk = prefix + chunk;
					} else if (prefixOffset > 0) {
						onChunk(prefix, generatedLine, generatedColumn, -1, -1, -1, -1);
						generatedColumn += prefixOffset;
					}
				} else if (!linesOnly) {
					// Without source content, we only need to adject the column info
					// expect in lines only mode where prefix is added to original mapping
					generatedColumn += prefixOffset;
				}
				onChunk(
					chunk,
					generatedLine,
					generatedColumn,
					sourceIndex,
					originalLine,
					originalColumn,
					nameIndex,
				);
			},
			onSource,
			onName,
		);
		if (generatedLine === 1 && generatedColumn === 0 && prefixOffset > 0) {
			// The child is empty, so no chunk carried the prefix, which
			// `source()` still returns.
			return streamChunksOfRawSource(
				prefix,
				onChunk,
				onSource,
				onName,
				source !== undefined,
			);
		}
		return {
			generatedLine,
			generatedColumn:
				generatedColumn === 0
					? 0
					: prefixOffset + /** @type {number} */ (generatedColumn),
			source:
				source === undefined || prefix.length === 0
					? source
					: buildPrefixed(
							prefix,
							// The streamChunks fallback hands back a child's bytes unchanged
							typeof source === "string"
								? source
								: decodeUtf8(/** @type {Uint8Array} */ (source)),
						),
		};
	}

	/**
	 * @param {HashLike} hash hash
	 * @returns {void}
	 */
	updateHash(hash) {
		hash.update("PrefixSource");
		this._source.updateHash(hash);
		hash.update(this._prefix);
	}

	/**
	 * Release cached data held by this source. clearCache is a memory
	 * hint: it never affects correctness or output, only how expensive
	 * the next read is. Subclasses override; the base is a no-op so
	 * every Source supports the call. Composite sources always recurse
	 * into wrapped sources. When the same child is reachable via several
	 * parents (e.g. modules shared across webpack chunks), pass a shared
	 * `visited` WeakSet so each subtree is walked at most once.
	 * Not safe to call concurrently with source/map/sourceAndMap/
	 * streamChunks/updateHash on the same instance.
	 * @param {ClearCacheOptions=} options selectors
	 * @param {WeakSet<Source>=} visited de-duplication set shared across calls
	 * @returns {void}
	 */
	clearCache(options, visited) {
		if (visited !== undefined && visited.has(this)) return;
		let v = visited;
		if (v === undefined) v = new WeakSet();
		v.add(this);
		this._source.clearCache(options, v);
	}
}

// The typed-array API is the very same function as its Buffer twin (the
// stored Buffer is a Uint8Array), so it costs no extra call. A subclass that
// overrides buffer() / buffers() must override bytes() / bytesList() too.
PrefixSource.prototype.bytes = PrefixSource.prototype.buffer;
PrefixSource.prototype.bytesList = PrefixSource.prototype.buffers;

module.exports = PrefixSource;
