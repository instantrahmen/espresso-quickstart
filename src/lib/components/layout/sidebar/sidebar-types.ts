import type { Component } from 'svelte';

export type NavLink = {
	label: string;
	href: string;
	icon: Component;
};

export type NavLinks = { [label: string]: NavLink[] };
