import { defineConfig } from "eslint/config";
import config from "eslint-config-webpack";

export default defineConfig([
	{
		extends: [config],
	},
	{
		// Use `unknown` or an exact type instead of `any`
		files: ["**/*.{js,mjs}"],
		rules: {
			"jsdoc/reject-any-type": "error",
		},
	},
	{
		// Tests and benchmarks call `Source#map()` only for the work it does;
		// the rule takes it for `Array#map()`.
		files: ["test/**/*.js", "benchmark/**/*.{js,mjs}"],
		rules: {
			"unicorn/no-unused-builtin-method-return": "off",
		},
	},
	{
		// Tests use short names, and APIs that old Node.js versions lack behind
		// feature checks.
		files: ["test/**/*.js"],
		rules: {
			"id-length": "off",
			"n/no-unsupported-features/node-builtins": "off",
		},
	},
	{
		// `@changesets/*` packages are ESM-only and expose just an `exports`
		// map, which the `import-x` plugin's resolver can't follow.
		files: [".changeset/**/*.mjs"],
		rules: {
			"import-x/no-unresolved": ["error", { ignore: ["^@changesets/"] }],
		},
	},
	{
		// Benchmarks run only on a modern LTS Node (see .github/workflows/benchmarks.yml)
		// so we disable the engine-version-aware rules and other style checks
		// that don't make sense for benchmark entry points.
		files: ["benchmark/**/*.{js,mjs}"],
		languageOptions: {
			sourceType: "module",
			ecmaVersion: "latest",
		},
		rules: {
			"no-console": "off",
			"no-new": "off",
			"n/hashbang": "off",
			"n/no-unsupported-features/es-syntax": "off",
			"n/no-unsupported-features/es-builtins": "off",
			"n/no-unsupported-features/node-builtins": "off",
			"n/no-process-exit": "off",
			"jsdoc/require-jsdoc": "off",
			"jsdoc/require-param-description": "off",
			"jsdoc/require-param-type": "off",
			"jsdoc/require-returns": "off",
			"jsdoc/no-blank-blocks": "off",
			"jsdoc/tag-lines": "off",
		},
	},
	{
		// TypeScript syntax, which only `tsc` checks, as for `types.d.ts`
		ignores: ["test/types.ts"],
	},
]);
