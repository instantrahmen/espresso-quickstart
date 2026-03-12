<script module lang="ts">
	// import 
	export type Link = {
		label: string;
		href: string;
		icon: LucideIcon;
	};
</script>

<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		BookIcon,
		HouseIcon,
		PopcornIcon,
		SettingsIcon,
		SkullIcon,
		TvIcon,
		
	} from '@lucide/svelte';
	import { Navigation } from '@skeletonlabs/skeleton-svelte';
	import type { Snippet } from 'svelte';
	import { initializeSidebarStore, useSidebarStore } from './sidebar-state.svelte';

	const { children }: { children?: Snippet } = $props();

	initializeSidebarStore({
		isOpen: true,
	});

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	let sbStore = useSidebarStore();

	const linksSidebar = {
		general: [
			{ label: 'Home', href: resolve('/app'), icon: BookIcon },
			{ label: 'Movies', href: '/#', icon: PopcornIcon },
			{ label: 'Television', href: '/#', icon: TvIcon },
		],
	};
</script>

<div class="grid h-full w-full grid-cols-[auto_1fr] items-stretch border border-surface-200-800">
	<!-- --- -->
	<Navigation layout="sidebar" class="grid grid-rows-[auto_1fr_auto] gap-4">
		<Navigation.Header>
			<a href={resolve('/app')} class="btn-icon btn-icon-lg preset-filled-primary-500">
				<SkullIcon class="size-6" />
			</a>
		</Navigation.Header>
		<Navigation.Content>
			<Navigation.Group>
				<Navigation.Menu>
					<Navigation.TriggerAnchor href="/">
						<HouseIcon class="size-4" />
						<Navigation.TriggerText>Home</Navigation.TriggerText>
					</Navigation.TriggerAnchor>
				</Navigation.Menu>
			</Navigation.Group>
			{#each Object.entries(linksSidebar) as [category, links] (category)}
				<Navigation.Group>
					<Navigation.Label class="pl-2 capitalize">{category}</Navigation.Label>
					<Navigation.Menu>
						{#each links as link (link)}
							{@const Icon = link.icon}
							<Navigation.TriggerAnchor href={link.href} title={link.label} aria-label={link.label}>
								<Icon class="size-4" />
								<Navigation.TriggerText>{link.label}</Navigation.TriggerText>
							</Navigation.TriggerAnchor>
						{/each}
					</Navigation.Menu>
				</Navigation.Group>
			{/each}
		</Navigation.Content>
		<Navigation.Footer>
			<Navigation.TriggerAnchor href="/" title="Settings" aria-label="Settings">
				<SettingsIcon class="size-4" />
				<Navigation.TriggerText>Settings</Navigation.TriggerText>
			</Navigation.TriggerAnchor>
		</Navigation.Footer>
	</Navigation>

	{@render children?.()}
</div>
