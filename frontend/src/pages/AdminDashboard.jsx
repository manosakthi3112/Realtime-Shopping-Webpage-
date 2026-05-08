import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
    Users, 
    Package, 
    ShoppingBag, 
    TrendingUp, 
    DollarSign, 
    ArrowUpRight, 
    ArrowDownRight,
    ArrowRight,
    Activity,
    Layers
} from 'lucide-react';
import { 
    LineChart, 
    Line, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer, 
    AreaChart, 
    Area 
} from 'recharts';

const data = [
    { name: 'Mon', sales: 4000, revenue: 2400 },
    { name: 'Tue', sales: 3000, revenue: 1398 },
    { name: 'Wed', sales: 2000, revenue: 9800 },
    { name: 'Thu', sales: 2780, revenue: 3908 },
    { name: 'Fri', sales: 1890, revenue: 4800 },
    { name: 'Sat', sales: 2390, revenue: 3800 },
    { name: 'Sun', sales: 3490, revenue: 4300 },
];

const AdminDashboard = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
        if (!userInfo || !userInfo.isAdmin) {
            navigate('/login');
        }
    }, [userInfo, navigate]);

    const stats = [
        { title: 'Total Revenue', value: '₹45,231.89', change: '+20.1%', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50' },
        { title: 'New Orders', value: '+2,350', change: '+180.1%', icon: ShoppingBag, color: 'text-primary-500', bg: 'bg-primary-50' },
        { title: 'Active Products', value: '432', change: '+12.5%', icon: Package, color: 'text-amber-500', bg: 'bg-amber-50' },
        { title: 'Total Users', value: '+12,234', change: '+4.3%', icon: Users, color: 'text-accent-500', bg: 'bg-accent-50' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center space-x-3">
                        <Activity className="w-8 h-8 text-primary-500" />
                        <span>Admin Insights</span>
                    </h1>
                    <p className="text-slate-500 font-medium mt-2">Monitor your business performance in real-time.</p>
                </div>
                
                <div className="flex items-center space-x-2 mt-4 md:mt-0">
                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all">
                        Today
                    </button>
                    <button className="btn-primary py-2 px-6">
                        Download Report
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`${stat.bg} p-4 rounded-3xl transition-transform group-hover:scale-110`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div className={`flex items-center space-x-1 ${stat.change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'} text-xs font-black`}>
                                <span>{stat.change}</span>
                                {stat.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            </div>
                        </div>
                        <h3 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{stat.title}</h3>
                        <p className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-black text-slate-900">Revenue Forecast</h3>
                        <Layers className="w-5 h-5 text-slate-300" />
                    </div>
                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} 
                                />
                                <Area type="monotone" dataKey="sales" stroke="#0ea5e9" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-black text-slate-900 mb-8">Quick Actions</h3>
                    <div className="space-y-4">
                        <button onClick={() => navigate('/admin/products')} className="w-full flex items-center justify-between p-6 bg-slate-50 hover:bg-primary-50 rounded-3xl transition-all group">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-white rounded-2xl group-hover:text-primary-600 transition-colors">
                                    <Package className="w-6 h-6" />
                                </div>
                                <span className="font-bold text-slate-700">Manage Products</span>
                            </div>
                            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-primary-500" />
                        </button>
                        <button onClick={() => navigate('/admin/orders')} className="w-full flex items-center justify-between p-6 bg-slate-50 hover:bg-emerald-50 rounded-3xl transition-all group">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-white rounded-2xl group-hover:text-emerald-600 transition-colors">
                                    <ShoppingBag className="w-6 h-6" />
                                </div>
                                <span className="font-bold text-slate-700">Recent Orders</span>
                            </div>
                            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500" />
                        </button>
                        <button onClick={() => navigate('/admin/users')} className="w-full flex items-center justify-between p-6 bg-slate-50 hover:bg-accent-50 rounded-3xl transition-all group">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-white rounded-2xl group-hover:text-accent-600 transition-colors">
                                    <Users className="w-6 h-6" />
                                </div>
                                <span className="font-bold text-slate-700">User Control</span>
                            </div>
                            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-accent-500" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
