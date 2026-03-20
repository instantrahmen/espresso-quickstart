<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/layout/header/header.svelte';
	import AuthProvider from '$features/auth/store/auth-provider.svelte';

	let { children, data } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<AuthProvider initialData={data.auth}>
	<Header />
	{@render children()}
</AuthProvider>
