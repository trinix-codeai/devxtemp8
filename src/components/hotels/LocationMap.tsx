import { MapPin } from 'lucide-react';

interface LocationMapProps {
    coordinates: { lat: number; lng: number };
    address: { street: string; city: string; state: string; zipCode: string };
}

const LocationMap = ({ address }: LocationMapProps) => {
    // Mock map rendering using a static image placeholder for simplicity in the mockup
    return (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="h-48 bg-gray-200 relative">
                <img
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80"
                    alt="Map placeholder"
                    className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-teal">
                        <MapPin className="w-5 h-5 text-teal" />
                    </div>
                </div>
            </div>
            <div className="p-5">
                <h3 className="font-bold text-navy mb-2">Location</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {address.street}, {address.city}<br />
                    {address.state} {address.zipCode}
                </p>
                <button className="text-teal text-sm font-semibold hover:underline">
                    View on Google Maps
                </button>
            </div>
        </div>
    );
};

export default LocationMap;
