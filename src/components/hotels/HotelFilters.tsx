import { useState } from 'react';
import { Star } from 'lucide-react';
import Button from '../common/Button';

const HotelFilters = () => {
    const [priceRange, setPriceRange] = useState(500);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg text-navy">Filters</h3>
                <button className="text-sm text-teal font-medium hover:underline">Reset</button>
            </div>

            <div className="space-y-8">
                {/* Price Range */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Price per night</h4>
                    <input
                        type="range"
                        min="0"
                        max="1000"
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal"
                    />
                    <div className="flex justify-between text-sm text-gray-500 mt-2 font-medium">
                        <span>$0</span>
                        <span>Up to ${priceRange}</span>
                    </div>
                </div>

                {/* Star Rating */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Star Rating</h4>
                    <div className="space-y-2">
                        {[5, 4, 3].map((rating) => (
                            <label key={rating} className="flex items-center space-x-3 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-teal focus:ring-teal" />
                                <div className="flex items-center">
                                    {[...Array(rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                    ))}
                                    <span className="ml-2 text-sm text-gray-600">{rating} Stars</span>
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Property Type */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Property Type</h4>
                    <div className="space-y-2">
                        {['Hotel', 'Resort', 'Villa', 'Apartment'].map((type) => (
                            <label key={type} className="flex items-center space-x-3 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-teal focus:ring-teal" />
                                <span className="text-sm text-gray-600">{type}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Amenities */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Popular Amenities</h4>
                    <div className="space-y-2">
                        {['Free WiFi', 'Swimming Pool', 'Spa', 'Beachfront', 'Restaurant', 'Gym'].map((amenity) => (
                            <label key={amenity} className="flex items-center space-x-3 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-teal focus:ring-teal" />
                                <span className="text-sm text-gray-600">{amenity}</span>
                            </label>
                        ))}
                    </div>
                </div>

            </div>

            <Button className="w-full mt-8">Apply Filters</Button>
        </div>
    );
};

export default HotelFilters;
