export = createMappingsSerializer;
type MappingsSerializer = (
	generatedLine: number,
	generatedColumn: number,
	sourceIndex: number,
	originalLine: number,
	originalColumn: number,
	nameIndex: number,
) => string;
type MappingsWriter = {
	/**
	 * append one mapping
	 */
	add: (
		generatedLine: number,
		generatedColumn: number,
		sourceIndex: number,
		originalLine: number,
		originalColumn: number,
		nameIndex: number,
	) => void;
	/**
	 * materialise the mappings string
	 */
	finish: () => string;
};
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
declare namespace createMappingsSerializer {
	export { MappingsSerializer, MappingsWriter };
}
