/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

// The entry file re-exports these types for the public typings
// (`types/index.d.ts`). An `@import` tag only brings a type into scope and
// does not export it, so they have to stay `@typedef`s here.
/* eslint-disable webpack/prefer-import-tag */
/** @typedef {import("./CachedSource").CachedData} CachedData */
/** @typedef {import("./CompatSource").SourceLike} SourceLike */
/** @typedef {import("./ConcatSource").Child} ConcatSourceChild */
/** @typedef {InstanceType<typeof import("./ReplaceSource").Replacement>} Replacement */
/** @typedef {import("./Source").HashLike} HashLike */
/** @typedef {import("./Source").MapOptions} MapOptions */
/** @typedef {import("./Source").RawSourceMap} RawSourceMap */
/** @typedef {import("./Source").SourceAndMap} SourceAndMap */
/** @typedef {import("./Source").SourceValue} SourceValue */
/** @typedef {import("./helpers/getGeneratedSourceInfo").GeneratedSourceInfo} GeneratedSourceInfo */
/** @typedef {import("./helpers/streamChunks").OnChunk} OnChunk */
/** @typedef {import("./helpers/streamChunks").OnName} OnName */
/** @typedef {import("./helpers/streamChunks").OnSource} OnSource */
/** @typedef {import("./helpers/streamChunks").Options} StreamChunksOptions */
/* eslint-enable webpack/prefer-import-tag */

/**
 * @template T
 * @param {() => T} fn memorized function
 * @returns {() => T} new function
 */
const memoize = (fn) => {
	let cache = false;
	/** @type {T | undefined} */
	let result;
	return () => {
		if (cache) {
			return /** @type {T} */ (result);
		}

		result = fn();
		cache = true;
		// Allow to clean up memory for fn
		// and all dependent resources
		/** @type {(() => T) | undefined} */
		(fn) = undefined;
		return /** @type {T} */ (result);
	};
};

/**
 * @template A
 * @template B
 * @param {A} obj input a
 * @param {B} exports input b
 * @returns {A & B} merged
 */
const mergeExports = (obj, exports) => {
	const descriptors = Object.getOwnPropertyDescriptors(exports);
	for (const name of Object.keys(descriptors)) {
		const descriptor = descriptors[name];
		if (descriptor.get) {
			const fn = descriptor.get;
			Object.defineProperty(obj, name, {
				configurable: false,
				enumerable: true,
				get: memoize(fn),
			});
		} else if (typeof descriptor.value === "object") {
			Object.defineProperty(obj, name, {
				configurable: false,
				enumerable: true,
				writable: false,
				value: mergeExports({}, descriptor.value),
			});
		} else {
			throw new Error(
				"Exposed values must be either a getter or an nested object",
			);
		}
	}
	return /** @type {A & B} */ (Object.freeze(obj));
};

module.exports = mergeExports(
	{},
	{
		/** @returns {typeof import("./Source")} Source */
		get Source() {
			return require("./Source");
		},
		/** @returns {typeof import("./RawSource")} RawSource */
		get RawSource() {
			return require("./RawSource");
		},
		/** @returns {typeof import("./OriginalSource")} OriginalSource */
		get OriginalSource() {
			return require("./OriginalSource");
		},
		/** @returns {typeof import("./SourceMapSource")} SourceMapSource */
		get SourceMapSource() {
			return require("./SourceMapSource");
		},
		/** @returns {typeof import("./CachedSource")} CachedSource */
		get CachedSource() {
			return require("./CachedSource");
		},
		/** @returns {typeof import("./ConcatSource")} ConcatSource */
		get ConcatSource() {
			return require("./ConcatSource");
		},
		/** @returns {typeof import("./ReplaceSource")} ReplaceSource */
		get ReplaceSource() {
			return require("./ReplaceSource");
		},
		/** @returns {typeof import("./PrefixSource")} PrefixSource */
		get PrefixSource() {
			return require("./PrefixSource");
		},
		/** @returns {typeof import("./SizeOnlySource")} SizeOnlySource */
		get SizeOnlySource() {
			return require("./SizeOnlySource");
		},
		/** @returns {typeof import("./CompatSource")} CompatSource */
		get CompatSource() {
			return require("./CompatSource");
		},
		util: {
			/** @returns {typeof import("./helpers/scopes")} scopes */
			get scopes() {
				return require("./helpers/scopes");
			},
			/** @returns {typeof import("./helpers/sourceMap")} sourceMap */
			get sourceMap() {
				return require("./helpers/sourceMap");
			},
			/** @returns {typeof import("./helpers/stringBufferUtils")} stringBufferUtils */
			get stringBufferUtils() {
				return require("./helpers/stringBufferUtils");
			},
		},
	},
);
