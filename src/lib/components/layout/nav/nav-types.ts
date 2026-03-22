import { resolve } from '$app/paths';
import type { Component } from 'svelte';

export type AppPath = Parameters<typeof resolve>[number];

export type NavLink = {
	label: string;
	href: AppPath;
	icon: Component;
	showTab?: boolean;
};

export type NavLinks = { [label: string]: NavLink[] };
