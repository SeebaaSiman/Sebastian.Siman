import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";

// el formato lo maneja Prettier
export default [
  { ignores: ["dist", "node_modules", ".local", "lighthouse-reports"] },
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: globals.browser,
    },
    plugins: {
      react,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      // si no, marca como sin usar a los componentes que solo aparecen en JSX
      "react/jsx-uses-vars": "error",
      // los props que no se usan suelen ser intencionales
      "no-unused-vars": ["error", { args: "none", ignoreRestSiblings: true }],
    },
  },
  {
    // archivos de configuración y scripts que corren en Node    files: ["*.config.js", "scripts/**/*.js"],
    languageOptions: { globals: globals.node },
  },
];
