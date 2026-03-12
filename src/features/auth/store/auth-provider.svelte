<script module lang="ts">
	import type { Session, User } from 'better-auth';
	import { onMount, type Snippet } from 'svelte';

	export type Props = {
		children: Snippet;
		initialData?: {
			session: Session;
			user: User;
		};
	};
</script>

<script lang="ts">
	import { authClient } from '$features/auth/client';
	import { initializeAuthStore, useAuthStore, type AuthState } from './auth.svelte';

	const { initialData, children }: Props = $props();

	let firstUpdate = $state(true);
	const clientSession = authClient.useSession();

	const getAuthData = (): AuthState => {
		if (clientSession.value?.isPending && initialData) {
			return { ...clientSession.value, data: initialData, isPending: false };
		}
		return $clientSession;
	};

	initializeAuthStore(getAuthData());

	const authData = useAuthStore();

	onMount(() => {
		let _authData = getAuthData();
		console.log('Initial auth data:', _authData);
		authData.setState(_authData);

		clientSession.subscribe((session) => {
			if (firstUpdate) {
				firstUpdate = false;
				return;
			}
			authData.setState(session);
		});
	});
</script>

{@render children()}
