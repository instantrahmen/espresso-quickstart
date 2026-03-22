<script>
	import Sidebar from '$lib/components/layout/nav/nav.svelte';
	import { NAV_LINKS } from '$lib/config/navlinks';

	let { children } = $props();
</script>

<div class="flex h-dvh">
	<Sidebar links={NAV_LINKS}>
		<main class="flex-1 overflow-y-auto p-2">
			{@render children?.()}
		</main>
	</Sidebar>
</div>

<style>
</style>
