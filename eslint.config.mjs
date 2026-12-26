import eslint from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import playwright from 'eslint-plugin-playwright';
import tseslint from 'typescript-eslint';

export default defineConfig(
  // Skip the reports and results that Playwright generates.
  globalIgnores(['playwright-report/', 'test-results/', 'blob-report/']),

  // Common JavaScript mistakes, such as a leftover debugger or unused variable.
  eslint.configs.recommended,

  // TypeScript mistakes, such as a missing await or using the "any" type.
  {
    files: ['**/*.ts'],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      // Lets ESLint read our types. It needs them to spot a missing await.
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },

  // Playwright mistakes, such as fixed waits, a leftover test.only, or a test with no expect.
  {
    files: ['src/**/*.ts', 'tests/**/*.ts'],
    extends: [playwright.configs['flat/recommended']],
  },

  // Our own rule for src: page classes do not contain assertions.
  {
    files: ['src/**/*.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          // Matches expect(), expect.soft() and expect.poll().
          selector:
            'CallExpression:matches([callee.name="expect"], [callee.object.name="expect"][callee.property.name=/^(soft|poll)$/])',
          message: 'Assertions stay in the specs. Expose the locator instead.',
        },
      ],
    },
  },

  // Our own rules for spec files.
  {
    files: ['tests/**/*.spec.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          // Matches locator(), frameLocator() and every getBy...(), such as getByRole().
          selector: 'CallExpression[callee.property.name=/^(locator|frameLocator|getBy[A-Z].*)$/]',
          message: 'Specs do not create locators. Add it to a page or component class.',
        },
        {
          // Matches "new" with a name ending in Page, Component or Client, such as new LoginPage().
          selector: 'NewExpression[callee.name=/(Page|Component|Client)$/]',
          message: 'Get page objects and API clients from fixtures.',
        },
      ],
    },
  },

  // Turns off ESLint's formatting rules, because Prettier handles formatting. Keep this last.
  prettier,
);
