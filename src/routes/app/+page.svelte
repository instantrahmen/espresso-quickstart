<script lang="ts">
	import { authClient } from '$features/auth/client/client.svelte';
	import { useAuthStore } from '$features/auth/store/auth.svelte';
	// const session = authClient.useSession();

	const authStore = useAuthStore();
</script>

<div
	style="display: flex; flex-direction: column; gap: 10px; border-radius: 10px; border: 1px solid #4B453F; padding: 20px; margin-top: 10px;"
>
	<div>
		{#if authStore.state?.data}
			{@const authData = authStore.state.data}
			<div>
				<p>
					{authData.user.name}
				</p>
				<p>
					{authData.user.email}
				</p>
				<button
					onclick={async () => {
						await authClient.signOut();
					}}
				>
					Signout
				</button>
			</div>
		{:else}
			<button
				onclick={async () => {
					await authClient.signIn.social({
						provider: 'discord',
						callbackURL: `${window.location.origin}/app`,
					});
				}}
			>
				Continue with Discord
			</button>
		{/if}
	</div>
</div>
