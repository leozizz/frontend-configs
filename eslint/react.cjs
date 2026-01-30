import base from "./base.cjs";

export default [
  ...base,
  {
    rules: {
      "react/function-component-definition": [
        "error",
        {
          namedComponents: "arrow-function",
          unnamedComponents: "arrow-function"
        }
      ],
      "react/jsx-pascal-case": "error",
      "react/react-in-jsx-scope": "off"
    }
  }
];
