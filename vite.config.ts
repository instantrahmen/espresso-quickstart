import devtoolsJson from 'vite-plugin-devtools-json';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import Icons from 'unplugin-icons/vite';
import { varlockVitePlugin } from '@varlock/vite-integration';

export default defineConfig({
	plugins: [
		varlockVitePlugin(),
		tailwindcss(),
		sveltekit(),
		Icons({
			compiler: 'svelte',
		}),
		devtoolsJson(),
	],
});
