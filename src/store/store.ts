import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import { hotelApi } from './api/hotelApi';
import { authApi } from './api/authApi';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        [hotelApi.reducerPath]: hotelApi.reducer,
        [authApi.reducerPath]: authApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }).concat(hotelApi.middleware, authApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
