declare const _exports: {
	StoredBytes: abstract new (...args: never[]) => unknown;
	concatBytes: typeof concatBytes;
	concatBytesStored: (list: Uint8Array[]) => Buffer;
	countUtf8Bytes: typeof countUtf8Bytes;
	decodeUtf8: (bytes: Uint8Array) => string;
	encodeUtf8: (str: string) => Uint8Array;
	encodeUtf8Stored: (str: string) => Buffer;
	equalBytes: typeof equalBytes;
	hasBuffer: boolean;
	isBytes: typeof isBytes;
	toStoredBytes: typeof toStoredBytes;
	utf8ByteLength: (str: string) => number;
};
export = _exports;
/**
 * @param {unknown} value value
 * @returns {value is Uint8Array} true when value is a `Uint8Array` (or `Buffer`)
 */
declare const isBytes: (value: unknown) => value is Uint8Array;
/**
 * Converts bytes to the stored form, without copying: a plain `Uint8Array`
 * becomes a `Buffer` view where `Buffer` exists. Sources call it once, when
 * they store bytes, so the hot accessors return the stored value directly.
 * @param {Uint8Array} bytes bytes
 * @returns {Buffer} bytes in the stored form (typed as `Buffer`, which it is
 * wherever `Buffer` exists)
 */
declare const toStoredBytes: (bytes: Uint8Array) => Buffer;
/**
 * Number of bytes `str` takes as utf8, without encoding it. Lone surrogates
 * count as U+FFFD (3 bytes), as encoding replaces them with it. Used where
 * `Buffer.byteLength` is missing: no standard typed-array API counts utf8
 * bytes without encoding.
 * @param {string} str string
 * @returns {number} utf8 byte length
 */
declare const countUtf8Bytes: (str: string) => number;
/**
 * @param {Uint8Array[]} list list of bytes
 * @returns {Uint8Array} all bytes joined into a new array (always a copy,
 * like `Buffer.concat`)
 */
declare const concatBytes: (list: Uint8Array[]) => Uint8Array;
/**
 * @param {Uint8Array} a bytes
 * @param {Uint8Array} b bytes
 * @returns {boolean} true when both hold the same bytes
 */
declare const equalBytes: (a: Uint8Array, b: Uint8Array) => boolean;
