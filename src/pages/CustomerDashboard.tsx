import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Search } from 'lucide-react';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';

const mockBookings = [
    {
        id: 'BKG-7829X1',
        hotelName: 'Azure Retreat Maldives',
        location: 'Malé, Maldives',
        checkIn: 'Oct 15, 2026',
        checkOut: 'Oct 18, 2026',
        status: 'Upcoming',
        price: 1250,
        image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=400&q=80',
    },
    {
        id: 'BKG-3492Y7',
        hotelName: 'Tokyo Neon Towers',
        location: 'Tokyo, Japan',
        checkIn: 'Mar 10, 2026',
        checkOut: 'Mar 15, 2026',
        status: 'Completed',
        price: 980,
        image: 'https://images.unsplash.com/photo-1542314831-c6a4d14d8c85?auto=format&fit=crop&w=400&q=80',
    }
];

const CustomerDashboard = () => {
    const { user } = useAuth();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="flex justify-between items-end border-b border-gray-200 pb-6 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-navy mb-2">My Dashboard</h1>
                    <p className="text-gray-600">Welcome back, {user?.name || 'Guest'}</p>
                </div>
                <Link to="/search">
                    <Button variant="outline" className="flex items-center">
                        <Search className="w-4 h-4 mr-2" />
                        Find a new stay
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-100">
                            <div className="w-16 h-16 bg-teal/10 rounded-full flex items-center justify-center text-teal font-bold text-xl">
                                {user?.name?.[0] || 'U'}
                            </div>
                            <div>
                                <h3 className="font-bold text-navy">{user?.name}</h3>
                                <p className="text-sm text-gray-500">{user?.email}</p>
                            </div>
                        </div>

                        <nav className="space-y-2">
                            <a href="#" className="block px-4 py-2 rounded-lg bg-teal text-white font-medium">My Bookings</a>
                            <a href="#" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">Wishlist</a>
                            <a href="#" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">Reviews</a>
                            <a href="#" className="block px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">Account Settings</a>
                        </nav>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3">
                    <h2 className="text-2xl font-bold text-navy mb-6">Your Bookings</h2>

                    <div className="space-y-6">
                        {mockBookings.map(booking => (
                            <div key={booking.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow">
                                <div className="md:w-48 h-48 md:h-auto">
                                    <img src={booking.image} alt={booking.hotelName} className="w-full h-full object-cover" />
                                </div>
                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-bold text-navy">{booking.hotelName}</h3>
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${booking.status === 'Upcoming' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                                                }`}>
                                                {booking.status}
                                            </span>
                                        </div>

                                        <div className="flex items-center text-sm text-gray-500 mb-4">
                                            <MapPin className="w-4 h-4 mr-1 text-teal" />
                                            {booking.location}
                                        </div>

                                        <div className="flex items-center text-sm text-gray-600 mb-4 bg-gray-50 inline-flex px-3 py-2 rounded-lg border border-gray-100">
                                            <Calendar className="w-4 h-4 mr-2 text-teal" />
                                            {booking.checkIn} - {booking.checkOut}
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-end pt-4 border-t border-gray-100">
                                        <div>
                                            <span className="text-sm text-gray-500 block mb-1">Total Price</span>
                                            <span className="text-xl font-bold text-navy">${booking.price}</span>
                                        </div>
                                        <div className="space-x-2">
                                            <Button variant="outline" size="sm">View Details</Button>
                                            {booking.status === 'Upcoming' && (
                                                <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 border-red-200 hover:bg-red-50">Cancel</Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerDashboard;
