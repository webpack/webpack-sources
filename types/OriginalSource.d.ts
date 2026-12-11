export = OriginalSource;
/** @import { ClearCacheOptions, HashLike, MapOptions, RawSourceMap, SourceAndMap, SourceValue } from "./Source.js" */
/** @import { GeneratedSourceInfo } from "./helpers/getGeneratedSourceInfo.js" */
/** @import { OnChunk, OnName, OnSource, Options, ScopeBindings } from "./helpers/streamChunks.js" */
declare class OriginalSource extends Source {
	/**
	 * @param {string | Uint8Array} value value
	 * @param {string} name name
	 * @param {ScopeBindings=} scopeBindings what each name this source declares
	 * evaluates to in the generated code, for the map's `scopes` field
	 */
	constructor(
		value: string | Uint8Array,
		name: string,
		scopeBindings?: ScopeBindings | undefined,
	);
	/**
	 * @type {undefined | string}
	 */
	_value: undefined | string;
	/**
	 * @type {undefined | Buffer}
	 */
	_valueAsBuffer: undefined | Buffer;
	/**
	 * @type {string}
	 */
	_name: string;
	/**
	 * @type {undefined | ScopeBindings}
	 */
	_scopeBindings: undefined | ScopeBindings;
	getName(): string;
	_cachedSize: number | undefined;
	/**
	 * @param {Options} options options
	 * @param {OnChunk} onChunk called for each chunk of code
	 * @param {OnSource} onSource called for each source
	 * @param {OnName} _onName called for each name
	 * @returns {GeneratedSourceInfo} generated source info
	 */
	streamChunks(
		options: Options,
		onChunk: OnChunk,
		onSource: OnSource,
		_onName: OnName,
	): getGeneratedSourceInfo.GeneratedSourceInfo;
	bytes: () => Buffer;
	bytesList: () => Buffer[];
}
import Source = require("./Source");
import type { ScopeBindings } from "./helpers/streamChunks.js";
import type { Options } from "./helpers/streamChunks.js";
import type { OnChunk } from "./helpers/streamChunks.js";
import type { OnSource } from "./helpers/streamChunks.js";
import type { OnName } from "./helpers/streamChunks.js";
import getGeneratedSourceInfo = require("./helpers/getGeneratedSourceInfo");
