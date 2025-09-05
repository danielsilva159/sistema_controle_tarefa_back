import { defineConfig } from "eslint/config";
import js from "@eslint/js";

export default defineConfig([
	{
		files: ["**/*.ts"],
		plugins: {
			js,
		},
		extends: ["js/recommended"],
		rules: {
			'prettier/prettier': 'error',
			"no-unused-vars": "warn",
			"no-undef": "warn",
		},
	},
]);