/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const {
	StoredBytes,
	encodeUtf8Stored,
	hasBuffer,
	toStoredBytes,
} = require("./helpers/bytes");

/**
 * @typedef {object} MapOptions
 * @property {boolean=} columns need columns?
 * @property {boolean=} module is module
 * @property {boolean=} scopes emit the `scopes` field from the bindings the sources declare
 */

/**
 * @typedef {object} RawSourceMap
 * @property {number} version version
 * @property {string[]} sources sources
 * @property {string[]} names names
 * @property {string=} sourceRoot source root
 * @property {string[]=} sourcesContent sources content
 * @property {string} mappings mappings
 * @property {string} file file
 * @property {string=} debugId debug id
 * @property {number[]=} ignoreList ignore list
 * @property {string=} scopes encoded `scopes` field of the "Scopes" proposal
 */

/** @typedef {string | Buffer} SourceValue */

/**
 * @typedef {object} SourceAndMap
 * @property {SourceValue} source source
 * @property {RawSourceMap | null} map map
 */

/**
 * @typedef {object} HashLike
 * @property {(data: string | Buffer, inputEncoding?: string) => HashLike} update make hash update
 * @property {(encoding?: string) => string | Buffer} digest get hash digest
 */

/**
 * @typedef {object} ClearCacheOptions
 * @property {boolean=} maps drop cached source maps (default `true`)
 * @property {boolean=} source drop cached source/buffer copies (default `true`)
 * @property {boolean=} parsedMap drop the parsed object form of cached source maps on `SourceMapSource` instances (default `false` — re-parsing JSON is significantly more expensive than `toString`). Only takes effect when a serialized form (buffer or string) is also retained, so the data remains recoverable.
 */

class Source {
	/**
	 * @returns {SourceValue} source
	 */
	source() {
		throw new Error("Abstract");
	}

	/**
	 * The represented code as utf8 bytes, as a Node.js `Buffer` (a plain
	 * `Uint8Array` where `Buffer` does not exist, e.g. in browsers).
	 * Prefer {@link Source#bytes} in new code.
	 * @returns {Buffer} buffer
	 */
	buffer() {
		const source = this.source();
		if (typeof source !== "string") {
			return source instanceof StoredBytes ? source : toStoredBytes(source);
		}
		return hasBuffer ? Buffer.from(source, "utf8") : encodeUtf8Stored(source);
	}

	/**
	 * @returns {Buffer[]} buffers
	 */
	buffers() {
		return [this.buffer()];
	}

	/**
	 * The represented code as utf8 bytes. Unlike {@link Source#buffer}, the
	 * contract is a `Uint8Array`, so nothing may rely on `Buffer` methods. In
	 * Node.js the result is the same `Buffer` object `buffer()` returns (a
	 * `Buffer` is a `Uint8Array`), so it costs nothing extra.
	 *
	 * The built-in sources use the very same function for `bytes` and
	 * `buffer` (and for `bytesList` and `buffers`), so a subclass of one of
	 * them that overrides `buffer()` / `buffers()` must override `bytes()` /
	 * `bytesList()` too. This base implementation delegates, so direct
	 * subclasses of `Source` get them for free.
	 * @returns {Uint8Array} bytes
	 */
	bytes() {
		return this.buffer();
	}

	/**
	 * Like {@link Source#bytes}, but as a list of chunks, which avoids joining
	 * the children of composite sources (see {@link Source#buffers}).
	 * @returns {Uint8Array[]} list of bytes
	 */
	bytesList() {
		return this.buffers();
	}

	/**
	 * @returns {number} size
	 */
	size() {
		return this.buffer().length;
	}

	/**
	 * @param {MapOptions=} options map options
	 * @returns {RawSourceMap | null} map
	 */
	// eslint-disable-next-line no-unused-vars
	map(options) {
		return null;
	}

	/**
	 * @param {MapOptions=} options map options
	 * @returns {SourceAndMap} source and map
	 */
	sourceAndMap(options) {
		return {
			source: this.source(),
			map: this.map(options),
		};
	}

	/**
	 * @param {HashLike} hash hash
	 * @returns {void}
	 */
	// eslint-disable-next-line no-unused-vars
	updateHash(hash) {
		throw new Error("Abstract");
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
	// eslint-disable-next-line no-unused-vars
	clearCache(options, visited) {}
}

module.exports = Source;
