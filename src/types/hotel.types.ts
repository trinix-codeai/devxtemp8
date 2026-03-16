export type PropertyType = 'Hotel' | 'Resort' | 'Villa' | 'Apartment';

export interface Amenity {
    id: string;
    name: string;
    icon: string;
}

export interface RoomType {
    id: string;
    hotelId: string;
    name: string;
    description: string;
    basePrice: number;
    maxAdults: number;
    maxChildren: number;
    bedConfiguration: string;
    amenities: string[];
    images: string[];
    quantity: number;
}

export interface Hotel {
    id: string;
    countryId: string;
    name: string;
    description: string;
    starRating: number;
    guestRating: number;
    reviewCount: number;
    propertyType: PropertyType;
    address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        coordinates: {
            lat: number;
            lng: number;
        };
    };
    amenities: string[];
    images: string[];
    featuredImage: string;
    policies: {
        checkIn: string;
        checkOut: string;
        cancellation: string;
    };
    rooms?: RoomType[];
}
