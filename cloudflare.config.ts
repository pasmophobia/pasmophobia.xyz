import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'pasmophobia-xyz',
		compatibilityDate: '2026-12-09',
		domains: ['pasmophobia.xyz']
	}
});
