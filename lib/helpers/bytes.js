/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

/**
 * Byte helpers. webpack-sources accepts any `Uint8Array` (a `Buffer` is one)
 * and never requires `Buffer`, so it runs in browsers without polyfills.
 * Where `Buffer` exists it is used for encoding, byte length and
 * concatenation, as it is faster there; otherwise the standard
 * `TextEncoder` / `TextDecoder` and plain typed-array code are used.
 */

// `TextEncoder` / `TextDecoder` are globals since Node.js 11; on older
// versions they are missing and the helpers below fall back to `Buffer`.
/* eslint-disable n/no-unsupported-features/node-builtins */
const hasBuffer = typeof Buffer !== "undefined";

const textEncoder =
	typeof TextEncoder !== "undefined" ? new TextEncoder() : undefined;

// `ignoreBOM` keeps a leading U+FEFF in the output, matching
// `Buffer#toString("utf8")`; by default `TextDecoder` would strip it.
const textDecoder =
	typeof TextDecoder !== "undefined"
		? new TextDecoder("utf-8", { ignoreBOM: true })
		: undefined;
/* eslint-enable n/no-unsupported-features/node-builtins */

/**
 * The form sources store bytes in: a `Buffer` where it exists (it is fastest
 * in Node.js, and `buffer()` must return one), a plain `Uint8Array`
 * otherwise (e.g. in browsers). Since a `Buffer` is a `Uint8Array`, the
 * stored bytes are returned as is by both `buffer()` and `bytes()`. Hot
 * constructors check `instanceof StoredBytes` to store input without a call.
 * @type {abstract new (...args: never[]) => unknown}
 */
const StoredBytes = hasBuffer ? Buffer : Uint8Array;

/**
 * @param {unknown} value value
 * @returns {value is Uint8Array} true when value is a `Uint8Array` (or `Buffer`)
 */
const isBytes = (value) => value instanceof Uint8Array;

/**
 * Converts bytes to the stored form, without copying: a plain `Uint8Array`
 * becomes a `Buffer` view where `Buffer` exists. Sources call it once, when
 * they store bytes, so the hot accessors return the stored value directly.
 * @param {Uint8Array} bytes bytes
 * @returns {Buffer} bytes in the stored form (typed as `Buffer`, which it is
 * wherever `Buffer` exists)
 */
const toStoredBytes = (bytes) => {
	if (hasBuffer && !(bytes instanceof Buffer)) {
		return Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	}
	return /** @type {Buffer} */ (bytes);
};

/** @type {(str: string) => Uint8Array} */
const encodeUtf8 =
	textEncoder !== undefined
		? (str) => textEncoder.encode(str)
		: (str) => Buffer.from(str, "utf8");

/**
 * Encodes a string to utf8 bytes in the stored form. Where `Buffer` exists it
 * builds the `Buffer` directly: `TextEncoder` has no allocation pool, so it is
 * much slower for small strings.
 * @type {(str: string) => Buffer}
 */
const encodeUtf8Stored = hasBuffer
	? (str) => Buffer.from(str, "utf8")
	: /** @type {(str: string) => Buffer} */ (encodeUtf8);

/**
 * Decodes utf8 bytes. Where `Buffer` exists it decodes with `Buffer`: it is
 * faster than `TextDecoder` for small inputs, and `toString()` without
 * arguments (utf8) skips the encoding lookup. Sources inline the `Buffer`
 * branch on their stored bytes, which are always a `Buffer` there.
 * @type {(bytes: Uint8Array) => string}
 */
const decodeUtf8 =
	hasBuffer || textDecoder === undefined
		? (bytes) =>
				(bytes instanceof Buffer
					? bytes
					: Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength)
				).toString()
		: (bytes) => /** @type {TextDecoder} */ (textDecoder).decode(bytes);

// eslint-disable-next-line no-control-regex
const NON_ASCII = /[^\u0000-\u007F]/;

/**
 * Number of bytes `str` takes as utf8, without encoding it. Lone surrogates
 * count as U+FFFD (3 bytes), as encoding replaces them with it. Used where
 * `Buffer.byteLength` is missing: no standard typed-array API counts utf8
 * bytes without encoding.
 * @param {string} str string
 * @returns {number} utf8 byte length
 */
const countUtf8Bytes = (str) => {
	const len = str.length;
	// Native regex scan: pure ASCII (the common case) is one byte per unit.
	const match = NON_ASCII.exec(str);
	if (match === null) return len;
	let bytes = len;
	for (let i = match.index; i < len; i++) {
		const code = str.charCodeAt(i);
		if (code < 0x80) continue;
		if (code < 0x800) {
			bytes += 1;
		} else if (code >= 0xd800 && code <= 0xdbff && i + 1 < len) {
			const next = str.charCodeAt(i + 1);
			if (next >= 0xdc00 && next <= 0xdfff) {
				// Surrogate pair: 2 units -> 4 bytes.
				bytes += 2;
				i++;
			} else {
				bytes += 2;
			}
		} else {
			bytes += 2;
		}
	}
	return bytes;
};

/** @type {(str: string) => number} */
const utf8ByteLength = hasBuffer
	? (str) => Buffer.byteLength(str, "utf8")
	: countUtf8Bytes;

/**
 * @param {Uint8Array[]} list list of bytes
 * @returns {Uint8Array} all bytes joined into a new array (always a copy,
 * like `Buffer.concat`)
 */
const concatBytes = (list) => {
	const count = list.length;
	let length = 0;
	for (let i = 0; i < count; i++) length += list[i].length;
	const result = new Uint8Array(length);
	let offset = 0;
	for (let i = 0; i < count; i++) {
		const item = list[i];
		result.set(item, offset);
		offset += item.length;
	}
	return result;
};

/**
 * Joins bytes into a new array in the stored form. Where `Buffer` exists
 * `Buffer.concat` builds it directly, skipping the zero-fill of a fresh
 * `Uint8Array`.
 * @type {(list: Uint8Array[]) => Buffer}
 */
const concatBytesStored = hasBuffer
	? (list) => Buffer.concat(list)
	: /** @type {(list: Uint8Array[]) => Buffer} */ (concatBytes);

/**
 * @param {Uint8Array} a bytes
 * @param {Uint8Array} b bytes
 * @returns {boolean} true when both hold the same bytes
 */
const equalBytes = (a, b) => {
	if (a === b) return true;
	const len = a.length;
	if (len !== b.length) return false;
	for (let i = 0; i < len; i++) {
		if (a[i] !== b[i]) return false;
	}
	return true;
};

module.exports = {
	StoredBytes,
	concatBytes,
	concatBytesStored,
	countUtf8Bytes,
	decodeUtf8,
	encodeUtf8,
	encodeUtf8Stored,
	equalBytes,
	hasBuffer,
	isBytes,
	toStoredBytes,
	utf8ByteLength,
};
