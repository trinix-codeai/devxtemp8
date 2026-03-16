import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-navy text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="text-2xl font-bold tracking-tight mb-4 inline-block">
                            Luxe<span className="text-teal">Stay</span>
                        </Link>
                        <p className="text-gray-400 text-sm mt-4">
                            Premium hotel booking experience across 10 exclusive countries.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Company</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/about" className="hover:text-teal transition-colors">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-teal transition-colors">Careers</Link></li>
                            <li><Link to="/blog" className="hover:text-teal transition-colors">Blog</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Support</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link to="/contact" className="hover:text-teal transition-colors">Contact Us</Link></li>
                            <li><Link to="/faq" className="hover:text-teal transition-colors">FAQ</Link></li>
                            <li><Link to="/terms" className="hover:text-teal transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
                        <p className="text-sm text-gray-400 mb-4">Subscribe for exclusive deals.</p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="bg-white/10 border border-white/20 rounded-l-lg px-4 py-2 w-full text-sm focus:outline-none focus:border-teal text-white placeholder-gray-400"
                            />
                            <button className="bg-teal hover:bg-teal/90 px-4 py-2 rounded-r-lg text-sm font-medium transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-400">
                        © {new Date().getFullYear()} LuxeStay Booking. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        {/* Social Icons would go here */}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
