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
 *
 * It also emits nothing for `Class.prototype.bytes = Class.prototype.buffer`,
 * so `bytes()` would have the wider type of the base class. These members are
 * added back from the source file.
 */

import fs from "fs/promises";
import path from "path";

// npm runs scripts in the root of the package
const typesDir = path.resolve("types");
const libDir = path.resolve("lib");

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

/**
 * @param {string} content content of a declaration file
 * @param {string} source content of the source file
 * @returns {string} content with the members aliased on the prototype
 */
const addPrototypeAliases = (content, source) => {
	for (const [, name, alias, target] of source.matchAll(
		/^(\w+)\.prototype\.(\w+) = \1\.prototype\.(\w+);$/gm,
	)) {
		const start = content.search(new RegExp(`^declare class ${name}\\b`, "m"));
		const end = start === -1 ? -1 : content.indexOf("\n}", start);
		if (end === -1) throw new Error(`No declaration of class ${name}`);
		content = `${content.slice(0, end)}\n\t${alias}: ${name}["${target}"];${content.slice(end)}`;
	}
	return content;
};

for (const entry of await fs.readdir(typesDir, {
	recursive: true,
	withFileTypes: true,
})) {
	if (!entry.isFile()) continue;
	const file = path.join(entry.parentPath, entry.name);
	const content = await fs.readFile(file, "utf8");
	const source = await fs.readFile(
		path.join(libDir, path.relative(typesDir, file).replace(/\.d\.ts$/, ".js")),
		"utf8",
	);
	try {
		const result = addPrototypeAliases(moveTypesToNamespace(content), source);
		if (result !== content) await fs.writeFile(file, result);
	} catch (err) {
		throw new Error(`Cannot fix ${file}`, { cause: err });
	}
}
