import type { Country } from '../types/country.types';
import type { Hotel, RoomType } from '../types/hotel.types';

export const mockCountries: Country[] = [
    {
        id: 'c1',
        name: 'India',
        code: 'IN',
        description: 'Incredible India - a land of cultural heritage and vibrant colors.',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80',
        flag: '🇮🇳',
        hotelCount: 1250,
        popularCities: ['Delhi', 'Mumbai', 'Goa', 'Jaipur'],
        currency: 'INR',
        language: 'Hindi, English'
    },
    {
        id: 'c2',
        name: 'Bali (Indonesia)',
        code: 'ID-BA',
        description: 'The Island of the Gods - a tropical paradise.',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
        flag: '🇮🇩',
        hotelCount: 840,
        popularCities: ['Ubud', 'Seminyak', 'Kuta', 'Canggu'],
        currency: 'IDR',
        language: 'Indonesian'
    },
    {
        id: 'c3',
        name: 'Japan',
        code: 'JP',
        description: 'Where ancient traditions meet modern technology.',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
        flag: '🇯🇵',
        hotelCount: 2100,
        popularCities: ['Tokyo', 'Kyoto', 'Osaka', 'Hokkaido'],
        currency: 'JPY',
        language: 'Japanese'
    },
    {
        id: 'c4',
        name: 'Thailand',
        code: 'TH',
        description: 'The Land of Smiles - pristine beaches and vibrant nightlife.',
        image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80',
        flag: '🇹🇭',
        hotelCount: 1650,
        popularCities: ['Bangkok', 'Phuket', 'Chiang Mai', 'Pattaya'],
        currency: 'THB',
        language: 'Thai'
    },
    {
        id: 'c5',
        name: 'United Arab Emirates',
        code: 'AE',
        description: 'Luxury, innovation, and endless sunshine.',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
        flag: '🇦🇪',
        hotelCount: 920,
        popularCities: ['Dubai', 'Abu Dhabi', 'Sharjah'],
        currency: 'AED',
        language: 'Arabic'
    },
    {
        id: 'c6',
        name: 'Singapore',
        code: 'SG',
        description: 'A global garden city of innovation and culinary delights.',
        image: 'https://images.unsplash.com/photo-1525625299496-e17f77977a41?auto=format&fit=crop&w=800&q=80',
        flag: '🇸🇬',
        hotelCount: 450,
        popularCities: ['Singapore'],
        currency: 'SGD',
        language: 'English, Malay'
    },
    {
        id: 'c7',
        name: 'Malaysia',
        code: 'MY',
        description: 'Truly Asia - diverse cultures and spectacular landscapes.',
        image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f0a?auto=format&fit=crop&w=800&q=80',
        flag: '🇲🇾',
        hotelCount: 780,
        popularCities: ['Kuala Lumpur', 'Penang', 'Langkawi'],
        currency: 'MYR',
        language: 'Malay'
    },
    {
        id: 'c8',
        name: 'Sri Lanka',
        code: 'LK',
        description: 'The Pearl of the Indian Ocean.',
        image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=800&q=80',
        flag: '🇱🇰',
        hotelCount: 520,
        popularCities: ['Colombo', 'Kandy', 'Galle'],
        currency: 'LKR',
        language: 'Sinhala, Tamil'
    },
    {
        id: 'c9',
        name: 'Vietnam',
        code: 'VN',
        description: 'Breathtaking nature and captivating history.',
        image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
        flag: '🇻🇳',
        hotelCount: 890,
        popularCities: ['Hanoi', 'Ho Chi Minh', 'Da Nang'],
        currency: 'VND',
        language: 'Vietnamese'
    },
    {
        id: 'c10',
        name: 'Maldives',
        code: 'MV',
        description: 'The ultimate luxury island escape.',
        image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
        flag: '🇲🇻',
        hotelCount: 160,
        popularCities: ['Malé'],
        currency: 'MVR',
        language: 'Dhivehi'
    }
];

export const mockRooms: RoomType[] = [
    {
        id: 'r1',
        hotelId: 'h1',
        name: 'Deluxe Ocean View',
        description: 'Spacious room with a beautiful view of the ocean.',
        basePrice: 200,
        maxAdults: 2,
        maxChildren: 1,
        bedConfiguration: '1 King Bed',
        amenities: ['Free WiFi', 'Balcony', 'Air Conditioning', 'Mini Bar'],
        images: ['https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80'],
        quantity: 10
    },
    {
        id: 'r2',
        hotelId: 'h1',
        name: 'Presidential Suite',
        description: 'Ultimate luxury with panoramic views.',
        basePrice: 850,
        maxAdults: 4,
        maxChildren: 2,
        bedConfiguration: '2 King Beds',
        amenities: ['Free WiFi', 'Balcony', 'Air Conditioning', 'Mini Bar', 'Private Pool'],
        images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'],
        quantity: 2
    }
];

export const mockHotels: Hotel[] = [
    {
        id: 'h1',
        countryId: 'c10',
        name: 'Azure Retreat Maldives',
        description: 'A luxurious overwater villa resort.',
        starRating: 5,
        guestRating: 9.8,
        reviewCount: 432,
        propertyType: 'Resort',
        address: {
            street: 'Atoll 5',
            city: 'Malé',
            state: 'Kaafu',
            zipCode: '20002',
            coordinates: { lat: 4.1755, lng: 73.5093 }
        },
        amenities: ['Pool', 'Spa', 'Restaurant', 'Free WiFi', 'Beachfront'],
        images: [
            'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
        ],
        featuredImage: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80',
        policies: {
            checkIn: '14:00',
            checkOut: '11:00',
            cancellation: 'Free cancellation up to 48 hours before check-in.'
        },
        rooms: [mockRooms[0], mockRooms[1]]
    },
    {
        id: 'h2',
        countryId: 'c3',
        name: 'Tokyo Neon Towers',
        description: 'Experience the heart of Shinjuku.',
        starRating: 4,
        guestRating: 8.9,
        reviewCount: 1205,
        propertyType: 'Hotel',
        address: {
            street: '1-1 Shinjuku',
            city: 'Tokyo',
            state: 'Tokyo',
            zipCode: '160-0022',
            coordinates: { lat: 35.6895, lng: 139.6917 }
        },
        amenities: ['Free WiFi', 'Gym', 'Restaurant', 'Bar'],
        images: ['https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?auto=format&fit=crop&w=800&q=80'],
        featuredImage: 'https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?auto=format&fit=crop&w=800&q=80',
        policies: {
            checkIn: '15:00',
            checkOut: '10:00',
            cancellation: 'Non-refundable.'
        }
    }
];
