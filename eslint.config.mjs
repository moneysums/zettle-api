import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import jest from 'eslint-plugin-jest';

export default defineConfig([
	globalIgnores(['dist']),
	{
		files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
		plugins: { js, jest },

		extends: ['js/recommended'],
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
	},

	{
		files: ['**/*.{spec,test}.{js,mjs,cjs,ts,mts,cts}'],
		plugins: { js, jest },

		extends: ['js/recommended', 'jest/recommended'],
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
				...jest.environments.globals.globals,
			},
		},
	},

	tseslint.configs.recommended,
]);
