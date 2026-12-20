import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

/** @type {import('eslint').Linter.Config[]} */
const config = [
	...nextVitals,
	...nextTypescript,
	{
		ignores: ["src/generated/**"],
	},
	{
		rules: {
			"@next/next/no-img-element": "off",
			"react-hooks/exhaustive-deps": "warn",
		},
	},
];

export default config;
