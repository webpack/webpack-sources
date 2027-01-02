// Checked by `npm run lint:types-test`, never executed.
import sources = require("../types");

import internString = sources.util.stringBufferUtils.internString;

const all = [
	new sources.RawSource("a"),
	new sources.OriginalSource("a", "a.js"),
	new sources.SourceMapSource("a", "a.js"),
	new sources.CachedSource(new sources.RawSource("a")),
	new sources.ConcatSource("a"),
	new sources.ReplaceSource(new sources.RawSource("a")),
	new sources.PrefixSource("a", "b"),
	new sources.SizeOnlySource(1),
] as const;

for (const source of all) {
	const bytes: Buffer = source.bytes();
	const bytesList: Buffer[] = source.bytesList();
	internString(bytes.toString("base64") + bytesList.length);
}

// The base class only promises a `Uint8Array`
const source: sources.Source = all[0];
const bytes: Uint8Array = source.bytes();
// @ts-expect-error not a Buffer
const buffer: Buffer = source.bytes();

class CustomSource extends sources.Source {
	source() {
		return "";
	}
}

const instantiate = (Class: typeof sources.Source): sources.Source =>
	new Class();

// The classes are also namespaces of their helper types
type HelperTypes = [
	sources.Source.ClearCacheOptions,
	sources.Source.HashLike,
	sources.Source.MapOptions,
	sources.Source.RawSourceMap,
	sources.Source.SourceAndMap,
	sources.Source.SourceValue,
	sources.CachedSource.BufferEntry,
	sources.CachedSource.BufferedMap,
	sources.CachedSource.BufferedMaps,
	sources.CachedSource.CachedData,
	sources.CachedSource.ScopesReplay,
	sources.CompatSource.SourceLike,
	sources.ConcatSource.Child,
	sources.ReplaceSource.Replacement,
];

const helperTypes: Partial<HelperTypes> = [];

export = { bytes, buffer, custom: instantiate(CustomSource), helperTypes };
