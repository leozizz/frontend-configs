import eslintPluginImport from "eslint-plugin-import";
import eslintPluginPrettier from "eslint-plugin-prettier/recommended";

export default [
  eslintPluginPrettier,
  {
    ignores: ["dist", "build", "node_modules"]
  },
  {
    plugins: {
      import: eslintPluginImport
    },
    rules: {
      // 🚫 any
      "@typescript-eslint/no-explicit-any": "error",

      // 🚫 unused
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_" }
      ],
      "unused-imports/no-unused-imports": "error",

      // 🔀 imports
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling"],
            "index"
          ],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true }
        }
      ],

      // 🧠 funções
      "func-style": ["error", "expression"],
      "arrow-body-style": ["error", "as-needed"]
    }
  }
];
