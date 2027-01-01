declare const _exports: {
	/** @returns {typeof import("./Source")} Source */
	readonly Source: typeof import("./Source");
	/** @returns {typeof import("./RawSource")} RawSource */
	readonly RawSource: typeof import("./RawSource");
	/** @returns {typeof import("./OriginalSource")} OriginalSource */
	readonly OriginalSource: typeof import("./OriginalSource");
	/** @returns {typeof import("./SourceMapSource")} SourceMapSource */
	readonly SourceMapSource: typeof import("./SourceMapSource");
	/** @returns {typeof import("./CachedSource")} CachedSource */
	readonly CachedSource: typeof import("./CachedSource");
	/** @returns {typeof import("./ConcatSource")} ConcatSource */
	readonly ConcatSource: typeof import("./ConcatSource");
	/** @returns {typeof import("./ReplaceSource")} ReplaceSource */
	readonly ReplaceSource: typeof import("./ReplaceSource");
	/** @returns {typeof import("./PrefixSource")} PrefixSource */
	readonly PrefixSource: typeof import("./PrefixSource");
	/** @returns {typeof import("./SizeOnlySource")} SizeOnlySource */
	readonly SizeOnlySource: typeof import("./SizeOnlySource");
	/** @returns {typeof import("./CompatSource")} CompatSource */
	readonly CompatSource: typeof import("./CompatSource");
	util: {
		/** @returns {typeof import("./helpers/scopes")} scopes */
		readonly scopes: typeof import("./helpers/scopes");
		/** @returns {typeof import("./helpers/sourceMap")} sourceMap */
		readonly sourceMap: typeof import("./helpers/sourceMap");
		/** @returns {typeof import("./helpers/stringBufferUtils")} stringBufferUtils */
		readonly stringBufferUtils: typeof import("./helpers/stringBufferUtils");
	};
};
export = _exports;
type CachedData = import("./CachedSource").CachedData;
type SourceLike = import("./CompatSource").SourceLike;
type ConcatSourceChild = import("./ConcatSource").Child;
type Replacement = InstanceType<typeof import("./ReplaceSource").Replacement>;
type HashLike = import("./Source").HashLike;
type MapOptions = import("./Source").MapOptions;
type RawSourceMap = import("./Source").RawSourceMap;
type SourceAndMap = import("./Source").SourceAndMap;
type SourceValue = import("./Source").SourceValue;
type GeneratedSourceInfo =
	import("./helpers/getGeneratedSourceInfo").GeneratedSourceInfo;
type OnChunk = import("./helpers/streamChunks").OnChunk;
type OnName = import("./helpers/streamChunks").OnName;
type OnSource = import("./helpers/streamChunks").OnSource;
type StreamChunksOptions = import("./helpers/streamChunks").Options;
declare namespace _exports {
	export {
		CachedData,
		SourceLike,
		ConcatSourceChild,
		Replacement,
		HashLike,
		MapOptions,
		RawSourceMap,
		SourceAndMap,
		SourceValue,
		GeneratedSourceInfo,
		OnChunk,
		OnName,
		OnSource,
		StreamChunksOptions,
	};
}
