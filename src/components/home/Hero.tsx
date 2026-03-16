import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users } from 'lucide-react';
import Button from '../common/Button';

const Hero = () => {
    const navigate = useNavigate();
    const [destination, setDestination] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (destination) {
            navigate(`/search?q=${encodeURIComponent(destination)}`);
        } else {
            navigate('/search');
        }
    };

    return (
        <div className="relative bg-navy overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?auto=format&fit=crop&w=2000&q=80"
                    alt="Luxury Hotel"
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                <div className="text-center md:text-left max-w-3xl">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                        Find your perfect stay across the world's best <span className="text-teal text-transparent bg-clip-text bg-gradient-to-r from-teal to-green-400">destinations</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-10 max-w-2xl">
                        From the bustling streets of Tokyo to the serene beaches of Maldives,
                        discover exclusive deals on premium hotels, resorts, and villas.
                    </p>

                    <form onSubmit={handleSearch} className="bg-white p-2 rounded-2xl shadow-xl flex flex-col md:flex-row gap-2 max-w-4xl">
                        <div className="flex-1 flex items-center px-4 py-3 md:border-r border-gray-100">
                            <MapPin className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0" />
                            <input
                                type="text"
                                placeholder="Where are you going?"
                                className="w-full flex-1 focus:outline-none text-gray-900 placeholder-gray-500 font-medium"
                                value={destination}
                                onChange={(e) => setDestination(e.target.value)}
                            />
                        </div>

                        <div className="flex-1 flex items-center px-4 py-3 md:border-r border-gray-100">
                            <Calendar className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0" />
                            <input
                                type="text"
                                placeholder="Check in - Check out"
                                className="w-full flex-1 focus:outline-none text-gray-900 placeholder-gray-500 font-medium"
                                readOnly
                            />
                        </div>

                        <div className="flex-1 flex items-center px-4 py-3">
                            <Users className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0" />
                            <input
                                type="text"
                                placeholder="Guests & Rooms"
                                className="w-full flex-1 focus:outline-none text-gray-900 placeholder-gray-500 font-medium"
                                readOnly
                            />
                        </div>

                        <Button type="submit" size="lg" className="w-full md:w-auto px-8 py-4 rounded-xl">
                            Search
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Hero;
