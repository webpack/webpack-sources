/*
 * bytes (memory mode)
 *
 * Allocations of the typed-array API. `bytes()` / `bytesList()` should
 * allocate exactly what `buffer()` / `buffers()` do (they return the same
 * stored Buffer in Node.js), and a plain `Uint8Array` input should cost one
 * small Buffer view at construction, never a copy of the bytes.
 */

import sources from "../../../lib/index.js";
import {
	fixtureBuffer,
	fixtureBytes,
	fixtureCode,
	fixtureMapBytes,
} from "../../fixtures.mjs";

const BATCH = 50;

/**
 * @param {import("tinybench").Bench} bench bench
 * @param {string} name task name
 * @param {(i: number) => unknown} create creates one retained value
 */
const addRetained = (bench, name, create) => {
	/** @type {unknown[] | undefined} */
	let sink;
	bench.add(
		name,
		() => {
			for (let i = 0; i < BATCH; i++) {
				/** @type {unknown[]} */ (sink)[i] = create(i);
			}
		},
		{
			beforeAll() {
				sink = Array.from({ length: BATCH });
			},
			afterAll() {
				sink = undefined;
			},
		},
	);
};

/**
 * @param {import("tinybench").Bench} bench bench
 */
export default function register(bench) {
	addRetained(bench, "bytes memory: string-backed bytes() materializes", () =>
		new sources.RawSource(fixtureCode).bytes(),
	);

	addRetained(bench, "bytes memory: string-backed buffer() materializes", () =>
		new sources.RawSource(fixtureCode).buffer(),
	);

	addRetained(
		bench,
		"bytes memory: new RawSource(Uint8Array)",
		() => new sources.RawSource(fixtureBytes),
	);

	addRetained(
		bench,
		"bytes memory: new RawSource(Buffer)",
		() => new sources.RawSource(fixtureBuffer),
	);

	addRetained(
		bench,
		"bytes memory: new SourceMapSource(Uint8Array, Uint8Array map)",
		() => new sources.SourceMapSource(fixtureBytes, "file.js", fixtureMapBytes),
	);

	addRetained(bench, "bytes memory: ConcatSource x10 bytesList()", (i) => {
		const concat = new sources.ConcatSource();
		for (let j = 0; j < 10; j++) {
			concat.add(new sources.RawSource(`const v${i}_${j} = ${j};\n`));
		}
		return concat.bytesList();
	});

	addRetained(bench, "bytes memory: ConcatSource x10 buffers()", (i) => {
		const concat = new sources.ConcatSource();
		for (let j = 0; j < 10; j++) {
			concat.add(new sources.RawSource(`const v${i}_${j} = ${j};\n`));
		}
		return concat.buffers();
	});
}
