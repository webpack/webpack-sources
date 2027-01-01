export = getGeneratedSourceInfo;
type GeneratedSourceInfo = {
	/**
	 * generated line
	 */
	generatedLine?: number | undefined;
	/**
	 * generated column
	 */
	generatedColumn?: number | undefined;
	/**
	 * source
	 */
	source?: string | undefined;
};
/**
 * @typedef {object} GeneratedSourceInfo
 * @property {number=} generatedLine generated line
 * @property {number=} generatedColumn generated column
 * @property {string=} source source
 */
/**
 * @param {string | undefined} source source
 * @returns {GeneratedSourceInfo} source info
 */
declare const getGeneratedSourceInfo: (
	source: string | undefined,
) => GeneratedSourceInfo;
declare namespace getGeneratedSourceInfo {
	export { GeneratedSourceInfo };
}
