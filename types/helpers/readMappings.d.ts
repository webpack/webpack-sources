export = readMappings;
/**
 * @param {string} mappings the mappings string
 * @param {(generatedLine: number, generatedColumn: number, sourceIndex: number, originalLine: number, originalColumn: number, nameIndex: number) => void} onMapping called for each mapping
 * @returns {void}
 */
declare const readMappings: (
	mappings: string,
	onMapping: (
		generatedLine: number,
		generatedColumn: number,
		sourceIndex: number,
		originalLine: number,
		originalColumn: number,
		nameIndex: number,
	) => void,
) => void;
