<script module lang="ts">
	export interface Props {
		links: NavLinks;
		children?: Snippet;
	}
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
	import type { Component, Snippet } from 'svelte';
	import { initializeSidebarStore, useSidebarStore } from './sidebar-state.svelte';
	import type { NavLinks } from './sidebar-types';

	const { children, links }: Props = $props();

	initializeSidebarStore({
		isOpen: true,
	});

	let sbStore = useSidebarStore();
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
			{#each Object.entries(links) as [category, categoryLinks] (category)}
				<Navigation.Group>
					<Navigation.Label class="pl-2 capitalize">{category}</Navigation.Label>
					<Navigation.Menu>
						{#each categoryLinks as link (link)}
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
