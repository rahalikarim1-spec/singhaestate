import next from "eslint-config-next";
export default [
  ...next,
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", "tests/e2e.mjs", "research/**"] },
  { rules: { "react-hooks/set-state-in-effect": "off", "react-hooks/purity": "off" } },
];
