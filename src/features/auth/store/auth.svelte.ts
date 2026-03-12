import type { authClient } from '../client';
import { createStore, Store } from '$lib/utils/store';

export type AuthState = NonNullable<ReturnType<typeof authClient.useSession>['value']>;

export class AuthStore extends Store<AuthState> {}

const { initialize: initializeAuthStore, use: useAuthStore } = createStore<AuthState>(
	Symbol('AuthStore'),
	AuthStore
);

export { initializeAuthStore, useAuthStore };
