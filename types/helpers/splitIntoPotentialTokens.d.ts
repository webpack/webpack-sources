export = splitIntoPotentialTokens;
type OnPotentialToken = (start: number, end: number, newline: boolean) => void;
/**
 * @callback OnPotentialToken
 * @param {number} start start offset (inclusive)
 * @param {number} end end offset (exclusive)
 * @param {boolean} newline whether the token ends with a `\n`
 * @returns {void}
 */
/**
 * Streaming core: report each potential token by its `[start, end)` bounds
 * instead of materialising substrings. The single real consumer
 * (`OriginalSource.streamChunks`) slices on demand — and skips slicing
 * entirely when emitting the final source (the `map()` / `sourceAndMap()`
 * paths, which discard the chunk text) — so this avoids both the
 * intermediate results array and every per-token `String.slice` allocation
 * in the dominant case.
 * @param {string} str string
 * @param {OnPotentialToken} onToken called for each token
 * @returns {void}
 */
declare const eachPotentialToken: (
	str: string,
	onToken: OnPotentialToken,
) => void;
declare function splitIntoPotentialTokens(str: string): string[] | null;
declare namespace splitIntoPotentialTokens {
	export { eachPotentialToken };
}
declare namespace splitIntoPotentialTokens {
	export { OnPotentialToken };
}
