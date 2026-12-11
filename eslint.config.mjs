import { defineConfig } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  { ignores: ["**/.next/**", "out/**", ".claude/**", "next-env.d.ts"] },
  {
    extends: [...nextCoreWebVitals],
  },
]);
