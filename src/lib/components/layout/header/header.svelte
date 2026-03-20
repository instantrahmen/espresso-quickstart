<script lang="ts">
	import { PanelLeftOpen } from '@lucide/svelte';
	import BaselineDiscordIcon from '~icons/ic/baseline-discord';
	import { AppBar } from '@skeletonlabs/skeleton-svelte';
	import { authClient } from '$features/auth/client/client.svelte';
	import { useAuthStore } from '$features/auth/store/auth.svelte';
	import { Avatar } from '@skeletonlabs/skeleton-svelte';

	const authStore = useAuthStore();
</script>

<AppBar class="p-4">
	<AppBar.Toolbar class="grid-cols-[auto_1fr_auto]">
		<AppBar.Lead>
			<button type="button" class="btn-icon btn-icon-lg hover:preset-tonal md:hidden"
				><PanelLeftOpen /></button
			>
		</AppBar.Lead>
		<AppBar.Headline>
			<p class="text-2xl">Quickstart</p>
		</AppBar.Headline>
		<AppBar.Trail>
			{#if authStore.state?.data?.user}
				{@const authData = authStore.state.data}

				<button class="m-0 btn" onclick={async () => await authClient.signOut()}>
					<span class="sr-only">{authData.user.name}</span>
					<Avatar class="aspect-square size-8 w-full">
						<Avatar.Image src={authData.user.image} alt={authData.user.name} />
						<Avatar.Fallback>{authData.user.name.slice(0, 2).toUpperCase()}</Avatar.Fallback>
					</Avatar>
				</button>
			{:else}
				<button
					type="button"
					class="btn bg-blurple btn-sm text-white hover:preset-tonal"
					onclick={async () => {
						await authClient.signIn.social({
							provider: 'discord',
							callbackURL: `${window.location.origin}/app`,
						});
					}}
				>
					<BaselineDiscordIcon class="size-6" />
					Continue with Discord
				</button>
			{/if}
		</AppBar.Trail>
	</AppBar.Toolbar>
</AppBar>
