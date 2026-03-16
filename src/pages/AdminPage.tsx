import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { TrendingUp, Users, Building, AlertCircle } from 'lucide-react';
import Card from '../components/common/Card';
import Table from '../components/common/Table';

const revenueData = [
    { name: 'Jan', value: 40000 },
    { name: 'Feb', value: 30000 },
    { name: 'Mar', value: 45000 },
    { name: 'Apr', value: 27800 },
    { name: 'May', value: 58900 },
    { name: 'Jun', value: 63900 },
];

const bookingsData = [
    { name: 'Mon', completed: 40, cancelled: 14 },
    { name: 'Tue', completed: 60, cancelled: 8 },
    { name: 'Wed', completed: 75, cancelled: 12 },
    { name: 'Thu', completed: 50, cancelled: 5 },
    { name: 'Fri', completed: 90, cancelled: 21 },
    { name: 'Sat', completed: 110, cancelled: 18 },
    { name: 'Sun', completed: 95, cancelled: 15 },
];

const propertyTypesData = [
    { name: 'Resorts', value: 400 },
    { name: 'Villas', value: 300 },
    { name: 'Hotels', value: 300 },
    { name: 'Apartments', value: 200 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const recentBookings = [
    { id: '1', hotel: 'Azure Retreat', guest: 'John Doe', amount: 1250, status: 'Confirmed', date: 'Oct 15, 2026' },
    { id: '2', hotel: 'Tokyo Neon', guest: 'Jane Smith', amount: 890, status: 'Pending', date: 'Oct 16, 2026' },
    { id: '3', hotel: 'Bali Villa', guest: 'Mike Johnson', amount: 450, status: 'Confirmed', date: 'Oct 16, 2026' },
    { id: '4', hotel: 'Swiss Chalet', guest: 'Emily Davis', amount: 2100, status: 'Cancelled', date: 'Oct 17, 2026' },
];

const columns = [
    { header: 'Hotel', accessorKey: 'hotel' },
    { header: 'Guest', accessorKey: 'guest' },
    { header: 'Date', accessorKey: 'date' },
    {
        header: 'Amount',
        accessorKey: 'amount',
        cell: (item: any) => <span className="font-medium">${item.amount}</span>
    },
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
];

const AdminPage = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-navy">Dashboard Overview</h1>
                <div className="text-sm text-gray-500">Last updated: Today, 10:45 AM</div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="flex items-center p-6">
                    <div className="p-4 bg-teal/10 rounded-xl mr-4 flex-shrink-0">
                        <TrendingUp className="w-6 h-6 text-teal" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Total Revenue</p>
                        <h3 className="text-2xl font-bold text-navy">$2,459,250</h3>
                        <p className="text-xs text-green-600 font-medium mt-1">↑ 12.5% from last month</p>
                    </div>
                </Card>

                <Card className="flex items-center p-6">
                    <div className="p-4 bg-blue-100 rounded-xl mr-4 flex-shrink-0">
                        <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Active Users</p>
                        <h3 className="text-2xl font-bold text-navy">12,450</h3>
                        <p className="text-xs text-green-600 font-medium mt-1">↑ 4.2% from last month</p>
                    </div>
                </Card>

                <Card className="flex items-center p-6">
                    <div className="p-4 bg-purple-100 rounded-xl mr-4 flex-shrink-0">
                        <Building className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Total Properties</p>
                        <h3 className="text-2xl font-bold text-navy">8,245</h3>
                        <p className="text-xs text-green-600 font-medium mt-1">↑ 1.1% from last month</p>
                    </div>
                </Card>

                <Card className="flex items-center p-6">
                    <div className="p-4 bg-orange-100 rounded-xl mr-4 flex-shrink-0">
                        <AlertCircle className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Pending Approvals</p>
                        <h3 className="text-2xl font-bold text-navy">34</h3>
                        <p className="text-xs text-red-600 font-medium mt-1">Needs attention</p>
                    </div>
                </Card>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-lg font-bold text-navy mb-6">Revenue Trend (YTD)</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={revenueData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} tickFormatter={(value: any) => `$${value / 1000}k`} />
                                <Tooltip
                                    formatter={(value: any) => [`$${value.toLocaleString()}`, 'Revenue']}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Line type="monotone" dataKey="value" stroke="#00C49F" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-bold text-navy mb-6">Weekly Bookings</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={bookingsData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="completed" fill="#0088FE" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="cancelled" fill="#FF8042" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card className="p-6 h-full flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-navy">Recent Bookings</h3>
                            <button className="text-teal text-sm font-medium hover:underline">View All</button>
                        </div>
                        <div className="flex-1 overflow-auto">
                            <Table
                                columns={columns}
                                data={recentBookings}
                                onRowClick={(item: any) => console.log('Clicked', item)}
                            />
                        </div>
                    </Card>
                </div>

                <div className="lg:col-span-1">
                    <Card className="p-6 h-full">
                        <h3 className="text-lg font-bold text-navy mb-6">Property Distribution</h3>
                        <div className="h-64 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={propertyTypesData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {propertyTypesData.map((_entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                                <span className="text-2xl font-bold text-navy">1.2K</span>
                                <span className="text-xs text-gray-500">Total</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-6">
                            {propertyTypesData.map((item, index) => (
                                <div key={item.name} className="flex items-center">
                                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                    <span className="text-sm text-gray-600">{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
