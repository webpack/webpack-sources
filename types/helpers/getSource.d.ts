export = getSource;
/** @import { RawSourceMap } from "../Source.js" */
/**
 * @param {RawSourceMap} sourceMap source map
 * @param {number} index index
 * @returns {string | null} name
 */
declare function getSource(
	sourceMap: RawSourceMap,
	index: number,
): string | null;
import type { RawSourceMap } from "../Source.js";
