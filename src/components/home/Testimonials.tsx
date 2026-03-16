import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: 'Sarah Jenkins',
        role: 'Frequent Traveler',
        content: 'LuxeStay completely transformed my booking experience. I found an amazing villa in Bali at a fraction of the cost I expected.',
        avatar: 'https://i.pravatar.cc/150?img=47',
        rating: 5,
    },
    {
        id: 2,
        name: 'David Chen',
        role: 'Business Executive',
        content: 'The corporate rates and seamless booking process for my trip to Tokyo were top-notch. Highly recommended for professionals.',
        avatar: 'https://i.pravatar.cc/150?img=11',
        rating: 5,
    },
    {
        id: 3,
        name: 'Emily & Mark',
        role: 'Honeymooners',
        content: 'We booked our Maldives honeymoon through this platform. The 48-hour deal we snagged was incredible, and the resort was a dream.',
        avatar: 'https://i.pravatar.cc/150?img=32',
        rating: 5,
    }
];

const Testimonials = () => {
    return (
        <section className="py-24 bg-warm-gray">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">What Our Guests Say</h2>
                    <p className="text-gray-600">Don't just take our word for it. Read reviews from thousands of satisfied travelers.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, idx) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
                        >
                            <div className="flex space-x-1 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>
                            <p className="text-gray-700 italic mb-8 leading-relaxed">
                                "{testimonial.content}"
                            </p>
                            <div className="flex items-center">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover mr-4"
                                />
                                <div>
                                    <h4 className="font-bold text-navy">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
