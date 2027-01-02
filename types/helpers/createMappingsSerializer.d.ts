export = createMappingsSerializer;
/**
 * A push-based serializer: `add()` appends one mapping to an internal
 * byte buffer, `finish()` materialises the whole `mappings` string in a
 * single allocation. Compared to the string-returning serializer this avoids
 * every per-mapping intermediate string (each VLQ digit concatenation) plus
 * the caller-side `mappings += str` cons chain — together the dominant
 * allocation site of `map()` / `sourceAndMap()`.
 * @returns {{ add: (generatedLine: number, generatedColumn: number, sourceIndex: number, originalLine: number, originalColumn: number, nameIndex: number) => void, finish: () => string }} writer
 */
declare const createFullMappingsWriter: () => {
	add: (
		generatedLine: number,
		generatedColumn: number,
		sourceIndex: number,
		originalLine: number,
		originalColumn: number,
		nameIndex: number,
	) => void;
	finish: () => string;
};
/**
 * @returns {(generatedLine: number, generatedColumn: number, sourceIndex: number, originalLine: number, originalColumn: number, nameIndex: number) => string} mappings serializer
 */
declare const createFullMappingsSerializer: () => (
	generatedLine: number,
	generatedColumn: number,
	sourceIndex: number,
	originalLine: number,
	originalColumn: number,
	nameIndex: number,
) => string;
declare function createMappingsSerializer(
	options?:
		| {
				columns?: boolean;
		  }
		| undefined,
): ReturnType<typeof createFullMappingsSerializer>;
declare namespace createMappingsSerializer {
	export { createMappingsWriter };
}
/**
 * @param {{ columns?: boolean }=} options options
 * @returns {ReturnType<typeof createFullMappingsWriter>} push-based mappings writer
 */
declare const createMappingsWriter: (
	options?:
		| {
				columns?: boolean;
		  }
		| undefined,
) => ReturnType<typeof createFullMappingsWriter>;
