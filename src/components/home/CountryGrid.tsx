import { useGetCountriesQuery } from '../../store/api/hotelApi';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CountryGrid = () => {
    const { data: countries, isLoading } = useGetCountriesQuery();

    if (isLoading) {
        return (
            <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-navy mb-8">Popular Destinations</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-2xl"></div>
                    ))}
                </div>
            </div>
        );
    }

    if (!countries || countries.length === 0) return null;

    return (
        <section className="py-20 bg-warm-gray">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-navy mb-2">Explore Destinations</h2>
                        <p className="text-gray-600">Discover premium stays in our top 10 countries</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {countries.map((country, idx) => (
                        <motion.div
                            key={country.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <Link to={`/search?country=${country.id}`} className="group block relative h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                                <img
                                    src={country.image}
                                    alt={country.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-5 w-full">
                                    <div className="flex items-center space-x-2 mb-1">
                                        <span className="text-2xl">{country.flag}</span>
                                        <h3 className="text-white font-bold text-lg leading-tight">{country.name}</h3>
                                    </div>
                                    <p className="text-gray-300 text-sm">{country.hotelCount}+ properties</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CountryGrid;
