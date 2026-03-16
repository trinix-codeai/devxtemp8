import { Link } from 'react-router-dom';
import { Menu, Search, User } from 'lucide-react';
import Button from '../common/Button';

const Header = () => {
    return (
        <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-2xl font-bold text-navy tracking-tight">
                            Luxe<span className="text-teal">Stay</span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-teal font-medium transition-colors">Home</Link>
                        <Link to="/destinations" className="text-gray-700 hover:text-teal font-medium transition-colors">Destinations</Link>
                        <Link to="/deals" className="text-gray-700 hover:text-teal font-medium transition-colors">Special Deals</Link>
                    </nav>

                    {/* Right side buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        <button className="p-2 text-gray-500 hover:text-teal transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                        <Link to="/admin">
                            <Button variant="ghost" size="sm" className="hidden lg:flex">Admin Portal</Button>
                        </Link>
                        <Button variant="primary" size="sm" className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            Sign In
                        </Button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button className="text-gray-500 hover:text-navy p-2">
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
