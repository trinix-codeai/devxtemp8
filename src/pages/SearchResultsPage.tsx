import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import HotelFilters from '../components/hotels/HotelFilters';
import HotelGrid from '../components/hotels/HotelGrid';
import Button from '../components/common/Button';

const SearchResultsPage = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [isFiltersOpen, setIsFiltersOpen] = useState(false);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-navy mb-2">
                        {query ? `Search results for "${query}"` : 'Explore All Hotels'}
                    </h1>
                    <p className="text-gray-600">Find the perfect stay matching your criteria</p>
                </div>
                <div className="flex items-center gap-4">
                    <Button
                        variant="outline"
                        className="md:hidden flex items-center gap-2"
                        onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                    >
                        <SlidersHorizontal className="w-4 h-4" />
                        Filters
                    </Button>
                    <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500 font-medium">Sort by:</span>
                        <select className="border border-gray-300 rounded-lg py-2 px-3 text-sm focus:ring-teal focus:border-teal outline-none bg-white">
                            <option>Recommended</option>
                            <option>Price (Low to High)</option>
                            <option>Price (High to Low)</option>
                            <option>Guest Rating</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Filters Sidebar */}
                <div className={`w-full md:w-64 flex-shrink-0 ${isFiltersOpen ? 'block' : 'hidden md:block'}`}>
                    <HotelFilters />
                </div>

                {/* Results Grid */}
                <div className="flex-1">
                    <HotelGrid query={query} />
                </div>
            </div>
        </div>
    );
};

export default SearchResultsPage;
