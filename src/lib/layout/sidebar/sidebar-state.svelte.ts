import { Store, createStore } from '$lib/utils/store';

const SIDEBAR_STATE_CONTEXT_KEY = Symbol('SidebarState');

export type SidebarState = {
	isOpen: boolean;
};

export class SidebarStore extends Store<SidebarState> {}

const { initialize: initializeSidebarStore, use: useSidebarStore } = createStore<SidebarState>(
	SIDEBAR_STATE_CONTEXT_KEY,
	SidebarStore
);

export { initializeSidebarStore, useSidebarStore };
