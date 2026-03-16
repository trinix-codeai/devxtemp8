import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Bed, Check } from 'lucide-react';
import type { RoomType } from '../../types/hotel.types';
import Button from '../common/Button';

interface RoomSelectorProps {
    hotelId: string;
    rooms: RoomType[];
}

const RoomSelector = ({ hotelId, rooms }: RoomSelectorProps) => {
    const navigate = useNavigate();
    const [selectedRooms, setSelectedRooms] = useState<Record<string, number>>({});

    if (!rooms || rooms.length === 0) return null;

    const handleSelect = (roomId: string, action: 'add' | 'remove') => {
        setSelectedRooms(prev => {
            const current = prev[roomId] || 0;
            if (action === 'add') {
                return { ...prev, [roomId]: current + 1 };
            }
            if (current > 0) {
                return { ...prev, [roomId]: current - 1 };
            }
            return prev;
        });
    };

    const handleBookNow = () => {
        // Navigate to booking wizard
        navigate(`/book/${hotelId}`, { state: { selectedRooms } });
    };

    const totalSelectedRooms = Object.values(selectedRooms).reduce((a, b) => a + b, 0);

    return (
        <div className="space-y-6">
            {rooms.map(room => (
                <div key={room.id} className="border border-gray-200 rounded-2xl overflow-hidden flex flex-col md:flex-row bg-white">
                    <div className="md:w-1/3 h-48 md:h-auto">
                        <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 md:w-2/3 flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-navy">{room.name}</h3>
                            </div>
                            <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                                <div className="flex items-center">
                                    <Users className="w-4 h-4 mr-1.5 text-teal" />
                                    Sleeps {room.maxAdults}
                                </div>
                                <div className="flex items-center">
                                    <Bed className="w-4 h-4 mr-1.5 text-teal" />
                                    {room.bedConfiguration}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mb-4">
                                {room.amenities.map(amenity => (
                                    <div key={amenity} className="flex items-center text-sm text-gray-600">
                                        <Check className="w-4 h-4 text-green-500 mr-2" />
                                        {amenity}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-end justify-between mt-4 pt-4 border-t border-gray-100">
                            <div>
                                <span className="text-2xl font-bold text-teal">${room.basePrice}</span>
                                <span className="text-sm text-gray-500"> / night</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center border border-gray-300 rounded-lg">
                                    <button
                                        onClick={() => handleSelect(room.id, 'remove')}
                                        className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-navy hover:bg-gray-50 font-bold text-xl rounded-l-lg transition-colors"
                                    >
                                        -
                                    </button>
                                    <span className="w-10 text-center font-semibold text-navy">
                                        {selectedRooms[room.id] || 0}
                                    </span>
                                    <button
                                        onClick={() => handleSelect(room.id, 'add')}
                                        className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-navy hover:bg-gray-50 font-bold text-xl rounded-r-lg transition-colors"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Booking Drawer Action */}
            {totalSelectedRooms > 0 && (
                <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 shadow-lg z-40 transform translate-y-0 transition-transform duration-300">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 font-medium">{totalSelectedRooms} rooms selected</p>
                        </div>
                        <Button size="lg" onClick={handleBookNow}>
                            Reserve Now
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RoomSelector;
