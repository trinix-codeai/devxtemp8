import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Bell } from 'lucide-react';

const AdminLayout = () => {
    return (
        <div className="min-h-screen flex bg-warm-gray overflow-hidden">
            <Sidebar role="Admin" />
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <header className="bg-white border-b border-gray-100 h-16 flex items-center px-8 justify-between flex-shrink-0 z-10">
                    <div className="text-lg font-semibold text-navy">Admin Dashboard</div>
                    <div className="flex items-center space-x-6">
                        <button className="text-gray-400 hover:text-navy transition-colors relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>
                        <div className="hidden sm:flex items-center space-x-3 border-l pl-6">
                            <div className="w-8 h-8 rounded-full bg-teal text-white flex items-center justify-center font-bold text-sm">JS</div>
                            <div className="text-sm">
                                <p className="font-medium text-navy">John Smith</p>
                                <p className="text-gray-500 text-xs">System Admin</p>
                            </div>
                        </div>
                    </div>
                </header>
                <main className="flex-1 p-8 overflow-y-auto">
                    <div className="max-w-7xl mx-auto pb-12">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
