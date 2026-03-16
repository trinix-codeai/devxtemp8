import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import type { User } from '../../types/user.types';

export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        login: builder.mutation<{ user: User; token: string }, any>({
            queryFn: async (credentials) => {
                await new Promise((resolve) => setTimeout(resolve, 800));
                let role: 'Admin' | 'Agent' | 'Customer' = 'Customer';
                if (credentials.email?.includes('admin')) role = 'Admin';
                if (credentials.email?.includes('agent')) role = 'Agent';

                return {
                    data: {
                        user: { id: 'u1', name: 'Mock User', email: credentials.email || 'user@example.com', role },
                        token: 'mock-jwt-token'
                    }
                };
            },
        }),
    }),
});

export const { useLoginMutation } = authApi;
