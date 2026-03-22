import { resolve } from '$app/paths';
import type { NavLinks } from '$lib/components/layout/nav/nav-types';
import { HouseIcon, HeartIcon, Settings2Icon } from '@lucide/svelte';

export const NAV_LINKS: NavLinks = {
	general: [
		{ label: 'Home', href: '/app', icon: HouseIcon, showTab: true },
		{ label: 'Favorites', href: '/app/favorites', icon: HeartIcon, showTab: true },
		{ label: 'Settings', href: '/app/settings', icon: Settings2Icon, showTab: true },
	],
};
