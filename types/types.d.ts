export type Source = import("./Source");
export type MapOptions = {
	/**
	 * need columns?
	 */
	columns?: boolean | undefined;
	/**
	 * is module
	 */
	module?: boolean | undefined;
	/**
	 * emit the `scopes` field from the bindings the sources declare
	 */
	scopes?: boolean | undefined;
};
export type RawSourceMap = {
	/**
	 * version
	 */
	version: number;
	/**
	 * sources
	 */
	sources: string[];
	/**
	 * names
	 */
	names: string[];
	/**
	 * source root
	 */
	sourceRoot?: string | undefined;
	/**
	 * sources content
	 */
	sourcesContent?: string[] | undefined;
	/**
	 * mappings
	 */
	mappings: string;
	/**
	 * file
	 */
	file: string;
	/**
	 * debug id
	 */
	debugId?: string | undefined;
	/**
	 * ignore list
	 */
	ignoreList?: number[] | undefined;
	/**
	 * encoded `scopes` field of the "Scopes" proposal
	 */
	scopes?: string | undefined;
};
export type SourceValue = string | Buffer;
export type SourceAndMap = {
	/**
	 * source
	 */
	source: SourceValue;
	/**
	 * map
	 */
	map: RawSourceMap | null;
};
export type HashLike = {
	/**
	 * make hash update
	 */
	update: (data: string | Buffer, inputEncoding?: string) => HashLike;
	/**
	 * get hash digest
	 */
	digest: (encoding?: string) => string | Buffer;
};
export type ClearCacheOptions = {
	/**
	 * drop cached source maps (default `true`)
	 */
	maps?: boolean | undefined;
	/**
	 * drop cached source/buffer copies (default `true`)
	 */
	source?: boolean | undefined;
	/**
	 * drop the parsed object form of cached source maps on `SourceMapSource` instances (default `false` — re-parsing JSON is significantly more expensive than `toString`). Only takes effect when a serialized form (buffer or string) is also retained, so the data remains recoverable.
	 */
	parsedMap?: boolean | undefined;
};
export type GeneratedSourceInfo = {
	/**
	 * generated line
	 */
	generatedLine?: number | undefined;
	/**
	 * generated column
	 */
	generatedColumn?: number | undefined;
	/**
	 * source
	 */
	source?: string | undefined;
};
export type OnChunk = (
	chunk: string | undefined,
	generatedLine: number,
	generatedColumn: number,
	sourceIndex: number,
	originalLine: number,
	originalColumn: number,
	nameIndex: number,
) => void;
export type ScopeBindings = Map<string, string>;
export type OnSource = (
	sourceIndex: number,
	source: string | null,
	sourceContent: string | undefined,
	scopeBindings?: ScopeBindings,
) => void;
export type OnName = (nameIndex: number, name: string) => void;
export type Options = {
	source?: boolean;
	finalSource?: boolean;
	columns?: boolean;
	scopes?: boolean;
};
export type StreamChunksFunction = (
	options: Options,
	onChunk: OnChunk,
	onSource: OnSource,
	onName: OnName,
) => GeneratedSourceInfo;
export type SourceMaybeWithStreamChunksFunction = Source & {
	streamChunks?: StreamChunksFunction;
};
export type SourceLike = {
	/**
	 * source
	 */
	source: () => SourceValue;
	/**
	 * buffer
	 */
	buffer?: (() => Buffer) | undefined;
	/**
	 * buffers
	 */
	buffers?: (() => Buffer[]) | undefined;
	/**
	 * bytes
	 */
	bytes?: (() => Uint8Array) | undefined;
	/**
	 * list of bytes
	 */
	bytesList?: (() => Uint8Array[]) | undefined;
	/**
	 * size
	 */
	size?: (() => number) | undefined;
	/**
	 * map
	 */
	map?: ((options?: MapOptions) => RawSourceMap | null) | undefined;
	/**
	 * source and map
	 */
	sourceAndMap?: ((options?: MapOptions) => SourceAndMap) | undefined;
	/**
	 * hash updater
	 */
	updateHash?: ((hash: HashLike) => void) | undefined;
	/**
	 * clear cache
	 */
	clearCache?:
		| ((options?: ClearCacheOptions, visited?: WeakSet<Source>) => void)
		| undefined;
};
export type Child = string | Source | SourceLike;
export type BufferedMap = {
	/**
	 * version
	 */
	version: number;
	/**
	 * sources
	 */
	sources: string[];
	/**
	 * name
	 */
	names: string[];
	/**
	 * source root
	 */
	sourceRoot?: string | undefined;
	/**
	 * sources content
	 */
	sourcesContent?: (Buffer | "")[] | undefined;
	/**
	 * mappings
	 */
	mappings?: Buffer | undefined;
	/**
	 * file
	 */
	file: string;
};
export type ScopesReplay = {
	/**
	 * bindings by source index
	 */
	bindings: (ScopeBindings | undefined)[];
	/**
	 * number of names the stream reported
	 */
	names: number;
};
export type BufferEntry = {
	map?: null | RawSourceMap;
	bufferedMap?: null | BufferedMap;
	scopes?: ScopesReplay;
};
export type BufferedMaps = Map<string, BufferEntry>;
export type CachedData = {
	/**
	 * source
	 */
	source?: boolean | undefined;
	/**
	 * buffer
	 */
	buffer: Buffer;
	/**
	 * size
	 */
	size?: number | undefined;
	/**
	 * maps
	 */
	maps: BufferedMaps;
	/**
	 * hash
	 */
	hash?: (string | Buffer)[] | undefined;
};
export type MappingsSerializer = (
	generatedLine: number,
	generatedColumn: number,
	sourceIndex: number,
	originalLine: number,
	originalColumn: number,
	nameIndex: number,
) => string;
export type MappingsWriter = {
	/**
	 * append one mapping
	 */
	add: (
		generatedLine: number,
		generatedColumn: number,
		sourceIndex: number,
		originalLine: number,
		originalColumn: number,
		nameIndex: number,
	) => void;
	/**
	 * materialise the mappings string
	 */
	finish: () => string;
};
export type OnMapping = (
	generatedLine: number,
	generatedColumn: number,
	sourceIndex: number,
	originalLine: number,
	originalColumn: number,
	nameIndex: number,
) => void;
export type OnPotentialToken = (
	start: number,
	end: number,
	newline: boolean,
) => void;
/** @typedef {import("./Source")} Source */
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
/**
 * @typedef {object} GeneratedSourceInfo
 * @property {number=} generatedLine generated line
 * @property {number=} generatedColumn generated column
 * @property {string=} source source
 */
