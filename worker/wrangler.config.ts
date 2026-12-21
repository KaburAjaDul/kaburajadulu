// Build settings for cf's Wrangler bundler (cf 1.2.0 has no other bundler for a
// Worker with code that is not built by Vite). `cf` runs Wrangler's bundler on
// worker/index.ts and uploads the Astro build in ../dist as the static assets.
import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({
	assetsDirectory: "../dist",
	types: { generate: false },
});
