import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, MapPin, Download, ChevronRight } from 'lucide-react';
import Button from '../common/Button';
import type { Hotel } from '../../types/hotel.types';

interface BookingConfirmationProps {
    data: any;
    hotel: Hotel;
}

const BookingConfirmation = ({ data, hotel }: BookingConfirmationProps) => {
    const bookingRef = `BKG-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

    return (
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
            </div>

            <h2 className="text-3xl font-bold text-navy mb-2">Booking Confirmed!</h2>
            <p className="text-gray-600 mb-8">
                Thank you for your reservation, {data.guestDetails?.firstName}. A confirmation email has been sent to {data.guestDetails?.email}.
            </p>

            <div className="bg-warm-gray rounded-xl p-6 mb-8 text-left max-w-lg mx-auto border border-gray-200">
                <p className="text-sm text-gray-500 mb-1">Booking Reference</p>
                <p className="text-xl font-mono font-bold text-navy tracking-wider mb-6">{bookingRef}</p>

                <div className="space-y-4">
                    <div className="flex">
                        <MapPin className="w-5 h-5 text-teal mr-3 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="font-bold text-navy">{hotel.name}</p>
                            <p className="text-sm text-gray-600">{hotel.address.city}, {hotel.address.state}</p>
                        </div>
                    </div>

                    <div className="flex">
                        <Calendar className="w-5 h-5 text-teal mr-3 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="font-bold text-navy">Oct 15 - Oct 18, 2026</p>
                            <p className="text-sm text-gray-600">3 Nights</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button variant="outline" className="flex items-center justify-center">
                    <Download className="w-4 h-4 mr-2" />
                    Download Receipt
                </Button>
                <Link to="/">
                    <Button className="w-full flex items-center justify-center">
                        Return to Home
                        <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default BookingConfirmation;
