"use strict";

const assert = require("assert");
const crypto = require("crypto");
const { describe, it } = require("node:test");
const path = require("path");
const {
	CachedSource,
	CompatSource,
	ConcatSource,
	OriginalSource,
	PrefixSource,
	RawSource,
	ReplaceSource,
	SourceMapSource,
	util,
} = require("../");
const bytes = require("../lib/helpers/bytes");

const SAMPLES = [
	"",
	"ascii only\n",
	"latin1 é ü ß\n",
	"bmp 中文 €\n",
	"astral 😀 𝄞\n",
	"\u{FEFF}leading bom",
	"lone high \uD800 surrogate",
	"lone low \uDC00 surrogate",
	"high at end \uD83D",
];

/**
 * @param {string} str string
 * @returns {Uint8Array} plain (non-Buffer) Uint8Array holding the utf8 bytes
 */
const plain = (str) => new Uint8Array(Buffer.from(str, "utf8"));

const libDir = path.join(__dirname, "..", "lib");

/**
 * Reads every export (and every `util` export), so lazily required modules
 * load now.
 * @param {unknown} exports module exports
 * @returns {unknown} the same exports
 */
const loadAll = (exports) => {
	if (typeof exports === "object" && exports !== null) {
		for (const key of Object.keys(exports)) {
			const value = /** @type {Record<string, unknown>} */ (exports)[key];
			if (key === "util") loadAll(value);
		}
	}
	return exports;
};

/* global jest */
/** @type {{ isolateModules(fn: () => void): void } | undefined} */
// @ts-expect-error `jest` is only defined when the tests run under Jest
const jestApi = typeof jest !== "undefined" ? jest : undefined;

/**
 * Requires a fresh copy of a library module (and of every library module it
 * loads), so module-level feature checks run again.
 * @param {string} id module id
 * @returns {unknown} module exports
 */
const freshRequire = (id) => {
	if (jestApi !== undefined) {
		/** @type {unknown} */
		let result;
		jestApi.isolateModules(() => {
			result = loadAll(require(id));
		});
		return result;
	}
	/** @type {Record<string, NodeJS.Module | undefined>} */
	const saved = {};
	for (const key of Object.keys(require.cache)) {
		if (key.startsWith(libDir)) {
			saved[key] = require.cache[key];
			delete require.cache[key];
		}
	}
	try {
		return loadAll(require(id));
	} finally {
		for (const key of Object.keys(require.cache)) {
			if (key.startsWith(libDir)) delete require.cache[key];
		}
		Object.assign(require.cache, saved);
	}
};

/**
 * Loads a fresh copy of a library module with some globals hidden.
 * @param {string} id module id
 * @param {string[]} names globals to hide while it loads
 * @returns {unknown} module exports
 */
const loadWithout = (id, names) => {
	const scope = /** @type {Record<string, unknown>} */ (
		/** @type {unknown} */ (global)
	);
	/** @type {Record<string, unknown>} */
	const saved = {};
	for (const name of names) {
		saved[name] = scope[name];
		delete scope[name];
	}
	try {
		return freshRequire(id);
	} finally {
		Object.assign(scope, saved);
	}
};

/**
 * Loads a fresh copy of the bytes helpers with `TextEncoder` / `TextDecoder`
 * hidden, to exercise the `Buffer` fallback used on old Node.js versions.
 * @returns {typeof bytes} helpers
 */
const loadWithoutEncoding = () =>
	/** @type {typeof bytes} */ (
		loadWithout("../lib/helpers/bytes", ["TextEncoder", "TextDecoder"])
	);

