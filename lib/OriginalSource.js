/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const Source = require("./Source");
const {
	StoredBytes,
	decodeUtf8,
	encodeUtf8Stored,
	hasBuffer,
	toStoredBytes,
	utf8ByteLength,
} = require("./helpers/bytes");
const { getMap, getSourceAndMap } = require("./helpers/getFromStreamChunks");
const getGeneratedSourceInfo = require("./helpers/getGeneratedSourceInfo");
const { eachPotentialToken } = require("./helpers/splitIntoPotentialTokens");
const {
	isDualStringBufferCachingEnabled,
} = require("./helpers/stringBufferUtils");

/** @typedef {import("./Source").ClearCacheOptions} ClearCacheOptions */
/** @typedef {import("./Source").HashLike} HashLike */
/** @typedef {import("./Source").MapOptions} MapOptions */
/** @typedef {import("./Source").RawSourceMap} RawSourceMap */
/** @typedef {import("./Source").SourceAndMap} SourceAndMap */
/** @typedef {import("./Source").SourceValue} SourceValue */
/** @typedef {import("./helpers/getGeneratedSourceInfo").GeneratedSourceInfo} GeneratedSourceInfo */
/** @typedef {import("./helpers/streamChunks").OnChunk} OnChunk */
/** @typedef {import("./helpers/streamChunks").OnName} OnName */
/** @typedef {import("./helpers/streamChunks").OnSource} OnSource */
/** @typedef {import("./helpers/streamChunks").Options} Options */
/** @typedef {import("./helpers/streamChunks").ScopeBindings} ScopeBindings */

class OriginalSource extends Source {
	/**
	 * @param {string | Uint8Array} value value
	 * @param {string} name name
	 * @param {ScopeBindings=} scopeBindings what each name this source declares
	 * evaluates to in the generated code, for the map's `scopes` field
	 */
	constructor(value, name, scopeBindings) {
		super();

		const isString = typeof value === "string";

		/**
		 * @type {undefined | string}
		 */
		this._value = isString ? value : undefined;
		/**
		 * @type {undefined | Buffer}
		 */
		this._valueAsBuffer = isString
			? undefined
			: value instanceof StoredBytes
				? /** @type {Buffer} */ (value)
				: value instanceof Uint8Array
					? toStoredBytes(value)
					: undefined;
		/**
		 * @type {string}
		 */
		this._name = name;
		/**
		 * @type {undefined | ScopeBindings}
		 */
		this._scopeBindings = scopeBindings;
	}

	getName() {
		return this._name;
	}

	/**
	 * @returns {SourceValue} source
	 */
	source() {
		if (this._value === undefined) {
			const buffer = /** @type {Buffer} */ (this._valueAsBuffer);
			const value = hasBuffer ? buffer.toString() : decodeUtf8(buffer);
			if (isDualStringBufferCachingEnabled()) {
				this._value = value;
			}
			return value;
		}
		return this._value;
	}

	/**
	 * @returns {Buffer} buffer
	 */
	buffer() {
		if (this._valueAsBuffer === undefined) {
			const str = /** @type {string} */ (this._value);
			const value = hasBuffer
				? Buffer.from(str, "utf8")
				: encodeUtf8Stored(str);
			if (isDualStringBufferCachingEnabled()) {
				this._valueAsBuffer = value;
			}
			return value;
		}
		return this._valueAsBuffer;
	}

