export = getName;
/** @import { RawSourceMap } from "../Source.js" */
/**
 * @param {RawSourceMap} sourceMap source map
 * @param {number} index index
 * @returns {string | undefined | null} name
 */
declare function getName(
	sourceMap: RawSourceMap,
	index: number,
): string | undefined | null;
import type { RawSourceMap } from "../Source.js";