describe("bytes helpers", () => {
	/** @type {[string, typeof bytes][]} */
	const variants = [
		["typed array", bytes],
		["Buffer fallback", loadWithoutEncoding()],
	];
	for (const [name, helpers] of variants) {
		describe(name, () => {
			it("encodes and decodes utf8 like Buffer", () => {
				for (const str of SAMPLES) {
					const encoded = helpers.encodeUtf8(str);
					assert.ok(encoded instanceof Uint8Array);
					assert.deepStrictEqual(
						Buffer.from(encoded),
						Buffer.from(str, "utf8"),
						JSON.stringify(str),
					);
					assert.strictEqual(
						helpers.decodeUtf8(encoded),
						Buffer.from(str, "utf8").toString("utf8"),
						JSON.stringify(str),
					);
					assert.strictEqual(
						helpers.decodeUtf8(plain(str)),
						Buffer.from(str, "utf8").toString("utf8"),
					);
				}
			});

			it("keeps a leading BOM when decoding", () => {
				assert.strictEqual(
					helpers.decodeUtf8(Buffer.from("\u{FEFF}x", "utf8")),
					"\u{FEFF}x",
				);
			});

			it("decodes invalid utf8 like Buffer", () => {
				const invalid = new Uint8Array([0x61, 0xff, 0xc3, 0x62, 0xe2, 0x82]);
				assert.strictEqual(
					helpers.decodeUtf8(invalid),
					Buffer.from(invalid).toString("utf8"),
				);
			});

			it("decodes a view at an offset", () => {
				const all = Buffer.from("skip-keep", "utf8");
				assert.strictEqual(
					helpers.decodeUtf8(new Uint8Array(all.buffer, all.byteOffset + 5, 4)),
					"keep",
				);
			});
		});
	}

	it("computes utf8 byte length like Buffer.byteLength", () => {
		for (const str of [...SAMPLES, "x".repeat(1000) + "é".repeat(10)]) {
			const expected = Buffer.byteLength(str, "utf8");
			assert.strictEqual(bytes.utf8ByteLength(str), expected);
			assert.strictEqual(
				bytes.countUtf8Bytes(str),
				expected,
				JSON.stringify(str),
			);
		}
	});

	it("concatenates into a copy", () => {
		const a = plain("ab");
		const one = bytes.concatBytes([a]);
		assert.notStrictEqual(one, a);
		assert.deepStrictEqual([...one], [...a]);
		assert.deepStrictEqual(
			Buffer.from(bytes.concatBytes([a, Buffer.from("c"), plain("")])),
			Buffer.from("abc"),
		);
		assert.strictEqual(bytes.concatBytes([]).length, 0);
	});

	it("compares bytes", () => {
		assert.ok(bytes.equalBytes(plain("abc"), Buffer.from("abc")));
		assert.ok(!bytes.equalBytes(plain("abc"), plain("abd")));
		assert.ok(!bytes.equalBytes(plain("abc"), plain("ab")));
	});

	it("detects bytes", () => {
		assert.ok(bytes.isBytes(Buffer.from("a")));
		assert.ok(bytes.isBytes(new Uint8Array(1)));
		assert.ok(!bytes.isBytes("a"));
		assert.ok(!bytes.isBytes(new Uint16Array(1)));
		assert.ok(!bytes.isBytes(undefined));
	});
});

describe("bytes() / bytesList()", () => {
	/** @returns {import("../lib/Source")[]} one source of each kind */
	const allSources = () => [
		new RawSource("a é"),
		new RawSource(plain("a é")),
		new OriginalSource("a é", "file.js"),
		new SourceMapSource("a é", "file.js", {
			version: 3,
			sources: ["file.js"],
			names: [],
			mappings: "AAAA",
			file: "x",
		}),
		new ConcatSource("a ", new RawSource("é"), new RawSource(plain("!"))),
		new PrefixSource("> ", "a é"),
		new ReplaceSource(new RawSource("a x"), "r"),
		new CachedSource(new RawSource("a é")),
		new CachedSource(new ConcatSource("a ", new RawSource("é"))),
		new CompatSource({ source: () => "a é" }),
	];

	it("return the same bytes as buffer() / buffers()", () => {
		for (const source of allSources()) {
			const { name } = source.constructor;
			const out = source.bytes();
			assert.ok(out instanceof Uint8Array, name);
			assert.deepStrictEqual(Buffer.from(out), Buffer.from(source.buffer()));
			assert.strictEqual(out.length, source.size(), name);
			const list = source.bytesList();
			assert.ok(Array.isArray(list), name);
			for (const item of list) assert.ok(item instanceof Uint8Array, name);
			assert.deepStrictEqual(
				Buffer.concat(list),
				Buffer.concat(source.buffers()),
				name,
			);
		}
	});

	it("are the very same functions as buffer() / buffers() on built-in sources", () => {
		for (const Class of [
			CachedSource,
			ConcatSource,
			OriginalSource,
			PrefixSource,
			RawSource,
			ReplaceSource,
			SourceMapSource,
		]) {
			assert.strictEqual(Class.prototype.bytes, Class.prototype.buffer);
			assert.strictEqual(Class.prototype.bytesList, Class.prototype.buffers);
		}
	});

	it("hand out the stored bytes without copying", () => {
		const source = new RawSource(Buffer.from("hello"));
		assert.strictEqual(source.bytes(), source.buffer());
		const cached = new CachedSource(new RawSource("hello"));
		assert.strictEqual(cached.bytes(), cached.bytes());
	});

	it("delegate to a source-like's own methods", () => {
		const own = new Uint8Array([104, 105]);
		const source = new CompatSource({
			source: () => "unused",
			bytes: () => own,
			bytesList: () => [own],
		});
		assert.strictEqual(source.bytes(), own);
		assert.deepStrictEqual(source.bytesList(), [own]);
	});

	it("keep buffer() returning a Buffer for plain Uint8Array input", () => {
		const input = plain("hello");
		const out = new RawSource(input).buffer();
		assert.ok(Buffer.isBuffer(out));
		assert.strictEqual(out.buffer, input.buffer);
	});

	it("hash the same for Uint8Array and Buffer input", () => {
		const digest = (/** @type {CachedSource} */ source) => {
			const hash = crypto.createHash("md5");
			source.updateHash(hash);
			return hash.digest("hex");
		};
		const map = JSON.stringify({
			version: 3,
			sources: ["file.js"],
			names: [],
			mappings: "AAAA",
		});
		assert.strictEqual(
			digest(
				new CachedSource(
					new SourceMapSource(
						plain("a é"),
						"file.js",
						plain(map),
						plain("orig é"),
					),
				),
			),
			digest(
				new CachedSource(new SourceMapSource("a é", "file.js", map, "orig é")),
			),
		);
	});
});

