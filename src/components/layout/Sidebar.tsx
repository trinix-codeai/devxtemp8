import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { Home, Hotel, CalendarDays, Users, Shield, PieChart, Settings } from 'lucide-react';

interface SidebarProps {
    role?: 'Admin' | 'Agent';
}

const Sidebar = ({ role = 'Admin' }: SidebarProps) => {
    const location = useLocation();

    const getLinks = () => {
        if (role === 'Admin') {
            return [
                { name: 'Overview', href: '/admin', icon: PieChart },
                { name: 'Hotels', href: '/admin/hotels', icon: Hotel },
                { name: 'Bookings', href: '/admin/bookings', icon: CalendarDays },
                { name: 'Users', href: '/admin/users', icon: Users },
                { name: 'Agents', href: '/admin/agents', icon: Shield },
                { name: 'Settings', href: '/admin/settings', icon: Settings },
            ];
        }
        return [
            { name: 'Dashboard', href: '/agent', icon: Home },
            { name: 'My Hotels', href: '/agent/hotels', icon: Hotel },
            { name: 'Bookings', href: '/agent/bookings', icon: CalendarDays },
            { name: 'Settings', href: '/agent/settings', icon: Settings },
        ];
    };

    const links = getLinks();

    return (
        <aside className="w-64 bg-navy text-white flex-shrink-0 flex flex-col h-full">
            <div className="p-6 border-b border-white/10">
                <Link to="/" className="text-2xl font-bold tracking-tight">
                    Luxe<span className="text-teal">Stay</span>
                </Link>
                <div className="mt-2 text-xs text-gray-400 font-medium tracking-wider uppercase">
                    {role} Portal
                </div>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                {links.map((link) => {
                    const isActive = location.pathname === link.href || location.pathname.startsWith(`${link.href}/`);
                    const Icon = link.icon;
                    return (
                        <Link
                            key={link.name}
                            to={link.href}
                            className={cn(
                                'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors font-medium',
                                isActive
                                    ? 'bg-teal text-white'
                                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                            )}
                        >
                            <Icon className="w-5 h-5 flex-shrink-0" />
                            <span>{link.name}</span>
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t border-white/10">
                <button className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors w-full px-4 py-2">
                    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0">
                        {role[0]}
                    </div>
                    <div className="text-sm font-medium text-left truncate">
                        <div>Sign out</div>
                    </div>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
