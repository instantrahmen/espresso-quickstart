<script module lang="ts">
	import type { Snippet } from 'svelte';
	import type { NavLink, NavLinks } from './nav-types';

	export interface Props {
		links: NavLinks;
		children?: Snippet;
	}
</script>

<script lang="ts">
	import { resolve } from '$app/paths';
	import { PanelLeft } from '@lucide/svelte';
	import { cubicOut } from 'svelte/easing';
	import { crossfade } from 'svelte/transition';
	import { initializeSidebarStore, useSidebarStore } from './nav-state.svelte';
	import { useAuthStore } from '$features/auth/store/auth.svelte';
	import { page } from '$app/state';
	import { cn } from '$lib/utils';
	// import { authClient } from '$features/auth/client/client.svelte';

	const authStore = useAuthStore();

	const { children, links }: Props = $props();
	initializeSidebarStore({ isOpen: false });
	let sbStore = useSidebarStore();

	let sidebarToggle = $state<HTMLInputElement | null>(null);

	const linkEntries = $derived(Object.entries(links));
	const flattenedLinks = $derived(linkEntries.flatMap(([_, links]) => links));

	const [sendDockIndicator, receiveDockIndicator] = crossfade({
		duration: 220,
		easing: cubicOut,
		fallback(node) {
			return {
				duration: 180,
				easing: cubicOut,
				css: (t) => `opacity: ${t}; transform: scale(${0.96 + t * 0.04});`,
			};
		},
	});

	const toggleSidebar = () => {
		if (sidebarToggle) {
			sbStore.state.isOpen = !sbStore.state.isOpen;
		}
	};
</script>

<div class="drawer md:drawer-open">
	<input
		id="drawer"
		type="checkbox"
		bind:checked={sbStore.state.isOpen}
		class="drawer-toggle"
		bind:this={sidebarToggle}
	/>
	<div class="drawer-content transition-all">
		{@render children?.()}
	</div>

	<div class="drawer-side is-drawer-close:overflow-visible">
		<button aria-label="close sidebar" class="drawer-overlay md:hidden" onclick={toggleSidebar}
		></button>

		<div
			class="m-2 flex h-[calc(100dvh-16px)] flex-col items-start rounded-box bg-base-100/90 p-0 shadow-sm backdrop-blur-3xl is-drawer-close:w-14 is-drawer-open:w-64"
		>
			<ul class="menu w-full grow">
				{#each linkEntries as [category, categoryLinks] (category)}
					{#each categoryLinks as link (`sb-category-link-${link.label}-${link.href}`)}
						{@const LinkIcon = link.icon}
						{@const isActive = page.url.pathname === link.href}
						<li>
							<a
								href={resolve(link.href)}
								class={cn(
									'relative bg-none! is-drawer-close:tooltip is-drawer-close:tooltip-right',
									{
										// 'bg-base-300/50': isActive,
									}
								)}
								data-tip={link.label}
							>
								<LinkIcon class="my-1.5 inline-block size-4" />
								<span class="is-drawer-close:hidden">{link.label}</span>
								{#if isActive}
									<div
										class="sidebar-active-indicator absolute top-0 left-0 -z-10 h-full w-full rounded-full bg-base-300/50"
										in:receiveDockIndicator={{ key: 'sidebar-active-indicator' }}
										out:sendDockIndicator={{ key: 'sidebar-active-indicator' }}
									></div>
								{/if}
							</a>
						</li>
					{/each}
				{/each}

				<!-- bottom of sidebar -->
				<li class="mt-auto justify-self-end">
					<button
						class="is-drawer-close:tooltip is-drawer-close:tooltip-right"
						onclick={toggleSidebar}
					>
						<PanelLeft class="my-1.5 inline-block size-4" />
					</button>
				</li>
				{#if authStore.state?.data?.user}
					{@const authData = authStore.state.data}

					<li class="justify-self-end">
						<button
							class="flex rounded-box is-drawer-close:tooltip is-drawer-close:tooltip-right"
							onclick={toggleSidebar}
						>
							<img
								src={authData.user.image}
								alt="User Avatar"
								class="my-1.5 inline-block size-4 scale-150 rounded-full object-cover"
							/>
							<span class="ml-1.5 flex-1 is-drawer-close:hidden">{authData.user.name}</span>
						</button>
					</li>
				{/if}
			</ul>
		</div>
	</div>
</div>

<div class="glass-dock md:hidden">
	<nav>
		{#each flattenedLinks as link (`sb-dock-link-${link.label}-${link.href}`)}
			{@const LinkIcon = link.icon}
			{@const isActive = page.url.pathname === link.href}
			<a
				href={resolve(link.href)}
				class={cn('flex flex-col items-center text-sm', {
					'dock-active-item': isActive,
				})}
				data-tip={link.label}
			>
				<LinkIcon class="size-6" />
				<span class="dock-label">{link.label}</span>
				{#if isActive}
					<div
						class="dock-active-indicator"
						in:receiveDockIndicator={{ key: 'dock-active-indicator' }}
						out:sendDockIndicator={{ key: 'dock-active-indicator' }}
					></div>
				{/if}
			</a>
		{/each}
	</nav>
</div>
