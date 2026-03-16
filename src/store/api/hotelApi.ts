import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Hotel } from '../../types/hotel.types';
import type { Country } from '../../types/country.types';
import { mockHotels, mockCountries } from '../../utils/mockData';

export const hotelApi = createApi({
    reducerPath: 'hotelApi',
    baseQuery: fakeBaseQuery(),
    endpoints: (builder) => ({
        getCountries: builder.query<Country[], void>({
            queryFn: async () => {
                await new Promise((resolve) => setTimeout(resolve, 800));
                return { data: mockCountries };
            },
        }),
        getHotels: builder.query<Hotel[], { countryId?: string; query?: string }>({
            queryFn: async (arg) => {
                await new Promise((resolve) => setTimeout(resolve, 800));
                let data = mockHotels;
                if (arg?.countryId) {
                    data = data.filter(h => h.countryId === arg.countryId);
                }
                if (arg?.query) {
                    data = data.filter(h => h.name.toLowerCase().includes(arg.query!.toLowerCase()));
                }
                return { data };
            },
        }),
        getHotelById: builder.query<Hotel, string>({
            queryFn: async (id) => {
                await new Promise((resolve) => setTimeout(resolve, 800));
                const hotel = mockHotels.find(h => h.id === id);
                if (!hotel) return { error: { status: 404, data: 'Not found' } as any };
                return { data: hotel };
            },
        }),
    }),
});

export const { useGetCountriesQuery, useGetHotelsQuery, useGetHotelByIdQuery } = hotelApi;
