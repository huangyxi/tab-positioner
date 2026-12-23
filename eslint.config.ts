import { defineConfig } from 'eslint/config';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import tseslint from 'typescript-eslint';

export default defineConfig(
	{
		ignores: [
			'node_modules/',
			'dist/',
			'coverage/',
			'playwright-report/',
			'test-results/',
		],
	},
	{
		files: ['**/*.{ts,tsx}'],
		languageOptions: {
			parserOptions: {
				projectService: true,
			},
			globals: {
				console: 'readonly',
				chrome: 'readonly',
				browser: 'readonly',
				VERSION: 'readonly',
				api: 'readonly',
				process: 'readonly',
			},
		},
		plugins: {
			'simple-import-sort': simpleImportSort,
		},
		extends: [
			tseslint.configs.recommendedTypeChecked,
			// tseslint.configs.strictTypeChecked,
			// tseslint.configs.stylisticTypeChecked,
		],
		rules: {
			semi: ['error', 'always'],
			'no-trailing-spaces': 'error',
			'comma-dangle': ['error', 'always-multiline'],
			'eol-last': ['error', 'always'],
			quotes: [
				'error',
				'single',
				{
					avoidEscape: true,
					allowTemplateLiterals: true,
				},
			],
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '.*',
					varsIgnorePattern: '^_',
				},
			],
			'@typescript-eslint/consistent-type-imports': [
				'error',
				{
					prefer: 'type-imports',
					disallowTypeAnnotations: false,
				},
			],
			'@typescript-eslint/no-import-type-side-effects': 'error',
			'@typescript-eslint/switch-exhaustiveness-check': 'error',
			'simple-import-sort/imports': 'error',
			'simple-import-sort/exports': 'error',
		},
	},
);
