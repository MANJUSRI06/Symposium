import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Silence the stale caniuse-lite banner so `npm run build` output stays clean.
process.env.BROWSERSLIST_IGNORE_OLD_DATA ||= "1";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
});
