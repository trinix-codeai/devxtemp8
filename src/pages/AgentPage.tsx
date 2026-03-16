import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { DollarSign, Award, Users, Calendar } from 'lucide-react';
import Card from '../components/common/Card';
import Table from '../components/common/Table';

const commissionData = [
    { name: 'Mon', value: 120 },
    { name: 'Tue', value: 250 },
    { name: 'Wed', value: 180 },
    { name: 'Thu', value: 310 },
    { name: 'Fri', value: 450 },
    { name: 'Sat', value: 520 },
    { name: 'Sun', value: 390 },
];

const mockClients = [
    { id: '1', name: 'John Doe', email: 'john@example.com', bookings: 5, lifetimeValue: 4500 },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', bookings: 2, lifetimeValue: 1200 },
    { id: '3', name: 'Bob Wilson', email: 'bob@example.com', bookings: 8, lifetimeValue: 9800 },
];

const AgentPage = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-navy">Agent Portal</h1>
                    <p className="text-gray-500 text-sm">Welcome back! Here's your performance overview.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="p-6 flex items-center">
                    <div className="p-4 bg-green-100 rounded-xl mr-4"><DollarSign className="w-6 h-6 text-green-600" /></div>
                    <div>
                        <p className="text-sm text-gray-500">Comm. Earned</p>
                        <h3 className="text-xl font-bold text-navy">$4,250</h3>
                    </div>
                </Card>
                <Card className="p-6 flex items-center">
                    <div className="p-4 bg-teal-100 rounded-xl mr-4"><Calendar className="w-6 h-6 text-teal-600" /></div>
                    <div>
                        <p className="text-sm text-gray-500">Bookings Made</p>
                        <h3 className="text-xl font-bold text-navy">124</h3>
                    </div>
                </Card>
                <Card className="p-6 flex items-center">
                    <div className="p-4 bg-blue-100 rounded-xl mr-4"><Users className="w-6 h-6 text-blue-600" /></div>
                    <div>
                        <p className="text-sm text-gray-500">Active Clients</p>
                        <h3 className="text-xl font-bold text-navy">45</h3>
                    </div>
                </Card>
                <Card className="p-6 flex items-center">
                    <div className="p-4 bg-yellow-100 rounded-xl mr-4"><Award className="w-6 h-6 text-yellow-600" /></div>
                    <div>
                        <p className="text-sm text-gray-500">Tier Status</p>
                        <h3 className="text-xl font-bold text-navy">Gold</h3>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card className="p-6">
                        <h3 className="text-lg font-bold text-navy mb-6">Weekly Commission</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={commissionData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                    <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px' }} />
                                    <Bar dataKey="value" fill="#00C49F" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>

                <div className="lg:col-span-1">
                    <Card className="p-6 h-full flex flex-col">
                        <h3 className="text-lg font-bold text-navy mb-4">Top Clients</h3>
                        <div className="flex-1 overflow-auto">
                            <Table
                                columns={[
                                    { header: 'Client', accessorKey: 'name', cell: (item: any) => <span className="font-medium text-navy">{item.name}</span> },
                                    { header: 'Value', accessorKey: 'lifetimeValue', cell: (item: any) => <span className="text-teal font-bold">${item.lifetimeValue}</span> }
                                ]}
                                data={mockClients}
                            />
                        </div>
                        <button className="w-full mt-4 text-center text-sm font-medium text-teal hover:underline py-2">
                            View All Clients
                        </button>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default AgentPage;
