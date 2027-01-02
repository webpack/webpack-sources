export { originalPositionFor };
import type { ScopesReplay } from "./scopes.js";
export type RawSourceMap = {
	/**
	 * version
	 */
	version: number;
	/**
	 * sources
	 */
	sources: string[];
	/**
	 * names
	 */
	names: string[];
	/**
	 * source root
	 */
	sourceRoot?: string | undefined;
	/**
	 * sources content
	 */
	sourcesContent?: string[] | undefined;
	/**
	 * mappings
	 */
	mappings: string;
	/**
	 * file
	 */
	file: string;
	/**
	 * debug id
	 */
	debugId?: string | undefined;
	/**
	 * ignore list
	 */
	ignoreList?: number[] | undefined;
	/**
	 * encoded `scopes` field of the "Scopes" proposal
	 */
	scopes?: string | undefined;
};
export type MapOptions = {
	/**
	 * need columns?
	 */
	columns?: boolean | undefined;
	/**
	 * is module
	 */
	module?: boolean | undefined;
	/**
	 * emit the `scopes` field from the bindings the sources declare
	 */
	scopes?: boolean | undefined;
};
export type SourceValue = string | Buffer;
export type SourceAndMap = {
	/**
	 * source
	 */
	source: SourceValue;
	/**
	 * map
	 */
	map: RawSourceMap | null;
};
export type BufferedMap = {
	/**
	 * version
	 */
	version: number;
	/**
	 * sources
	 */
	sources: string[];
	/**
	 * name
	 */
	names: string[];
	/**
	 * source root
	 */
	sourceRoot?: string | undefined;
	/**
	 * sources content
	 */
	sourcesContent?: (Buffer | "")[] | undefined;
	/**
	 * mappings
	 */
	mappings?: Buffer | undefined;
	/**
	 * file
	 */
	file: string;
};
export type BufferEntry = {
	map?: null | RawSourceMap;
	bufferedMap?: null | BufferedMap;
	scopes?: ScopesReplay;
};
export type BufferedMaps = Map<string, BufferEntry>;
export type OriginalPosition = {
	/**
	 * source, joined with the map's `sourceRoot`
	 */
	source: string;
	/**
	 * line
	 */
	line: number;
	/**
	 * column
	 */
	column: number;
	/**
	 * name, if the mapping carries one
	 */
	name: string | null;
};
/** @import { ScopesReplay } from "./scopes.js" */
/**
 * @typedef {object} RawSourceMap
 * @property {number} version version
 * @property {string[]} sources sources
 * @property {string[]} names names
 * @property {string=} sourceRoot source root
 * @property {string[]=} sourcesContent sources content
 * @property {string} mappings mappings
 * @property {string} file file
 * @property {string=} debugId debug id
 * @property {number[]=} ignoreList ignore list
 * @property {string=} scopes encoded `scopes` field of the "Scopes" proposal
 */
/**
 * @typedef {object} MapOptions
 * @property {boolean=} columns need columns?
 * @property {boolean=} module is module
 * @property {boolean=} scopes emit the `scopes` field from the bindings the sources declare
 */
/** @typedef {string | Buffer} SourceValue */
/**
 * @typedef {object} SourceAndMap
 * @property {SourceValue} source source
 * @property {RawSourceMap | null} map map
 */
/**
 * @typedef {object} BufferedMap
 * @property {number} version version
 * @property {string[]} sources sources
 * @property {string[]} names name
 * @property {string=} sourceRoot source root
 * @property {(Buffer | "")[]=} sourcesContent sources content
 * @property {Buffer=} mappings mappings
 * @property {string} file file
 */
/**
 * @typedef {{ map?: null | RawSourceMap, bufferedMap?: null | BufferedMap, scopes?: ScopesReplay }} BufferEntry
 */
/** @typedef {Map<string, BufferEntry>} BufferedMaps */
/**
 * Where a generated position came from: `line` counts from one, `column`
 * from zero, as in a stack trace.
 * @typedef {object} OriginalPosition
 * @property {string} source source, joined with the map's `sourceRoot`
 * @property {number} line line
 * @property {number} column column
 * @property {string | null} name name, if the mapping carries one
 */
/**
 * Finds the original position of a generated one: the closest mapping at or
 * before `column` on `line`. Decodes the whole map, so it suits a one-off
 * lookup (an error location), not a loop over many positions.
 * @param {RawSourceMap | string | Uint8Array} sourceMap source map, or its JSON
 * @param {number} line generated line, counting from one
 * @param {number} column generated column, counting from zero
 * @returns {OriginalPosition | null} original position, or `null` when nothing maps there
 */
declare const originalPositionFor: (
	sourceMap: RawSourceMap | string | Uint8Array,
	line: number,
	column: number,
) => OriginalPosition | null;