	/**
	 * @returns {number} size
	 */
	size() {
		if (this._cachedSize !== undefined) return this._cachedSize;
		if (this._valueAsBuffer !== undefined) {
			return (this._cachedSize = this._valueAsBuffer.length);
		}
		const str = /** @type {string} */ (this._value);
		return (this._cachedSize = hasBuffer
			? Buffer.byteLength(str, "utf8")
			: utf8ByteLength(str));
	}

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
	 * @param {OnName} _onName called for each name
	 * @returns {GeneratedSourceInfo} generated source info
	 */
	streamChunks(options, onChunk, onSource, _onName) {
		if (this._value === undefined) {
			const buffer = /** @type {Buffer} */ (this._valueAsBuffer);
			this._value = hasBuffer ? buffer.toString() : decodeUtf8(buffer);
		}
		onSource(0, this._name, this._value, this._scopeBindings);
		const finalSource = Boolean(options && options.finalSource);
		if (!options || options.columns !== false) {
			// With column info we need to walk every potential token. The
			// scan is streamed by offset (see `eachPotentialToken`) so we
			// only allocate a chunk substring when one is actually emitted —
			// and `map()` / `sourceAndMap()` set `finalSource`, in which case
			// the chunk is dropped and no substring is allocated at all.
			const value = this._value;
			let line = 1;
			let column = 0;
			eachPotentialToken(value, (start, end, newline) => {
				const length = end - start;
				if (newline && length === 1) {
					if (!finalSource) onChunk("\n", line, column, -1, -1, -1, -1);
				} else {
					const chunk = finalSource ? undefined : value.slice(start, end);
					onChunk(chunk, line, column, 0, line, column, -1);
				}
				if (newline) {
					line++;
					column = 0;
				} else {
					column += length;
				}
			});
			return {
				generatedLine: line,
				generatedColumn: column,
				source: finalSource ? value : undefined,
			};
		} else if (finalSource) {
			// Without column info and with final source we only
			// need meta info to generate mapping
			const result = getGeneratedSourceInfo(this._value);
			const { generatedLine, generatedColumn } = result;
			if (generatedColumn === 0) {
				for (
					let line = 1;
					line < /** @type {number} */ (generatedLine);
					line++
				) {
					onChunk(undefined, line, 0, 0, line, 0, -1);
				}
			} else {
				for (
					let line = 1;
					line <= /** @type {number} */ (generatedLine);
					line++
				) {
					onChunk(undefined, line, 0, 0, line, 0, -1);
				}
			}
			return result;
		}
		// Without column info, but also without final source.
		// We only get here when (options.columns === false && !finalSource),
		// so the source field is always undefined and the chunk arg is always
		// the line text. Single-pass scan over newlines avoids the
		// splitIntoLines array allocation.
		const value = this._value;
		const len = value.length;
		if (len === 0) {
			return { generatedLine: 1, generatedColumn: 0, source: undefined };
		}
		let line = 1;
		let i = 0;
		while (i < len) {
			const n = value.indexOf("\n", i);
			if (n === -1) {
				const lastLine = i === 0 ? value : value.slice(i);
				onChunk(lastLine, line, 0, 0, line, 0, -1);
				return {
					generatedLine: line,
					generatedColumn: lastLine.length,
					source: undefined,
				};
			}
			const chunk = n === i ? "\n" : value.slice(i, n + 1);
			onChunk(chunk, line, 0, 0, line, 0, -1);
			line++;
			i = n + 1;
		}
		// Source ended with a newline.
		return { generatedLine: line, generatedColumn: 0, source: undefined };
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
		if (visited !== undefined) {
			if (visited.has(this)) return;
			visited.add(this);
		}
		if (options !== undefined && options.source === false) return;
		if (this._value !== undefined && this._valueAsBuffer !== undefined) {
			// When both forms are cached, drop the string (UTF-16 in V8 is
			// ~2 bytes/char) and keep the more compact buffer. source() will
			// rehydrate the string on demand.
			this._value = undefined;
		}
	}

	/**
	 * @param {HashLike} hash hash
	 * @returns {void}
	 */
	updateHash(hash) {
		hash.update("OriginalSource");
		// Same as RawSource: utf8 is what `buffer()` would have encoded to,
		// and one of the two forms is always set.
		if (this._valueAsBuffer === undefined) {
			hash.update(/** @type {string} */ (this._value));
		} else {
			hash.update(this._valueAsBuffer);
		}
		hash.update(this._name || "");
	}
}

// The typed-array API is the very same function as its Buffer twin (the
// stored Buffer is a Uint8Array), so it costs no extra call. A subclass that
// overrides buffer() / buffers() must override bytes() / bytesList() too.
OriginalSource.prototype.bytes = OriginalSource.prototype.buffer;
OriginalSource.prototype.bytesList = OriginalSource.prototype.buffers;

module.exports = OriginalSource;
