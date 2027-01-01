/*
 * Runs after `tsc` in `npm run build:types`.
 *
 * For a file with `module.exports = value` and `@typedef`s TypeScript 7 emits
 *
 *   export = value;
 *   export type Options = { ... };
 *
 * Older TypeScript versions reject this (TS2309). Every version accepts the
 * types as members of a namespace that merges with the exported value:
 *
 *   export = value;
 *   type Options = { ... };
 *   declare namespace value { export { Options }; }
 */

import fs from "fs/promises";
import path from "path";

// npm runs scripts in the root of the package
const typesDir = path.resolve("types");

/**
 * @param {string} content content of a declaration file
 * @returns {string} content that every TypeScript version accepts
 */
const moveTypesToNamespace = (content) => {
	const exported = /^export = (\w+);$/m.exec(content);
	if (exported === null) return content;
	/** @type {string[]} */
	const names = [];
	const result = content.replace(
		/^export ((?:type|interface) (\w+))/gm,
		(_match, declaration, name) => {
			names.push(name);
			return declaration;
		},
	);
	if (/^export (?!= )/m.test(result)) {
		throw new Error("Unexpected export next to `export =`");
	}
	if (names.length === 0) return content;
	return `${result.trimEnd()}\ndeclare namespace ${exported[1]} {\n\texport { ${names.join(", ")} };\n}\n`;
};

for (const entry of await fs.readdir(typesDir, {
	recursive: true,
	withFileTypes: true,
})) {
	if (!entry.isFile()) continue;
	const file = path.join(entry.parentPath, entry.name);
	const content = await fs.readFile(file, "utf8");
	try {
		const result = moveTypesToNamespace(content);
		if (result !== content) await fs.writeFile(file, result);
	} catch (err) {
		throw new Error(`Cannot fix ${file}`, { cause: err });
	}
}
