import type { LayoutServerLoad } from './$types';

export const load = (async ({ locals }) => {
	return {
		auth: {
			session: locals.session,
			user: locals.user,
		},
	};
}) satisfies LayoutServerLoad;
