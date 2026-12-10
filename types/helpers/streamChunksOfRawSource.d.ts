declare function _exports(
	source: string,
	onChunk: OnChunk,
	onSource: OnSource,
	onName: OnName,
	finalSource: boolean,
): getGeneratedSourceInfo.GeneratedSourceInfo;
export = _exports;
import type { OnChunk } from "./streamChunks.js";
import type { OnSource } from "./streamChunks.js";
import type { OnName } from "./streamChunks.js";
import getGeneratedSourceInfo = require("./getGeneratedSourceInfo");