describe("Uint8Array input", () => {
	for (const str of SAMPLES) {
		it(`round-trips ${JSON.stringify(str)}`, () => {
			const expected = Buffer.from(str, "utf8");
			const raw = new RawSource(plain(str));
			assert.strictEqual(raw.isBuffer(), true);
			assert.deepStrictEqual(raw.buffer(), expected);
			assert.strictEqual(raw.size(), expected.length);

			const converted = new RawSource(plain(str), true);
			assert.strictEqual(converted.source(), expected.toString("utf8"));

			const original = new OriginalSource(plain(str), "file.js");
			assert.strictEqual(original.source(), expected.toString("utf8"));
			assert.strictEqual(
				original.size(),
				new OriginalSource(str, "file.js").size(),
			);

			const prefixed = new PrefixSource("// ", plain(str));
			assert.strictEqual(
				prefixed.source(),
				new PrefixSource("// ", expected.toString("utf8")).source(),
			);

			const concat = new ConcatSource(
				new RawSource(plain(str)),
				"!",
				new RawSource(str),
			);
			assert.deepStrictEqual(
				concat.buffer(),
				Buffer.concat([expected, Buffer.from("!"), expected]),
			);
		});
	}

	it("accepts Uint8Array source maps", () => {
		const map = {
			version: 3,
			sources: ["file.js"],
			names: [],
			mappings: "AAAA",
			sourcesContent: ["orig"],
			file: "x",
		};
		const fromString = new SourceMapSource("code", "x", map, "orig");
		const fromBytes = new SourceMapSource(
			plain("code"),
			"x",
			plain(JSON.stringify(map)),
			plain("orig"),
		);
		assert.deepStrictEqual(fromBytes.map(), fromString.map());
		assert.strictEqual(fromBytes.source(), "code");
		for (const item of fromBytes.getArgsAsBuffers()) {
			if (typeof item === "object" && item !== null) {
				assert.ok(Buffer.isBuffer(item));
			}
		}
	});

	it("restores CachedSource from cached data holding Uint8Array", () => {
		const original = new OriginalSource("a é\nb", "file.js");
		const cached = new CachedSource(original);
		cached.map();
		const data = cached.getCachedData();
		const restored = new CachedSource(original, {
			...data,
			buffer: /** @type {Buffer} */ (Uint8Array.from(data.buffer)),
		});
		assert.strictEqual(restored.source(), "a é\nb");
		assert.ok(Buffer.isBuffer(restored.buffer()));
		assert.deepStrictEqual(restored.map(), original.map());
	});

	it("reads Uint8Array source maps in originalPositionFor", () => {
		const map = {
			version: 3,
			sources: ["a.js"],
			names: [],
			mappings: "AAAA",
			file: "x",
		};
		assert.deepStrictEqual(
			util.sourceMap.originalPositionFor(plain(JSON.stringify(map)), 1, 0),
			util.sourceMap.originalPositionFor(map, 1, 0),
		);
	});
});

