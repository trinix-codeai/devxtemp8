import { useState } from 'react';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { mockHotels } from '../../utils/mockData';

const HotelManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const columns = [
        {
            header: 'Property Name',
            accessorKey: 'name',
            cell: (item: any) => (
                <div className="flex items-center">
                    <img src={item.featuredImage} alt={item.name} className="w-10 h-10 rounded-lg object-cover mr-3" />
                    <div>
                        <p className="font-bold text-navy">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.address.city}, {item.address.state}</p>
                    </div>
                </div>
            )
        },
        { header: 'Type', accessorKey: 'propertyType' },
        {
            header: 'Rating',
            accessorKey: 'starRating',
            cell: (item: any) => <span className="text-yellow-500 font-bold">{item.starRating} Stars</span>
        },
        {
            header: 'Actions',
            accessorKey: 'id',
            cell: () => (
                <div className="flex space-x-2">
                    <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit2 className="w-4 h-4" /></button>
                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-navy">Hotel Management</h1>
                    <p className="text-sm text-gray-500">Manage all properties on the platform</p>
                </div>
                <Button className="flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Property
                </Button>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                    <div className="w-full max-w-sm relative">
                        <Input
                            placeholder="Search properties..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10"
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-4 top-[14px]" />
                    </div>
                    <div className="flex space-x-2">
                        <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-teal">
                            <option>All Types</option>
                            <option>Hotel</option>
                            <option>Resort</option>
                            <option>Villa</option>
                        </select>
                    </div>
                </div>

                <Table
                    columns={columns}
                    data={mockHotels}
                />
            </div>
        </div>
    );
};

export default HotelManagement;
