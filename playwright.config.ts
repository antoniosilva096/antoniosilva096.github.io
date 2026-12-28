import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4329';

export default defineConfig({
	testDir: './tests',
	workers: 2,
	use: { baseURL, reducedMotion: 'reduce' },
	projects: (['chromium', 'firefox', 'webkit'] as const).map((browserName) => ({
		name: browserName, use: { browserName },
	})),
	webServer: {
		command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4329 --ignore-lock',
		url: baseURL,
	},
});
