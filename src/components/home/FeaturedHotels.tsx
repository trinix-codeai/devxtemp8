import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';
import { useGetHotelsQuery } from '../../store/api/hotelApi';
import { motion } from 'framer-motion';

const FeaturedHotels = () => {
    const { data: hotels, isLoading } = useGetHotelsQuery({});

    if (isLoading) {
        return (
            <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-80 bg-gray-200 animate-pulse rounded-2xl"></div>
                    ))}
                </div>
            </div>
        );
    }

    // Display only top 3 hotels for the featured section
    const featured = hotels?.slice(0, 3) || [];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">Trending Properties</h2>
                    <p className="text-gray-600">Experience world-class hospitality in these highly rated locations handpicked for you.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featured.map((hotel, idx) => (
                        <motion.div
                            key={hotel.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-shadow flex flex-col group cursor-pointer"
                        >
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={hotel.featuredImage}
                                    alt={hotel.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 flex items-center rounded-lg shadow-sm">
                                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                                    <span className="font-bold text-navy text-sm">{hotel.guestRating}</span>
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex items-center text-sm text-gray-500 mb-2">
                                    <MapPin className="w-4 h-4 mr-1 text-teal" />
                                    {hotel.address.city}, {hotel.address.state}
                                </div>
                                <h3 className="text-xl font-bold text-navy mb-2 line-clamp-1">{hotel.name}</h3>
                                <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-1">
                                    {hotel.description}
                                </p>
                                <div className="flex justify-between items-end border-t border-gray-100 pt-4">
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Starting from</p>
                                        <p className="text-xl font-bold text-teal">
                                            ${hotel.rooms?.[0]?.basePrice || 150} <span className="text-sm text-gray-400 font-normal">/ night</span>
                                        </p>
                                    </div>
                                    <Link
                                        to={`/hotel/${hotel.id}`}
                                        className="text-sm font-semibold text-navy hover:text-teal transition-colors"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedHotels;
