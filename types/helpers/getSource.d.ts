export = getSource;
import type { RawSourceMap } from "../Source.js";
/** @import { RawSourceMap } from "../Source.js" */
/**
 * @param {RawSourceMap} sourceMap source map
 * @param {number} index index
 * @returns {string | null} name
 */
declare const getSource: (
	sourceMap: RawSourceMap,
	index: number,
) => string | null;