describe("Buffer fast paths", () => {
	it("joins cached buffers() into buffer()", () => {
		const cached = new CachedSource(new ConcatSource("a ", new RawSource("é")));
		const list = cached.buffers();
		assert.strictEqual(list.length, 2);
		assert.deepStrictEqual(cached.buffer(), Buffer.from("a é"));
	});

	it("stores plain Uint8Array from a source-like child", () => {
		const concat = new ConcatSource(
			"a",
			/** @type {import("../lib/Source")} */ (
				/** @type {unknown} */ ({ source: () => plain("é") })
			),
		);
		const list = concat.buffers();
		assert.ok(Buffer.isBuffer(list[1]));
		assert.deepStrictEqual(concat.buffer(), Buffer.from("aé"));
	});

	it("stores plain Uint8Array from any source in the Buffer form", () => {
		const sourceLike = () =>
			/** @type {import("../lib/Source")} */ (
				/** @type {unknown} */ ({ source: () => plain("é") })
			);
		const viaSource = new CachedSource(sourceLike());
		viaSource.source();
		assert.ok(Buffer.isBuffer(viaSource.buffer()));
		assert.deepStrictEqual(viaSource.buffer(), Buffer.from("é"));
		const direct = new CachedSource(sourceLike());
		assert.ok(Buffer.isBuffer(direct.buffer()));
		const compat = new CompatSource({
			source: () => /** @type {Buffer} */ (plain("é")),
		});
		assert.ok(Buffer.isBuffer(compat.buffer()));
		const map = JSON.stringify({
			version: 3,
			sources: ["file.js"],
			names: [],
			mappings: "AAAA",
		});
		const withInner = new SourceMapSource(
			"x",
			"file.js",
			plain(map),
			plain("y"),
			plain(map),
		);
		for (const item of withInner.getArgsAsBuffers()) {
			if (item instanceof Uint8Array) assert.ok(Buffer.isBuffer(item));
		}
	});

	it("streams a converted RawSource before reading its source", () => {
		/** @type {string[]} */
		const chunks = [];
		const info = new RawSource(plain("a\nb"), true).streamChunks(
			{},
			(chunk) => {
				if (chunk !== undefined) chunks.push(chunk);
			},
			() => {},
			() => {},
		);
		assert.strictEqual(chunks.join(""), "a\nb");
		assert.deepStrictEqual(info, { generatedLine: 2, generatedColumn: 1 });
		const original = new OriginalSource(plain("a\nb"), "a.js");
		assert.deepStrictEqual(
			original.map(),
			new OriginalSource("a\nb", "a.js").map(),
		);
	});

	it("keeps stored bytes and compares the same array", () => {
		const buffer = Buffer.from("x");
		assert.strictEqual(bytes.toStoredBytes(buffer), buffer);
		assert.ok(bytes.equalBytes(buffer, buffer));
		assert.deepStrictEqual(
			bytes.concatBytesStored([buffer, plain("y")]),
			Buffer.from("xy"),
		);
		assert.deepStrictEqual(bytes.encodeUtf8Stored("é"), Buffer.from("é"));
	});
});

