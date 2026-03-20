import { resolve } from '$app/paths';
import type { NavLinks } from '$lib/components/layout/sidebar/sidebar-types';
import { BookIcon, PopcornIcon, TvIcon } from '@lucide/svelte';

export const NAV_LINKS: NavLinks = {
	general: [
		{ label: 'Home', href: resolve('/app'), icon: BookIcon },
		{ label: 'Movies', href: '/#', icon: PopcornIcon },
		{ label: 'Television', href: '/#', icon: TvIcon },
	],
};
