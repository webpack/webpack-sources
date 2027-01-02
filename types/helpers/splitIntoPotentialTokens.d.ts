export = splitIntoPotentialTokens;
/**
 * Streaming core: report each potential token by its `[start, end)` bounds
 * instead of materialising substrings. The single real consumer
 * (`OriginalSource.streamChunks`) slices on demand — and skips slicing
 * entirely when emitting the final source (the `map()` / `sourceAndMap()`
 * paths, which discard the chunk text) — so this avoids both the
 * intermediate results array and every per-token `String.slice` allocation
 * in the dominant case.
 * @param {string} str string
 * @param {(start: number, end: number, newline: boolean) => void} onToken called for each token with its start (inclusive) and end (exclusive) offsets and whether it ends with a `\n`
 * @returns {void}
 */
declare const eachPotentialToken: (
	str: string,
	onToken: (start: number, end: number, newline: boolean) => void,
) => void;
declare function splitIntoPotentialTokens(str: string): string[] | null;
declare namespace splitIntoPotentialTokens {
	export { eachPotentialToken };
}
