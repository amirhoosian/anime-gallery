/* eslint-disable @typescript-eslint/no-var-requires, global-require, @typescript-eslint/no-require-imports */
const { FlatCompat } = require("@eslint/eslintrc");
const react = require("eslint-plugin-react");
const reactHooks = require("eslint-plugin-react-hooks");
const jsxA11y = require("eslint-plugin-jsx-a11y");

const compat = new FlatCompat({ baseDirectory: __dirname });

module.exports = [
	...compat.extends("next/core-web-vitals", "next/typescript"),
	{
		plugins: { react, "react-hooks": reactHooks, "jsx-a11y": jsxA11y },
		ignores: [
			"node_modules/**",
			".next/**",
			"out/**",
			"build/**",
			"next-env.d.ts",
		],
		rules: {
			"react/react-in-jsx-scope": "off",
			"react-hooks/rules-of-hooks": "error",
			"react-hooks/exhaustive-deps": "warn",
		},
	},
];
