export = getSource;
import type { RawSourceMap } from "./sourceMap.js";
/** @import { RawSourceMap } from "./sourceMap.js" */
/**
 * @param {RawSourceMap} sourceMap source map
 * @param {number} index index
 * @returns {string | null} name
 */
declare const getSource: (
	sourceMap: RawSourceMap,
	index: number,
) => string | null;
