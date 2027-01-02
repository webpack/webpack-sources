export = readMappings;
import type { OnMapping } from "../types.js";
/**
 * @param {string} mappings the mappings string
 * @param {OnMapping} onMapping called for each mapping
 * @returns {void}
 */
declare const readMappings: (mappings: string, onMapping: OnMapping) => void;
