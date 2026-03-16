import { useState } from 'react';
import { Search, Eye, XCircle } from 'lucide-react';
import Table from '../../components/common/Table';
import Input from '../../components/common/Input';

const mockAllBookings = [
    { id: 'BKG-111', guest: 'Alice Walker', hotel: 'Azure Retreat', date: 'Oct 15, 2026', total: '$1250', status: 'Confirmed' },
    { id: 'BKG-112', guest: 'Bob Marley', hotel: 'Tokyo Neon', date: 'Oct 16, 2026', total: '$890', status: 'Pending' },
    { id: 'BKG-113', guest: 'Charlie Puth', hotel: 'Bali Villa', date: 'Oct 18, 2026', total: '$450', status: 'Confirmed' },
    { id: 'BKG-114', guest: 'Diana Prince', hotel: 'Swiss Chalet', date: 'Oct 20, 2026', total: '$2100', status: 'Cancelled' },
];

const BookingsManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const columns = [
        { header: 'Booking ID', accessorKey: 'id', cell: (item: any) => <span className="font-mono text-sm">{item.id}</span> },
        { header: 'Guest', accessorKey: 'guest', cell: (item: any) => <span className="font-bold text-navy">{item.guest}</span> },
        { header: 'Hotel', accessorKey: 'hotel' },
        { header: 'Check-in Date', accessorKey: 'date' },
        { header: 'Total', accessorKey: 'total', cell: (item: any) => <span className="font-bold text-teal">{item.total}</span> },
        {
            header: 'Status',
            accessorKey: 'status',
            cell: (item: any) => {
                let colorClass = 'bg-gray-100 text-gray-800';
                if (item.status === 'Confirmed') colorClass = 'bg-green-100 text-green-800';
                if (item.status === 'Pending') colorClass = 'bg-yellow-100 text-yellow-800';
                if (item.status === 'Cancelled') colorClass = 'bg-red-100 text-red-800';
                return <span className={`px-2 py-1 rounded-full text-xs font-bold ${colorClass}`}>{item.status}</span>;
            }
        },
        {
            header: 'Actions',
            accessorKey: 'id',
            cell: () => (
                <div className="flex space-x-2">
                    <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded" title="View Details"><Eye className="w-4 h-4" /></button>
                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded" title="Cancel Booking"><XCircle className="w-4 h-4" /></button>
                </div>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-navy">Bookings Management</h1>
                    <p className="text-sm text-gray-500">View and manage all system reservations</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                    <div className="w-full max-w-sm relative">
                        <Input
                            placeholder="Search by ID, Guest, Hotel..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10"
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-4 top-[14px]" />
                    </div>
                    <div className="flex space-x-2">
                        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-teal">
                            <option>Status: All</option>
                            <option>Confirmed</option>
                            <option>Pending</option>
                            <option>Cancelled</option>
                        </select>
                    </div>
                </div>

                <Table
                    columns={columns}
                    data={mockAllBookings}
                />
            </div>
        </div>
    );
};

export default BookingsManagement;
