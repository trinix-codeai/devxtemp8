import { useParams } from 'react-router-dom';
import { MapPin, Star, Check, ShieldCheck } from 'lucide-react';
import { useGetHotelByIdQuery } from '../store/api/hotelApi';
import ImageGallery from '../components/hotels/ImageGallery';
import RoomSelector from '../components/hotels/RoomSelector';
import LocationMap from '../components/hotels/LocationMap';
import Button from '../components/common/Button';

const HotelDetailsPage = () => {
    const { id } = useParams<{ id: string }>();
    const { data: hotel, isLoading, isError } = useGetHotelByIdQuery(id || '');

    if (isLoading) {
        return <div className="min-h-screen py-24 flex justify-center"><div className="w-12 h-12 border-4 border-teal border-t-transparent rounded-full animate-spin"></div></div>;
    }

    if (isError || !hotel) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-navy mb-2">Hotel not found</h2>
                <p className="text-gray-500">The property you're looking for might have been removed or doesn't exist.</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="bg-teal/10 text-teal px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                            {hotel.propertyType}
                        </span>
                        <div className="flex text-yellow-500">
                            {[...Array(hotel.starRating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-current" />
                            ))}
                        </div>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-navy mb-2">{hotel.name}</h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center">
                            <MapPin className="w-4 h-4 text-teal mr-1" />
                            {hotel.address.street}, {hotel.address.city}, {hotel.address.state}
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="bg-navy text-white px-2 py-0.5 rounded font-bold">{hotel.guestRating}</span>
                            <span>Exceptional ({hotel.reviewCount} reviews)</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                    <p className="text-sm text-gray-500">Price from</p>
                    <div className="text-3xl font-extrabold text-teal">
                        ${hotel.rooms?.[0]?.basePrice || 150}
                        <span className="text-sm font-normal text-gray-400"> / night</span>
                    </div>
                    <Button onClick={() => window.scrollTo({ top: document.getElementById('rooms')?.offsetTop, behavior: 'smooth' })}>
                        Select Rooms
                    </Button>
                </div>
            </div>

            {/* Gallery */}
            <ImageGallery images={hotel.images} />

            {/* Main Content & Sidebar Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <h2 className="text-2xl font-bold text-navy mb-4">About this property</h2>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            {hotel.description}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-navy mb-6">Popular Amenities</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6">
                            {hotel.amenities.map((amenity: string) => (
                                <div key={amenity} className="flex items-center text-gray-700">
                                    <Check className="w-5 h-5 text-teal mr-3 flex-shrink-0" />
                                    {amenity}
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="rooms">
                        <h2 className="text-2xl font-bold text-navy mb-6">Available Rooms</h2>
                        <RoomSelector hotelId={hotel.id} rooms={hotel.rooms || []} />
                    </section>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
                        <h3 className="font-bold text-lg text-navy mb-4 flex items-center">
                            <ShieldCheck className="w-5 h-5 text-teal mr-2" />
                            Property Policies
                        </h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex justify-between border-b border-gray-50 pb-2">
                                <span className="text-gray-500">Check-in</span>
                                <span className="font-medium text-navy">After {hotel.policies.checkIn}</span>
                            </li>
                            <li className="flex justify-between border-b border-gray-50 pb-2">
                                <span className="text-gray-500">Check-out</span>
                                <span className="font-medium text-navy">Before {hotel.policies.checkOut}</span>
                            </li>
                            <li>
                                <span className="text-gray-500 block mb-1">Cancellation</span>
                                <span className="font-medium text-navy">{hotel.policies.cancellation}</span>
                            </li>
                        </ul>
                    </div>

                    <LocationMap coordinates={hotel.address.coordinates} address={hotel.address} />
                </div>
            </div>
        </div>
    );
};

export default HotelDetailsPage;
