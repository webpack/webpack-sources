/*
 * bytes
 *
 * The typed-array API: `bytes()` / `bytesList()` next to their `buffer()` /
 * `buffers()` twins (they should cost the same, since in Node.js both return
 * the same stored Buffer), plus plain `Uint8Array` (non-Buffer) input, which
 * is wrapped as a Buffer view once, at construction.
 */

import { createHash } from "crypto";
import sources from "../../../lib/index.js";
import {
	fixtureBuffer,
	fixtureBytes,
	fixtureCode,
	fixtureMap,
	fixtureMapBytes,
	smallSource,
} from "../../fixtures.mjs";

/**
 * @param {import("tinybench").Bench} bench bench
 */
export default function register(bench) {
	// `bytes()` vs `buffer()` per source kind (fresh source each time, so the
	// encode / join is measured, not only the cached read).
	bench.add("bytes: RawSource(string).bytes()", () => {
		for (let i = 0; i < 50; i++) new sources.RawSource(fixtureCode).bytes();
	});

	bench.add("bytes: RawSource(string).buffer()", () => {
		for (let i = 0; i < 50; i++) new sources.RawSource(fixtureCode).buffer();
	});

	bench.add("bytes: RawSource(small string).bytes()", () => {
		for (let i = 0; i < 500; i++) new sources.RawSource(smallSource).bytes();
	});

	bench.add("bytes: RawSource(small string).buffer()", () => {
		for (let i = 0; i < 500; i++) new sources.RawSource(smallSource).buffer();
	});

	bench.add("bytes: OriginalSource(string).bytes()", () => {
		for (let i = 0; i < 50; i++) {
			new sources.OriginalSource(fixtureCode, "file.js").bytes();
		}
	});

	bench.add("bytes: SourceMapSource(string).bytes()", () => {
		for (let i = 0; i < 50; i++) {
			new sources.SourceMapSource(fixtureCode, "file.js", fixtureMap).bytes();
		}
	});

	// Warm reads: the stored bytes are returned as is.
	bench.add("bytes: bytes() cached", () => {
		const src = new sources.RawSource(fixtureBuffer);
		for (let i = 0; i < 500; i++) src.bytes();
	});

	bench.add("bytes: buffer() cached", () => {
		const src = new sources.RawSource(fixtureBuffer);
		for (let i = 0; i < 500; i++) src.buffer();
	});

	// Composite sources: join vs list.
	const createConcat = () => {
		const concat = new sources.ConcatSource();
		for (let i = 0; i < 10; i++) {
			concat.add(new sources.RawSource(`const v${i} = ${i};\n`));
		}
		return concat;
	};

	bench.add("bytes: ConcatSource x10 bytes()", () => {
		for (let i = 0; i < 50; i++) createConcat().bytes();
	});

	bench.add("bytes: ConcatSource x10 buffer()", () => {
		for (let i = 0; i < 50; i++) createConcat().buffer();
	});

	bench.add("bytes: ConcatSource x10 bytesList()", () => {
		for (let i = 0; i < 50; i++) createConcat().bytesList();
	});

	bench.add("bytes: ConcatSource x10 buffers()", () => {
		for (let i = 0; i < 50; i++) createConcat().buffers();
	});

	bench.add("bytes: CachedSource(ConcatSource x10) bytes() warm", () => {
		const cached = new sources.CachedSource(createConcat());
		cached.bytes();
		for (let i = 0; i < 500; i++) cached.bytes();
	});

	bench.add("bytes: CachedSource(ConcatSource x10) bytesList() warm", () => {
		const cached = new sources.CachedSource(createConcat());
		cached.bytesList();
		for (let i = 0; i < 500; i++) cached.bytesList();
	});

	// Plain Uint8Array (not Buffer) input.
	bench.add("bytes: new RawSource(Uint8Array)", () => {
		for (let i = 0; i < 50; i++) new sources.RawSource(fixtureBytes);
	});

	bench.add("bytes: new RawSource(Buffer)", () => {
		for (let i = 0; i < 50; i++) new sources.RawSource(fixtureBuffer);
	});

	bench.add("bytes: RawSource(Uint8Array, true).source()", () => {
		for (let i = 0; i < 10; i++) {
			new sources.RawSource(fixtureBytes, true).source();
		}
	});

	bench.add("bytes: new OriginalSource(Uint8Array)", () => {
		for (let i = 0; i < 50; i++) {
			new sources.OriginalSource(fixtureBytes, "file.js");
		}
	});

	bench.add("bytes: new SourceMapSource(Uint8Array, Uint8Array map)", () => {
		for (let i = 0; i < 50; i++) {
			new sources.SourceMapSource(fixtureBytes, "file.js", fixtureMapBytes);
		}
	});

	bench.add("bytes: SourceMapSource(Uint8Array map).map()", () => {
		new sources.SourceMapSource(fixtureCode, "file.js", fixtureMapBytes).map();
	});

	bench.add("bytes: RawSource(Uint8Array).updateHash()", () => {
		for (let i = 0; i < 10; i++) {
			const hash = createHash("md5");
			new sources.RawSource(fixtureBytes).updateHash(hash);
			hash.digest("hex");
		}
	});
}
