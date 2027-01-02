export = createMappingsSerializer;
import type { MappingsSerializer, MappingsWriter } from "../types.js";
declare function createMappingsSerializer(
	options?:
		| {
				columns?: boolean;
		  }
		| undefined,
): MappingsSerializer;
declare namespace createMappingsSerializer {
	export { createMappingsWriter };
}
/**
 * @param {{ columns?: boolean }=} options options
 * @returns {MappingsWriter} push-based mappings writer
 */
declare const createMappingsWriter: (
	options?:
		| {
				columns?: boolean;
		  }
		| undefined,
) => MappingsWriter;
