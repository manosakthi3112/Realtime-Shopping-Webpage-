import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { ShoppingCart, User, Search, LogOut, LayoutDashboard, ChevronDown, Menu, X, Heart, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { userInfo } = useSelector((state) => state.auth);
    const { cartItems } = useSelector((state) => state.cart);

    const [keyword, setKeyword] = useState('');
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    const itemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const logoutHandler = () => {
        dispatch(logout());
        setIsUserMenuOpen(false);
        navigate('/login');
    };

    const submitHandler = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
            navigate(`/search/${keyword}`);
        } else {
            navigate('/');
        }
        setIsSearchFocused(false);
    };

    return (
        <>
            <header className={`sticky top-0 z-50 w-full transition-all duration-500 ${isScrolled ? 'py-2' : 'py-3'}`}>
                {/* Top promotional bar */}
                <AnimatePresence>
                    {!isScrolled && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                        >
                            <div className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent text-white text-center py-1.5 text-[11px] font-bold tracking-wide">
                                🚀 Free Shipping on orders above ₹499 &bull; Use code <span className="underline underline-offset-2">AK50</span> for ₹50 OFF
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="px-4">
                    <div className="mx-auto max-w-7xl">
                        <nav className={`relative flex items-center justify-between px-5 md:px-7 py-2.5 rounded-2xl transition-all duration-500 ${
                            isScrolled
                                ? 'bg-white/80 backdrop-blur-2xl shadow-lg shadow-slate-200/50 border border-white/60'
                                : 'bg-white/60 backdrop-blur-xl border border-slate-100/80'
                        }`}>
                            {/* Logo */}
                            <Link to="/" className="flex items-center space-x-1 flex-shrink-0 group">
                                <div className="relative">
                                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-shadow">
                                        <span className="text-white font-black text-sm tracking-tighter">AK</span>
                                    </div>
                                </div>
                                <div className="hidden sm:block">
                                    <span className="text-xl font-black bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent tracking-tighter leading-none">
                                        ZON
                                    </span>
                                    <span className="text-accent text-xl font-black">.</span>
                                </div>
                            </Link>

                            {/* Center Search Bar */}
                            <form 
                                onSubmit={submitHandler}
                                className={`hidden md:flex flex-1 max-w-lg mx-6 relative transition-all duration-300 ${isSearchFocused ? 'max-w-xl' : ''}`}
                            >
                                <div className={`relative w-full transition-all duration-300 ${isSearchFocused ? 'ring-2 ring-primary-500/20' : ''} rounded-xl`}>
                                    <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${isSearchFocused ? 'text-primary-500' : 'text-slate-400'}`} />
                                    <input
                                        type="text"
                                        placeholder="Search products, brands, categories..."
                                        className="w-full bg-slate-50/80 hover:bg-slate-100/80 focus:bg-white border border-slate-200/60 focus:border-primary-400 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none transition-all duration-300 font-medium text-slate-700 placeholder:text-slate-400"
                                        onChange={(e) => setKeyword(e.target.value)}
                                        onFocus={() => setIsSearchFocused(true)}
                                        onBlur={() => setIsSearchFocused(false)}
                                    />
                                </div>
                            </form>

                            {/* Action Buttons */}
                            <div className="flex items-center space-x-1 md:space-x-2">
                                {/* Wishlist */}
                                <Link 
                                    to="/wishlist" 
                                    className="relative p-2.5 rounded-xl hover:bg-slate-50 transition-all duration-200 group hidden sm:flex"
                                    title="Wishlist"
                                >
                                    <Heart className="w-[20px] h-[20px] text-slate-500 group-hover:text-rose-500 transition-colors" />
                                </Link>

                                {/* Cart */}
                                <Link 
                                    to="/cart" 
                                    className="relative p-2.5 rounded-xl hover:bg-slate-50 transition-all duration-200 group flex items-center"
                                >
                                    <ShoppingCart className="w-[20px] h-[20px] text-slate-500 group-hover:text-primary-600 transition-colors" />
                                    <AnimatePresence>
                                        {itemsCount > 0 && (
                                            <motion.span 
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                exit={{ scale: 0 }}
                                                className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center bg-gradient-to-r from-accent to-rose-500 text-white text-[10px] font-bold px-1 rounded-full ring-2 ring-white shadow-sm"
                                            >
                                                {itemsCount}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                    <span className="hidden lg:block ml-1.5 text-sm font-semibold text-slate-600">Cart</span>
                                </Link>

                                {/* Divider */}
                                <div className="w-px h-6 bg-slate-200 mx-1 hidden md:block" />

                                {/* User Menu */}
                                {userInfo ? (
                                    <div className="relative">
                                        <button 
                                            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                            className="flex items-center space-x-2 py-1.5 pl-2 pr-3 rounded-xl hover:bg-slate-50 transition-all group"
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-sm">
                                                <span className="text-white text-xs font-black">{userInfo.name.charAt(0).toUpperCase()}</span>
                                            </div>
                                            <span className="text-sm font-semibold text-slate-700 hidden sm:block max-w-[80px] truncate">{userInfo.name.split(' ')[0]}</span>
                                            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        <AnimatePresence>
                                            {isUserMenuOpen && (
                                                <>
                                                    <motion.div
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        exit={{ opacity: 0 }}
                                                        className="fixed inset-0 z-40"
                                                        onClick={() => setIsUserMenuOpen(false)}
                                                    />
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                                        transition={{ duration: 0.15 }}
                                                        className="absolute right-0 mt-2 w-56 bg-white rounded-2xl overflow-hidden shadow-xl shadow-slate-200/60 border border-slate-100 z-50 py-2"
                                                    >
                                                        {/* User info */}
                                                        <div className="px-4 py-3 border-b border-slate-100">
                                                            <p className="text-sm font-bold text-slate-900">{userInfo.name}</p>
                                                            <p className="text-xs text-slate-400 truncate">{userInfo.email}</p>
                                                        </div>

                                                        <div className="py-1">
                                                            <Link 
                                                                to="/profile" 
                                                                onClick={() => setIsUserMenuOpen(false)}
                                                                className="flex items-center space-x-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                                                            >
                                                                <User className="w-4 h-4" />
                                                                <span className="font-medium">My Profile</span>
                                                            </Link>
                                                            <Link 
                                                                to="/orders" 
                                                                onClick={() => setIsUserMenuOpen(false)}
                                                                className="flex items-center space-x-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                                                            >
                                                                <Package className="w-4 h-4" />
                                                                <span className="font-medium">My Orders</span>
                                                            </Link>
                                                        </div>

                                                        {userInfo.isAdmin && (
                                                            <div className="border-t border-slate-100 py-1">
                                                                <Link 
                                                                    to="/admin/dashboard" 
                                                                    onClick={() => setIsUserMenuOpen(false)}
                                                                    className="flex items-center space-x-3 px-4 py-2.5 text-sm text-primary-600 hover:bg-primary-50 transition-colors"
                                                                >
                                                                    <LayoutDashboard className="w-4 h-4" />
                                                                    <span className="font-semibold">Admin Panel</span>
                                                                </Link>
                                                            </div>
                                                        )}

                                                        <div className="border-t border-slate-100 py-1">
                                                            <button 
                                                                onClick={logoutHandler}
                                                                className="w-full flex items-center space-x-3 px-4 py-2.5 text-sm text-rose-500 hover:bg-rose-50 transition-colors"
                                                            >
                                                                <LogOut className="w-4 h-4" />
                                                                <span className="font-medium">Sign Out</span>
                                                            </button>
                                                        </div>
                                                    </motion.div>
                                                </>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <Link 
                                        to="/login" 
                                        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-xl text-sm font-semibold hover:from-slate-800 hover:to-slate-700 transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
                                    >
                                        <User className="w-4 h-4" />
                                        <span>Sign In</span>
                                    </Link>
                                )}

                                {/* Mobile Menu Toggle */}
                                <button 
                                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                    className="md:hidden p-2.5 rounded-xl hover:bg-slate-50 transition-all"
                                >
                                    {isMobileMenuOpen ? <X className="w-5 h-5 text-slate-600" /> : <Menu className="w-5 h-5 text-slate-600" />}
                                </button>
                            </div>
                        </nav>

                        {/* Mobile Search & Menu */}
                        <AnimatePresence>
                            {isMobileMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="md:hidden overflow-hidden mt-2"
                                >
                                    <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-slate-100 p-4 shadow-lg space-y-3">
                                        <form onSubmit={submitHandler} className="relative">
                                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                            <input
                                                type="text"
                                                placeholder="Search products..."
                                                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 font-medium"
                                                onChange={(e) => setKeyword(e.target.value)}
                                            />
                                        </form>
                                        <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-50">
                                            <Heart className="w-5 h-5 text-slate-500" />
                                            <span className="text-sm font-medium text-slate-700">Wishlist</span>
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Header;
