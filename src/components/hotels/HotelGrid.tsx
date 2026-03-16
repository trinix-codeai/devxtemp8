import { Link } from 'react-router-dom';
import { Star, MapPin, Wifi, Coffee, Waves } from 'lucide-react';
import { useGetHotelsQuery } from '../../store/api/hotelApi';
import { motion } from 'framer-motion';
import Button from '../common/Button';

interface HotelGridProps {
    query?: string;
    countryId?: string;
}

const HotelGrid = ({ query, countryId }: HotelGridProps) => {
    const { data: hotels, isLoading } = useGetHotelsQuery({ query, countryId });

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-96 bg-gray-200 animate-pulse rounded-2xl"></div>
                ))}
            </div>
        );
    }

    if (!hotels || hotels.length === 0) {
        return (
            <div className="bg-white p-12 text-center rounded-2xl border border-gray-100">
                <h3 className="text-xl font-bold text-navy mb-2">No hotels found</h3>
                <p className="text-gray-500">Try adjusting your search criteria or removing some filters.</p>
            </div>
        );
    }

    // Helper to render some amenity icons
    const renderAmenityIcon = (amenity: string) => {
        switch (amenity) {
            case 'Free WiFi': return <Wifi className="w-4 h-4" />;
            case 'Restaurant': return <Coffee className="w-4 h-4" />;
            case 'Pool': case 'Private Pool': return <Waves className="w-4 h-4" />;
            default: return null;
        }
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {hotels.map((hotel, idx) => (
                    <motion.div
                        key={hotel.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-shadow flex flex-col group"
                    >
                        <div className="relative h-64 overflow-hidden">
                            <img
                                src={hotel.featuredImage}
                                alt={hotel.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-2 py-1 flex items-center rounded-lg shadow-sm">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                                <span className="font-bold text-navy text-sm block">{hotel.guestRating}</span>
                            </div>
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-center text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider">
                                <MapPin className="w-3.5 h-3.5 mr-1 text-teal" />
                                {hotel.address.city}, {hotel.address.state}
                            </div>
                            <h3 className="text-xl font-bold text-navy mb-2 line-clamp-1">{hotel.name}</h3>
                            <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-1">
                                {hotel.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {hotel.amenities.slice(0, 3).map(amenity => (
                                    <div key={amenity} className="flex items-center text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-md border border-gray-100">
                                        <span className="mr-1 text-teal">{renderAmenityIcon(amenity)}</span>
                                        {amenity}
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between items-end border-t border-gray-100 pt-4 mt-auto">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Starting from</p>
                                    <p className="text-2xl font-bold text-teal">
                                        ${hotel.rooms?.[0]?.basePrice || 150} <span className="text-sm text-gray-400 font-normal">/ night</span>
                                    </p>
                                </div>
                                <Link to={`/hotel/${hotel.id}`}>
                                    <Button>View Details</Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Pagination Mock */}
            <div className="flex justify-center mt-12">
                <div className="flex space-x-2">
                    <Button variant="outline" size="sm" disabled>Previous</Button>
                    <Button variant="primary" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">Next</Button>
                </div>
            </div>
        </div>
    );
};

export default HotelGrid;
