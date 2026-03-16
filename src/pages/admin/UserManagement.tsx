import { useState } from 'react';
import { Plus, Search, Shield, User, Edit2, Ban } from 'lucide-react';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const mockUsers = [
    { id: 'u1', name: 'Admin User', email: 'admin@example.com', role: 'Admin', status: 'Active', lastLogin: '2 mins ago' },
    { id: 'u2', name: 'Agent Smith', email: 'agent@example.com', role: 'Agent', status: 'Active', lastLogin: '1 hour ago' },
    { id: 'u3', name: 'John Customer', email: 'user@example.com', role: 'Customer', status: 'Active', lastLogin: '2 days ago' },
    { id: 'u4', name: 'Jane Doe', email: 'jane@example.com', role: 'Customer', status: 'Suspended', lastLogin: '1 week ago' },
];

const UserManagement = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const columns = [
        {
            header: 'User',
            accessorKey: 'name',
            cell: (item: any) => (
                <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-teal/10 flex items-center justify-center text-teal font-bold mr-3">
                        {item.name[0]}
                    </div>
                    <div>
                        <p className="font-bold text-navy">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.email}</p>
                    </div>
                </div>
            )
        },
        {
            header: 'Role',
            accessorKey: 'role',
            cell: (item: any) => {
                const icons: any = { Admin: <Shield className="w-3 h-3 mr-1" />, Agent: <User className="w-3 h-3 mr-1" /> };
                const colors: any = { Admin: 'bg-purple-100 text-purple-700', Agent: 'bg-blue-100 text-blue-700', Customer: 'bg-gray-100 text-gray-700' };
                return (
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${colors[item.role]}`}>
                        {icons[item.role]} {item.role}
                    </span>
                );
            }
        },
        {
            header: 'Status',
            accessorKey: 'status',
            cell: (item: any) => (
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${item.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {item.status}
                </span>
            )
        },
        { header: 'Last Login', accessorKey: 'lastLogin' },
        {
            header: 'Actions',
            accessorKey: 'id',
            cell: () => (
                <div className="flex space-x-2">
                    <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit2 className="w-4 h-4" /></button>
                    <button className="p-1.5 text-red-600 hover:bg-red-50 rounded tooltip" title="Suspend User"><Ban className="w-4 h-4" /></button>
                </div>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-navy">User Management</h1>
                    <p className="text-sm text-gray-500">Manage admins, agents, and customers</p>
                </div>
                <Button className="flex items-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Add User
                </Button>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-6">
                    <div className="w-full max-w-sm relative">
                        <Input
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10"
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-4 top-[14px]" />
                    </div>
                </div>

                <Table
                    columns={columns}
                    data={mockUsers}
                />
            </div>
        </div>
    );
};

export default UserManagement;
