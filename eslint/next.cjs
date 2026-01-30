import react from "./react.cjs";

export default [
  ...react,
  {
    rules: {
      "@next/next/no-html-link-for-pages": "off"
    }
  }
];
