import { getContext, setContext } from 'svelte';

/**
 * A simple Store class that holds state and provides methods to set and get the state.
 * This is a basic implementation and can be extended with additional functionality as needed (e.g., subscriptions, derived state, etc.).
 */
export class Store<T> {
	state: T;

	constructor(initialState: T) {
		this.state = $state(initialState);
	}

	setState(newState: T) {
		this.state = newState;
	}

	getState() {
		return this.state;
	}
}

/**
 * Utility function to create a new store with context-based initialization and usage.
 * @param storeContextKey A unique symbol to identify the store context.
 * @param store The store class to be used for creating the store instance.
 * @returns An object with `initialize` and `use` methods for managing the store.
 */
export const createStore = <T>(storeContextKey: symbol, store: typeof Store<T>) => {
	return {
		initialize: (initialState: T) => {
			const newStore = new store(initialState);
			setContext(storeContextKey, newStore);
		},
		use: () => {
			const storeInstance = getContext<Store<T>>(storeContextKey);
			if (!storeInstance) {
				throw new Error(
					`${storeContextKey.toString()} context not found. Store must be initialized somewhere higher within the component tree before use.`
				);
			}
			return storeInstance;
		},
	};
};
