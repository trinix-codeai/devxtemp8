import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../common/Button';
import { Clock } from 'lucide-react';

const DealsSlider = () => {
    const [timeLeft, setTimeLeft] = useState({ hours: 48, minutes: 0, seconds: 0 });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                let { hours, minutes, seconds } = prev;
                if (seconds > 0) {
                    seconds--;
                } else if (minutes > 0) {
                    minutes--;
                    seconds = 59;
                } else if (hours > 0) {
                    hours--;
                    minutes = 59;
                    seconds = 59;
                }
                return { hours, minutes, seconds };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-20 bg-teal text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy opacity-10 rounded-full transform -translate-x-1/3 translate-y-1/3"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-xl"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-sm font-semibold tracking-wider mb-6">
                            LIMITED TIME OFFER
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Get 30% Off Your Next Trip to Bali
                        </h2>
                        <p className="text-lg text-teal-100 mb-8 leading-relaxed">
                            Book any premium villa in Bali for 5 nights or more and receive an exclusive 30% discount along with complimentary spa treatments.
                        </p>

                        <div className="flex items-center space-x-6 mb-10">
                            <div className="flex items-center bg-navy/30 backdrop-blur-sm px-4 py-3 rounded-xl border border-white/10">
                                <Clock className="w-5 h-5 mr-3 text-teal-200" />
                                <div className="flex space-x-2 text-xl font-bold">
                                    <span>{String(timeLeft.hours).padStart(2, '0')}<span className="text-sm font-normal text-teal-200 ml-1">h</span></span>
                                    <span className="text-teal-200">:</span>
                                    <span>{String(timeLeft.minutes).padStart(2, '0')}<span className="text-sm font-normal text-teal-200 ml-1">m</span></span>
                                    <span className="text-teal-200">:</span>
                                    <span>{String(timeLeft.seconds).padStart(2, '0')}<span className="text-sm font-normal text-teal-200 ml-1">s</span></span>
                                </div>
                            </div>
                        </div>

                        <Button variant="secondary" size="lg" className="px-8 py-4 bg-white text-teal hover:bg-gray-100 text-lg">
                            Claim Offer Now
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80"
                            alt="Bali Villa"
                            className="rounded-2xl shadow-2xl z-10 relative"
                        />
                        <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-white/30 rounded-2xl z-0"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default DealsSlider;
