import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { listMyOrders } from '../redux/slices/orderSlice';
import { Package, Calendar, DollarSign, CheckCircle, Clock, XCircle, ArrowRight, Loader, ShoppingBag } from 'lucide-react';

const Orders = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { userInfo } = useSelector((state) => state.auth);
    const { orders = [], loading, error } = useSelector((state) => state.order || {});

    useEffect(() => {
        if (!userInfo) {
            navigate('/login');
        } else {
            dispatch(listMyOrders());
        }
    }, [dispatch, navigate, userInfo]);

    return (
        <div className="max-w-5xl mx-auto px-6 py-12">
            <div className="flex items-center space-x-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <Package className="w-8 h-8 text-white" />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">My Orders</h1>
                    <p className="text-slate-500 font-medium mt-1">Track and manage your recent purchases.</p>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center py-20">
                    <Loader className="w-10 h-10 animate-spin text-emerald-500" />
                </div>
            ) : error ? (
                <div className="p-4 bg-rose-50 border border-rose-200 text-rose-600 rounded-2xl text-sm font-semibold flex items-center">
                    <XCircle className="w-5 h-5 mr-2" />
                    {error}
                </div>
            ) : orders.length === 0 ? (
                <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm text-center">
                    <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag className="w-10 h-10 text-slate-300" />
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 mb-2">No Orders Yet</h2>
                    <p className="text-slate-500 mb-8 mt-2 max-w-sm mx-auto">Looks like you haven't made your first purchase yet. Explore our collection!</p>
                    <Link to="/" className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl font-bold shadow-lg shadow-slate-900/20 hover:scale-105 transition-transform">
                        <span>Start Shopping</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order._id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <h3 className="text-lg font-black text-slate-900">Order #{order._id.substring(0, 8)}</h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-black tracking-wide ${order.isDelivered ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                        {order.isDelivered ? 'Delivered' : 'Processing'}
                                    </span>
                                </div>
                                
                                <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-500">
                                    <div className="flex items-center">
                                        <Calendar className="w-4 h-4 mr-1.5 object-cover" />
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center">
                                        <DollarSign className="w-4 h-4 mr-0.5" />
                                        {order.totalPrice.toFixed(2)}
                                    </div>
                                    <div className="flex items-center">
                                        {order.isPaid ? (
                                            <span className="flex items-center text-emerald-600"><CheckCircle className="w-4 h-4 mr-1.5" /> Paid on {new Date(order.paidAt).toLocaleDateString()}</span>
                                        ) : (
                                            <span className="flex items-center text-rose-500"><XCircle className="w-4 h-4 mr-1.5" /> Not Paid</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <button className="flex-shrink-0 px-6 py-3 bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-colors w-full md:w-auto mt-4 md:mt-0 group">
                                <span>View Details</span>
                                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-800 transition-colors" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
