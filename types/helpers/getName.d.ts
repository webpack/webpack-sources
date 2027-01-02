export = getName;
import type { RawSourceMap } from "./sourceMap.js";
/** @import { RawSourceMap } from "./sourceMap.js" */
/**
 * @param {RawSourceMap} sourceMap source map
 * @param {number} index index
 * @returns {string | undefined | null} name
 */
declare const getName: (
	sourceMap: RawSourceMap,
	index: number,
) => string | undefined | null;
