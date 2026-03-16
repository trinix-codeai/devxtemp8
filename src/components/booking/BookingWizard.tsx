import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useGetHotelByIdQuery } from '../../store/api/hotelApi';
import GuestDetailsForm from './GuestDetailsForm';
import PaymentForm from './PaymentForm';
import BookingConfirmation from './BookingConfirmation';
import { ShieldCheck } from 'lucide-react';

const steps = ['Selection', 'Guest Details', 'Payment', 'Confirmation'];

interface BookingData {
    selectedRooms: Record<string, number>;
    guestDetails: any;
    paymentDetails: any;
}

const BookingWizard = () => {
    const { hotelId } = useParams<{ hotelId: string }>();
    const location = useLocation();
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [bookingData, setBookingData] = useState<BookingData>({
        selectedRooms: location.state?.selectedRooms || {},
        guestDetails: null,
        paymentDetails: null,
    });

    const { data: hotel, isLoading } = useGetHotelByIdQuery(hotelId || '');

    // If no rooms selected, redirect back to hotel details
    if (!location.state?.selectedRooms && currentStep === 1) {
        navigate(`/hotel/${hotelId}`);
        return null;
    }

    if (isLoading || !hotel) return <div className="py-24 text-center">Loading booking details...</div>;

    const handleNext = (data?: unknown) => {
        if (data) {
            if (currentStep === 1) setBookingData({ ...bookingData, guestDetails: data });
            if (currentStep === 2) setBookingData({ ...bookingData, paymentDetails: data });
        }
        setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    };

    const handleBack = () => {
        setCurrentStep((prev) => Math.max(prev - 1, 0));
    };

    // Calculate totals
    const totalRooms = Object.values(bookingData.selectedRooms || {}).reduce((a: number, b: number) => a + b, 0) as number;
    const nights = 3; // Mocked for now, would come from date picker

    // Calculate price
    let basePrice = 0;
    Object.entries(bookingData.selectedRooms).forEach(([roomId, count]) => {
        const room = hotel.rooms?.find(r => r.id === roomId);
        if (room) {
            basePrice += room.basePrice * (count as number) * nights;
        }
    });

    const taxes = basePrice * 0.12;
    const total = basePrice + taxes;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 bg-warm-gray min-h-screen">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-navy mb-4">Secure Checkout</h1>

                {/* Progress Bar */}
                <div className="relative">
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-gray-200">
                        <div
                            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-teal transition-all duration-500"
                        />
                    </div>
                    <div className="flex justify-between text-xs font-medium text-gray-500 px-1">
                        {steps.map((step, idx) => (
                            <span key={step} className={idx <= currentStep ? 'text-teal' : ''}>{step}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Main Form Area */}
                <div className="flex-1">
                    {currentStep === 1 && (
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-2xl font-bold text-navy mb-6">Guest Details</h2>
                            <GuestDetailsForm onSubmit={(data) => handleNext(data)} onBack={handleBack} />
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-2xl font-bold text-navy mb-6">Payment Information</h2>
                            <PaymentForm onSubmit={(data) => handleNext(data)} onBack={handleBack} amount={total} />
                        </div>
                    )}

                    {currentStep === 3 && (
                        <BookingConfirmation data={bookingData} hotel={hotel} />
                    )}
                </div>

                {/* Sidebar Summary */}
                {currentStep < 3 && (
                    <div className="w-full lg:w-96 space-y-6 flex-shrink-0">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                            <h3 className="font-bold text-lg text-navy mb-4 border-b border-gray-100 pb-4">Booking Summary</h3>

                            <div className="flex gap-4 mb-6">
                                <img src={hotel.featuredImage} alt={hotel.name} className="w-24 h-24 object-cover rounded-lg" />
                                <div>
                                    <h4 className="font-bold text-navy leading-tight mb-1">{hotel.name}</h4>
                                    <p className="text-sm text-gray-500">{hotel.address.city}, {hotel.address.state}</p>
                                </div>
                            </div>

                            <div className="space-y-3 text-sm text-gray-600 border-b border-gray-100 pb-6 mb-6">
                                <div className="flex justify-between">
                                    <span>Check-in</span>
                                    <span className="font-medium text-navy">Oct 15, 2026</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Check-out</span>
                                    <span className="font-medium text-navy">Oct 18, 2026</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Length of stay</span>
                                    <span className="font-medium text-navy">{nights} Nights</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Selected rooms</span>
                                    <span className="font-medium text-navy">{totalRooms}</span>
                                </div>
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Base Price</span>
                                    <span>${basePrice.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Taxes & Fees</span>
                                    <span>${taxes.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-end border-t border-gray-100 pt-4 mb-6">
                                <span className="font-bold text-navy">Total Price</span>
                                <span className="text-2xl font-bold text-teal">${total.toFixed(2)}</span>
                            </div>

                            <div className="bg-teal/5 rounded-lg p-4 flex gap-3 text-sm text-teal-800">
                                <ShieldCheck className="w-5 h-5 flex-shrink-0 text-teal" />
                                <p>Your payment information will be securely processed.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingWizard;
