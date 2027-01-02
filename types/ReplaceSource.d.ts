export = ReplaceSource;
import Source = require("./Source");
import type {
	GeneratedSourceInfo,
	HashLike,
	OnChunk,
	OnName,
	OnSource,
	Options,
} from "./helpers/getFromStreamChunks.js";
import type {
	MapOptions,
	RawSourceMap,
	SourceAndMap,
	SourceValue,
} from "./helpers/sourceMap.js";
import type { ClearCacheOptions } from "./helpers/stringBufferUtils.js";
declare class Replacement {
	start: number;
	end: number;
	content: string;
	name: string | undefined;
	index: number | undefined;
	/**
	 * @param {number} start start
	 * @param {number} end end
	 * @param {string} content content
	 * @param {string=} name name
	 */
	constructor(
		start: number,
		end: number,
		content: string,
		name?: string | undefined,
	);
}
/** @extends {Source<Buffer>} */
declare class ReplaceSource extends Source<Buffer> {
	/**
	 * @type {Source}
	 */
	_source: Source;
	/**
	 * @type {string | undefined}
	 */
	_name: string | undefined;
	/** @type {Replacement[]} */
	_replacements: Replacement[];
	/**
	 * @type {boolean}
	 */
	_isSorted: boolean;
	/**
	 * @param {Source} source source
	 * @param {string=} name name
	 */
	constructor(source: Source, name?: string | undefined);
	getName(): string | undefined;
	getReplacements(): Replacement[];
	/**
	 * @param {number} start start
	 * @param {number} end end
	 * @param {string} newValue new value
	 * @param {string=} name name
	 * @returns {void}
	 */
	replace(
		start: number,
		end: number,
		newValue: string,
		name?: string | undefined,
	): void;
	/**
	 * @param {number} pos pos
	 * @param {string} newValue new value
	 * @param {string=} name name
	 * @returns {void}
	 */
	insert(pos: number, newValue: string, name?: string | undefined): void;
	/**
	 * @returns {SourceValue} source
	 */
	source(): SourceValue;
	/**
	 * @returns {Buffer} buffer
	 */
	buffer(): Buffer;
	/**
	 * @returns {Buffer[]} buffers
	 */
	buffers(): Buffer[];
	/**
	 * @param {MapOptions=} options map options
	 * @returns {RawSourceMap | null} map
	 */
	map(options?: MapOptions | undefined): RawSourceMap | null;
	/**
	 * @param {MapOptions=} options map options
	 * @returns {SourceAndMap} source and map
	 */
	sourceAndMap(options?: MapOptions | undefined): SourceAndMap;
	/**
	 * @returns {Source} original source
	 */
	original(): Source;
	_sortReplacements(): void;
	/**
	 * @param {Options} options options
	 * @param {OnChunk} onChunk called for each chunk of code
	 * @param {OnSource} onSource called for each source
	 * @param {OnName} onName called for each name
	 * @returns {GeneratedSourceInfo} generated source info
	 */
	streamChunks(
		options: Options,
		onChunk: OnChunk,
		onSource: OnSource,
		onName: OnName,
	): GeneratedSourceInfo;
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
	clearCache(
		options?: ClearCacheOptions | undefined,
		visited?: WeakSet<Source> | undefined,
	): void;
	/**
	 * @param {HashLike} hash hash
	 * @returns {void}
	 */
	updateHash(hash: HashLike): void;
}
declare namespace ReplaceSource {
	export { Replacement };
}
