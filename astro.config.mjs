// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Static build — the Worker just serves ./dist as assets.
  output: 'static'
});
