import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, syncCart } from '../redux/slices/cartSlice';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { cartItems } = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.auth);

    const itemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0).toFixed(2);

    useEffect(() => {
        if (userInfo) {
            dispatch(syncCart(cartItems));
        }
    }, [dispatch, cartItems, userInfo]);

    const removeFromCartHandler = (id) => {
        dispatch(removeFromCart(id));
    };

    const updateQty = (item, newQty) => {
        dispatch(addToCart({ ...item, quantity: newQty }));
    };

    const checkoutHandler = () => {
        navigate('/login?redirect=shipping');
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            <h1 className="text-4xl font-black text-slate-900 mb-10 flex items-center space-x-4">
                <ShoppingBag className="w-10 h-10 text-primary-600" />
                <span>Your Shopping Bag</span>
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Items Column */}
                <div className="lg:col-span-8 space-y-6">
                    {cartItems.length === 0 ? (
                        <div className="bg-white rounded-[3rem] p-12 text-center border border-slate-100 shadow-sm">
                            <div className="w-20 h-20 bg-slate-50 flex items-center justify-center rounded-full mx-auto mb-6">
                                <ShoppingBag className="w-10 h-10 text-slate-300" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-800 mb-2">Feeling empty?</h2>
                            <p className="text-slate-500 mb-8 max-w-sm mx-auto font-medium">Your bag is currently missing some style. Explore our latest tech and gear!</p>
                            <Link to="/" className="btn-primary inline-flex items-center space-x-2">
                                <span>Start Shopping</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    ) : (
                        <AnimatePresence>
                            {cartItems.map((item) => (
                                <motion.div 
                                    key={item.productId}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 hover:shadow-lg transition-shadow"
                                >
                                    <div className="w-32 h-32 rounded-3xl overflow-hidden bg-slate-50 flex-shrink-0 border border-slate-100">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>

                                    <div className="flex-grow space-y-1 text-center sm:text-left">
                                        <Link to={`/product/${item.productId}`} className="text-xl font-black text-slate-900 hover:text-primary-600 transition-colors">
                                            {item.name}
                                        </Link>
                                        <p className="text-sm font-bold text-primary-600 uppercase tracking-tighter">Premium Selection</p>
                                        <p className="text-2xl font-black text-slate-900 pt-2">₹{item.price}</p>
                                    </div>

                                    <div className="flex items-center space-x-8">
                                        {/* Qty Controls */}
                                        <div className="flex items-center space-x-4 bg-slate-50 rounded-2xl p-2 border border-slate-100">
                                            <button 
                                                onClick={() => updateQty(item, Math.max(1, item.quantity - 1))}
                                                className="p-1 hover:bg-white hover:shadow-sm rounded-lg transition-all"
                                            >
                                                <Minus className="w-4 h-4 text-slate-400" />
                                            </button>
                                            <span className="w-6 text-center font-black text-slate-900">{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQty(item, Math.min(item.countInStock, item.quantity + 1))}
                                                className="p-1 hover:bg-white hover:shadow-sm rounded-lg transition-all"
                                            >
                                                <Plus className="w-4 h-4 text-slate-400" />
                                            </button>
                                        </div>

                                        <button 
                                            onClick={() => removeFromCartHandler(item.productId)}
                                            className="p-3 bg-rose-50 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    )}
                </div>

                {/* Summary Column */}
                <div className="lg:col-span-4 mt-12 lg:mt-0">
                    <div className="sticky top-28 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm space-y-8">
                        <h2 className="text-2xl font-black text-slate-900">Order Summary</h2>
                        
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-slate-500 font-medium">
                                <span>Subtotal ({itemsCount} items)</span>
                                <span className="text-slate-900 font-bold">₹{totalPrice}</span>
                            </div>
                            <div className="flex justify-between items-center text-slate-500 font-medium">
                                <span>Standard Shipping</span>
                                <span className="text-emerald-500 font-bold">FREE</span>
                            </div>
                            <div className="flex justify-between items-center text-slate-500 font-medium pb-4 border-b border-slate-100">
                                <span>Estimated Tax</span>
                                <span className="text-slate-900 font-bold">₹0.00</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="text-xl font-black text-slate-900 tracking-tight">Estimated Total</span>
                                <span className="text-3xl font-black text-primary-600 tracking-tighter">₹{totalPrice}</span>
                            </div>
                        </div>

                        <button 
                            onClick={checkoutHandler}
                            disabled={cartItems.length === 0}
                            className="w-full btn-primary py-4 flex items-center justify-center space-x-3 group"
                        >
                            <span>Checkout Now</span>
                            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </button>

                        <div className="pt-6 space-y-4">
                            <div className="flex items-center space-x-3 text-emerald-600">
                                <div className="bg-emerald-50 p-2 rounded-xl">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-tighter">Secure Checkout Guarantee</span>
                            </div>
                            <div className="flex items-center space-x-3 text-primary-600">
                                <div className="bg-primary-50 p-2 rounded-xl">
                                    <Truck className="w-5 h-5" />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-tighter">Fast & Responsible Delivery</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