/** @typedef {(chunk: string | undefined, generatedLine: number, generatedColumn: number, sourceIndex: number, originalLine: number, originalColumn: number, nameIndex: number) => void} OnChunk */
/** @typedef {Map<string, string>} ScopeBindings */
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
/**
 * @typedef {object} BufferedMap
 * @property {number} version version
 * @property {string[]} sources sources
 * @property {string[]} names name
 * @property {string=} sourceRoot source root
 * @property {(Buffer | "")[]=} sourcesContent sources content
 * @property {Buffer=} mappings mappings
 * @property {string} file file
 */
/**
 * What replaying an entry streamed for a `scopes` request needs besides its
 * map. The map only keeps the encoded `scopes` field, so `bindings` holds, by
 * source index, the bindings each source reported. The field also appended
 * names to the map, and `names` counts the ones the stream itself reported,
 * so a replay reports the same names a fresh stream would.
 * @typedef {object} ScopesReplay
 * @property {(ScopeBindings | undefined)[]} bindings bindings by source index
 * @property {number} names number of names the stream reported
 */
/**
 * @typedef {{ map?: null | RawSourceMap, bufferedMap?: null | BufferedMap, scopes?: ScopesReplay }} BufferEntry
 */
/** @typedef {Map<string, BufferEntry>} BufferedMaps */
/**
 * @typedef {object} CachedData
 * @property {boolean=} source source
 * @property {Buffer} buffer buffer
 * @property {number=} size size
 * @property {BufferedMaps} maps maps
 * @property {(string | Buffer)[]=} hash hash
 */
/**
 * @callback MappingsSerializer
 * @param {number} generatedLine generated line
 * @param {number} generatedColumn generated column
 * @param {number} sourceIndex source index
 * @param {number} originalLine original line
 * @param {number} originalColumn generated line
 * @param {number} nameIndex generated line
 * @returns {string} result
 */
/**
 * A push-based serializer: `add()` appends one mapping to an internal
 * byte buffer, `finish()` materialises the whole `mappings` string in a
 * single allocation. Compared to the string-returning
 * {@link MappingsSerializer} this avoids every per-mapping intermediate
 * string (each VLQ digit concatenation) plus the caller-side
 * `mappings += str` cons chain — together the dominant allocation site
 * of `map()` / `sourceAndMap()`.
 * @typedef {object} MappingsWriter
 * @property {(generatedLine: number, generatedColumn: number, sourceIndex: number, originalLine: number, originalColumn: number, nameIndex: number) => void} add append one mapping
 * @property {() => string} finish materialise the mappings string
 */
/** @typedef {(generatedLine: number, generatedColumn: number, sourceIndex: number, originalLine: number, originalColumn: number, nameIndex: number) => void} OnMapping */
/**
 * @callback OnPotentialToken
 * @param {number} start start offset (inclusive)
 * @param {number} end end offset (exclusive)
 * @param {boolean} newline whether the token ends with a `\n`
 * @returns {void}
 */
