export = getSource;
import type { RawSourceMap } from "../types.js";
/** @import { RawSourceMap } from "../types.js" */
/**
 * @param {RawSourceMap} sourceMap source map
 * @param {number} index index
 * @returns {string | null} name
 */
declare const getSource: (
	sourceMap: RawSourceMap,
	index: number,
) => string | null;