// Without `Buffer` the library needs `TextEncoder` / `TextDecoder`, which
// every browser has; Node.js 10 (where only `util` has them) always has
// `Buffer`, so there is nothing to test there.
if (typeof TextEncoder !== "undefined") {
	describe("without Buffer (e.g. in browsers)", () => {
		const lib = /** @type {typeof import("../")} */ (
			loadWithout("../lib/index.js", ["Buffer"])
		);
		const helpers = /** @type {typeof bytes} */ (
			loadWithout("../lib/helpers/bytes", ["Buffer"])
		);
		const bare = /** @type {typeof bytes} */ (
			loadWithout("../lib/helpers/bytes", [
				"Buffer",
				"TextEncoder",
				"TextDecoder",
			])
		);
		const te = new TextEncoder();
		const map = {
			version: 3,
			sources: ["file.js"],
			names: [],
			mappings: "AAAA;AACA",
			sourcesContent: ["orig é\nline"],
			file: "x",
		};
		const mapString = JSON.stringify(map);

		/**
		 * @param {unknown} value value
		 * @returns {void}
		 */
		const assertPlain = (value) => {
			assert.ok(value instanceof Uint8Array);
			assert.ok(!Buffer.isBuffer(value), "must not be a Buffer");
		};

		/**
		 * A `ReplaceSource` over a child whose `source()` is bytes: replacements
		 * are character offsets, whatever the child's `source()` returns.
		 * @param {typeof import("../")} l library
		 * @param {(str: string) => Uint8Array} enc encoder for byte input
		 * @returns {import("../lib/Source")} source
		 */
		const buildReplaced = (l, enc) => {
			const source = new l.ReplaceSource(
				new l.RawSource(enc("t é u\n")),
				"t.js",
			);
			source.replace(2, 2, "X");
			return source;
		};

		/**
		 * Builds the same sources with the given library.
		 * @param {typeof import("../")} l library
		 * @param {(str: string) => Uint8Array} enc encoder for byte input
		 * @returns {import("../lib/Source")[]} sources
		 */
		const build = (l, enc) => [
			new l.RawSource("a é\n"),
			new l.RawSource(enc("b 中\n")),
			new l.RawSource(enc("c �\n"), true),
			new l.OriginalSource("d é\ne\n", "d.js"),
			new l.OriginalSource(enc("f 😀\ng\n"), "f.js"),
			new l.SourceMapSource("h é\ni\n", "file.js", map),
			new l.SourceMapSource(
				enc("h é\ni\n"),
				"file.js",
				enc(mapString),
				enc("orig é\nline"),
				enc(mapString),
			),
			new l.PrefixSource("> ", new l.RawSource(enc("j\nk\n"), true)),
			new l.ReplaceSource(new l.RawSource("l é m\n"), "r.js"),
			new l.ConcatSource("n ", new l.RawSource(enc("ö\n"))),
			new l.CachedSource(new l.OriginalSource("q é\nr\n", "q.js")),
			new l.CachedSource(new l.ConcatSource("s ", new l.RawSource("ü\n"))),
			new l.PrefixSource("> ", new l.RawSource(enc("v é\nw\n"))),
			buildReplaced(l, enc),
		];

		it("produces the same output as with Buffer", () => {
			const expected = build(require("../"), (str) => Buffer.from(str));
			const actual = build(lib, (str) => te.encode(str));
			for (let i = 0; i < expected.length; i++) {
				const want = expected[i];
				const got = actual[i];
				const name = `${i} ${got.constructor.name}`;
				const gotSource = got.source();
				const wantSource = want.source();
				if (typeof wantSource === "string") {
					assert.strictEqual(gotSource, wantSource, name);
				} else {
					assertPlain(gotSource);
					assert.deepStrictEqual(Buffer.from(gotSource), wantSource, name);
				}
				assert.strictEqual(got.size(), want.size(), name);
				assert.deepStrictEqual(got.map(), want.map(), name);
				assert.deepStrictEqual(
					got.map({ columns: false }),
					want.map({ columns: false }),
					name,
				);
				const out = got.buffer();
				assertPlain(out);
				assert.deepStrictEqual(Buffer.from(out), want.buffer(), name);
				for (const item of got.buffers()) assertPlain(item);
				assertPlain(got.bytes());
			}
		});

		it("round-trips CachedSource through cached data", () => {
			const original = new lib.OriginalSource("a é\nb\n", "a.js");
			const cached = new lib.CachedSource(original);
			cached.source();
			cached.buffers();
			cached.buffer();
			cached.map();
			cached.size();
			const hash = {
				/** @type {(string | Uint8Array)[]} */
				parts: [],
				/**
				 * @param {string | Uint8Array} data data
				 * @returns {typeof hash} hash
				 */
				update(data) {
					this.parts.push(data);
					return this;
				},
			};
			cached.updateHash(
				/** @type {import("../lib/helpers/getFromStreamChunks").HashLike} */ (
					/** @type {unknown} */ (hash)
				),
			);
			const data = cached.getCachedData();
			assertPlain(data.buffer);
			for (const part of data.hash || []) assertPlain(part);
			const restored = new lib.CachedSource(original, data);
			assert.strictEqual(restored.source(), "a é\nb\n");
			assert.deepStrictEqual(restored.map(), original.map());
			const fromString = new lib.CachedSource(
				() => new lib.RawSource("unused"),
				{
					...data,
					buffer: /** @type {Buffer} */ (/** @type {unknown} */ (undefined)),
				},
			);
			assert.strictEqual(fromString.size(), data.size);
			const big = new lib.CachedSource(new lib.RawSource("x".repeat(20000)));
			big.updateHash(
				/** @type {import("../lib/helpers/getFromStreamChunks").HashLike} */ (
					/** @type {unknown} */ (hash)
				),
			);
			const restoredFromBytes = new lib.CachedSource(original, {
				...data,
				buffer: /** @type {Buffer} */ (te.encode("a é\nb\n")),
			});
			assertPlain(restoredFromBytes.buffer());
			const sized = new lib.CachedSource(new lib.RawSource("é"));
			sized.source();
			assert.strictEqual(sized.size(), 2);
			const fromBytes = new lib.CachedSource(new lib.RawSource(te.encode("é")));
			fromBytes.source();
			assertPlain(fromBytes.buffer());
		});

		it("joins bytes from a source-like child", () => {
			const concat = new lib.ConcatSource(
				"n ",
				/** @type {import("../lib/Source")} */ (
					/** @type {unknown} */ ({ source: () => te.encode("ö\n") })
				),
			);
			assert.strictEqual(concat.source(), "n ö\n");
			assertPlain(concat.buffer());
			assert.deepStrictEqual(
				Buffer.from(concat.buffer()),
				Buffer.from("n ö\n"),
			);
		});

		it("encodes string arguments and big hash updates", () => {
			const args = new lib.SourceMapSource(
				"h",
				"file.js",
				map,
				"orig",
				map,
			).getArgsAsBuffers();
			for (const item of args) {
				if (typeof item === "object" && item !== null && "length" in item) {
					assertPlain(item);
				}
			}
			/** @type {(string | Uint8Array)[]} */
			const parts = [];
			const hash =
				/** @type {import("../lib/helpers/getFromStreamChunks").HashLike} */ (
					/** @type {unknown} */ ({
						/**
						 * @param {string | Uint8Array} data data
						 * @returns {unknown} hash
						 */
						update(data) {
							parts.push(data);
							return hash;
						},
					})
				);
			const chunk = "x".repeat(9000);
			const many = new lib.CachedSource(
				new lib.ConcatSource(
					...Array.from({ length: 15 }, () => new lib.RawSource(chunk)),
				),
			);
			many.updateHash(hash);
			const big = new lib.CachedSource(new lib.RawSource("y".repeat(20000)));
			big.updateHash(hash);
			for (const data of [many.getCachedData(), big.getCachedData()]) {
				for (const part of data.hash || []) assertPlain(part);
			}
			const plainSource = new lib.CachedSource(
				/** @type {import("../lib/Source")} */ (
					/** @type {unknown} */ ({ source: () => "z é" })
				),
			);
			assertPlain(plainSource.buffer());
		});

		it("decodes cached bytes for a missed map", () => {
			const original = new lib.OriginalSource("a é\nb\n", "a.js");
			const cached = new lib.CachedSource(original);
			cached.source();
			cached.buffer();
			cached.map();
			const data = cached.getCachedData();
			const restored = new lib.CachedSource(original, data);
			const result = restored.sourceAndMap({ columns: false });
			assert.strictEqual(result.source, "a é\nb\n");
			assert.deepStrictEqual(result.map, original.map({ columns: false }));
		});

		it("streams byte sources before reading them", () => {
			assert.deepStrictEqual(
				new lib.OriginalSource(te.encode("a\nb"), "a.js").map(),
				new lib.OriginalSource("a\nb", "a.js").map(),
			);
			const lossy = new lib.RawSource(te.encode("c \uFFFD"), true);
			lossy.source();
			lossy.buffer();
			lossy.clearCache();
			assert.strictEqual(lossy.source(), "c \uFFFD");
			assertPlain(lossy.buffer());
		});

		it("uses the typed-array helpers", () => {
			assert.strictEqual(helpers.hasBuffer, false);
			assert.strictEqual(helpers.StoredBytes, Uint8Array);
			const view = helpers.toStoredBytes(te.encode("ab"));
			assertPlain(view);
			assertPlain(helpers.encodeUtf8Stored("é"));
			assert.strictEqual(helpers.utf8ByteLength("é😀"), 6);
			assertPlain(helpers.concatBytesStored([plain("a"), plain("b")]));
			assert.strictEqual(helpers.decodeUtf8(plain("é")), "é");
			assert.strictEqual(
				bare.decodeUtf8(plain("é")),
				"é",
				"falls back to Buffer only when it exists",
			);
		});

		it("reads Uint8Array source maps", () => {
			assert.deepStrictEqual(
				lib.util.sourceMap.originalPositionFor(te.encode(mapString), 1, 0),
				require("../").util.sourceMap.originalPositionFor(map, 1, 0),
			);
		});
	});
}
