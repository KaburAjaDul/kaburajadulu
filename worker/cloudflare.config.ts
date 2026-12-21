import { bindings, defineConfig } from "cf/config";

// `cf deploy` runs from this folder. Production is the default mode; staging
// is `--mode staging` (the former Wrangler `env.staging`). The Astro build in
// ../dist must exist first (`bun run build`).
export default defineConfig((ctx) => {
	switch (ctx.mode) {
		case "staging": {
			return {
				worker: {
					name: "kaburajadulu-staging",
					compatibilityDate: "2026-08-11",
					entrypoint: "index.ts",
					workersDev: true,
					previewUrls: true,
					assets: {
						notFoundHandling: "404-page",
						runWorkerFirst: true,
					},
					env: {
						ENVIRONMENT: bindings.text("staging"),
						KAD_PROJECTION_KEY_ID: bindings.text("staging-2026-08-11"),
						KAD_PROJECTION_PUBLIC_KEY_SPKI_BASE64: bindings.text(
							"MCowBQYDK2VwAyEAXpGcjj/i8JoY3lc86fJWDax3wvYZrWlMQj7GtOgg7C4=",
						),
						AGENDA_DB: bindings.d1({
							name: "kaburajadulu-staging-agenda",
							id: "74167679-9c66-413f-acad-980670202024",
						}),
						ASSETS: bindings.assets(),
					},
				},
			};
		}
		default: {
			return {
				worker: {
					name: "kaburajadulu",
					compatibilityDate: "2026-08-11",
					entrypoint: "index.ts",
					workersDev: true,
					previewUrls: true,
					// Attached in the account (not in the old Wrangler config); declared so
					// that a deploy keeps them, with the live previews setting.
					domains: [
						{ hostname: "kaburajadulu.com", production: true, previews: false },
						{ hostname: "www.kaburajadulu.com", production: true, previews: false },
					],
					assets: {
						notFoundHandling: "404-page",
						runWorkerFirst: [
							"/api/*",
							"/internal/*",
							"/healthz",
							"/readyz",
							"/robots.txt",
							"/sitemap.xml",
						],
					},
					env: {
						ASSETS: bindings.assets(),
					},
				},
			};
		}
	}
});
