export = CompatSource;
/** @import { ClearCacheOptions, HashLike, MapOptions, RawSourceMap, SourceAndMap, SourceValue } from "./Source.js" */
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
declare class CompatSource extends Source {
	/**
	 * @param {SourceLike} sourceLike source like
	 * @returns {Source} source
	 */
	static from(sourceLike: SourceLike): Source;
	/**
	 * @param {SourceLike} sourceLike source like
	 */
	constructor(sourceLike: SourceLike);
	/**
	 * @type {SourceLike}
	 */
	_sourceLike: SourceLike;
}
declare namespace CompatSource {
	export { SourceLike };
}
import Source = require("./Source");
type SourceLike = {
	/**
	 * source
	 */
	source: () => Source.SourceValue;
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
	map?:
		((options?: Source.MapOptions) => Source.RawSourceMap | null) | undefined;
	/**
	 * source and map
	 */
	sourceAndMap?:
		((options?: Source.MapOptions) => Source.SourceAndMap) | undefined;
	/**
	 * hash updater
	 */
	updateHash?: ((hash: Source.HashLike) => void) | undefined;
	/**
	 * clear cache
	 */
	clearCache?:
		| ((options?: Source.ClearCacheOptions, visited?: WeakSet<Source>) => void)
		| undefined;
};
