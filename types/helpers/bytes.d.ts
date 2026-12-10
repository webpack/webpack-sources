/**
 * The form sources store bytes in: a `Buffer` where it exists (it is fastest
 * in Node.js, and `buffer()` must return one), a plain `Uint8Array`
 * otherwise (e.g. in browsers). Since a `Buffer` is a `Uint8Array`, the
 * stored bytes are returned as is by both `buffer()` and `bytes()`. Hot
 * constructors check `instanceof StoredBytes` to store input without a call.
 * @type {abstract new (...args: never[]) => unknown}
 */
export const StoredBytes: abstract new (...args: never[]) => unknown;
/**
 * @param {Uint8Array[]} list list of bytes
 * @returns {Uint8Array} all bytes joined into a new array (always a copy,
 * like `Buffer.concat`)
 */
export function concatBytes(list: Uint8Array[]): Uint8Array;
/**
 * Joins bytes into a new array in the stored form. Where `Buffer` exists
 * `Buffer.concat` builds it directly, skipping the zero-fill of a fresh
 * `Uint8Array`.
 * @type {(list: Uint8Array[]) => Buffer}
 */
export const concatBytesStored: (list: Uint8Array[]) => Buffer;
/**
 * Number of bytes `str` takes as utf8, without encoding it. Lone surrogates
 * count as U+FFFD (3 bytes), as encoding replaces them with it. Used where
 * `Buffer.byteLength` is missing: no standard typed-array API counts utf8
 * bytes without encoding.
 * @param {string} str string
 * @returns {number} utf8 byte length
 */
export function countUtf8Bytes(str: string): number;
/**
 * Decodes utf8 bytes. Where `Buffer` exists it decodes with `Buffer`: it is
 * faster than `TextDecoder` for small inputs, and `toString()` without
 * arguments (utf8) skips the encoding lookup. Sources inline the `Buffer`
 * branch on their stored bytes, which are always a `Buffer` there.
 * @type {(bytes: Uint8Array) => string}
 */
export const decodeUtf8: (bytes: Uint8Array) => string;
/** @type {(str: string) => Uint8Array} */
export const encodeUtf8: (str: string) => Uint8Array;
/**
 * Encodes a string to utf8 bytes in the stored form. Where `Buffer` exists it
 * builds the `Buffer` directly: `TextEncoder` has no allocation pool, so it is
 * much slower for small strings.
 * @type {(str: string) => Buffer}
 */
export const encodeUtf8Stored: (str: string) => Buffer;
/**
 * @param {Uint8Array} a bytes
 * @param {Uint8Array} b bytes
 * @returns {boolean} true when both hold the same bytes
 */
export function equalBytes(a: Uint8Array, b: Uint8Array): boolean;
/**
 * Byte helpers. webpack-sources accepts any `Uint8Array` (a `Buffer` is one)
 * and never requires `Buffer`, so it runs in browsers without polyfills.
 * Where `Buffer` exists it is used for encoding, byte length and
 * concatenation, as it is faster there; otherwise the standard
 * `TextEncoder` / `TextDecoder` and plain typed-array code are used.
 */
export const hasBuffer: boolean;
/**
 * @param {unknown} value value
 * @returns {value is Uint8Array} true when value is a `Uint8Array` (or `Buffer`)
 */
export function isBytes(value: unknown): value is Uint8Array;
/**
 * Converts bytes to the stored form, without copying: a plain `Uint8Array`
 * becomes a `Buffer` view where `Buffer` exists. Sources call it once, when
 * they store bytes, so the hot accessors return the stored value directly.
 * @param {Uint8Array} bytes bytes
 * @returns {Buffer} bytes in the stored form (typed as `Buffer`, which it is
 * wherever `Buffer` exists)
 */
export function toStoredBytes(bytes: Uint8Array): Buffer;
/** @type {(str: string) => number} */
export const utf8ByteLength: (str: string) => number;
