<script>
	import Sidebar from '$lib/components/layout/sidebar/sidebar.svelte';
	import { NAV_LINKS } from '$lib/config/navlinks';

	let { children } = $props();
</script>

<div class="app-layout">
	<Sidebar links={NAV_LINKS} />
	<main>
		{@render children?.()}
	</main>
</div>

<style>
	.app-layout {
		display: flex;
		height: 100vh;
	}

	main {
		flex: 1;
		overflow-y: auto;
		padding: 1rem;
	}
</style>
