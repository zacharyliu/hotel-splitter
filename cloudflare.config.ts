import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "hotel-splitter",
		compatibilityDate: "2025-11-09",
		entrypoint: "worker/index.ts",
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "single-page-application",
		},
		domains: [
			"hotel-splitter.dogsmilex.com",
		],
	},
});
