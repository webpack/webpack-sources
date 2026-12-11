declare function _exports(
	source: string,
	sourceMap: RawSourceMap,
	onChunk: OnChunk,
	onSource: OnSource,
	onName: OnName,
	finalSource: boolean,
	columns: boolean,
): getGeneratedSourceInfo.GeneratedSourceInfo;
export = _exports;
import type { RawSourceMap } from "../Source.js";
import type { OnChunk } from "./streamChunks.js";
import type { OnSource } from "./streamChunks.js";
import type { OnName } from "./streamChunks.js";
import getGeneratedSourceInfo = require("./getGeneratedSourceInfo");
