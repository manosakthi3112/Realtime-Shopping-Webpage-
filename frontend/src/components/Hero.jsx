import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, Sparkles, Zap, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative w-full min-h-[85vh] flex items-center overflow-hidden bg-slate-50">
            {/* Dynamic Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-primary-200/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 mix-blend-multiply" />
                <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-accent/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 mix-blend-multiply" />
                
                {/* Modern subtle grid pattern */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
            </div>
            
            <div className="max-w-7xl mx-auto w-full px-6 py-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Text & CTA */}
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-8"
                    >
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span className="text-xs font-black uppercase tracking-wider text-slate-700">AK-ZON Next Gen</span>
                            <span className="px-2 py-0.5 rounded-full bg-primary-100 text-primary-700 text-[10px] font-bold">2026</span>
                        </motion.div>

                        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
                            The Future of <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent relative">
                                Shopping
                                <motion.span 
                                    className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-primary-600 to-accent rounded-full opacity-20"
                                    initial={{ width: 0 }}
                                    animate={{ width: '100%' }}
                                    transition={{ delay: 0.8, duration: 1 }}
                                />
                            </span> <br className="hidden sm:block" />
                            is Here.
                        </h1>

                        <p className="text-lg sm:text-xl text-slate-600 max-w-lg leading-relaxed font-medium">
                            Experience a curated marketplace featuring cutting-edge tech, premium lifestyle products, and lightning-fast delivery.
                        </p>

                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5 pt-4">
                            <Link 
                                to="/search/Electronics"
                                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-slate-900 rounded-2xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(0,0,0,0.6)]"
                            >
                                <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
                                <span className="relative flex items-center space-x-2">
                                    <span>Explore Collection</span>
                                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                </span>
                            </Link>
                            
                            <Link 
                                to="#products"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="group inline-flex items-center justify-center px-8 py-4 font-bold text-slate-700 bg-white border-2 border-slate-200 rounded-2xl hover:border-primary-500 hover:text-primary-600 transition-all hover:shadow-lg"
                            >
                                <ShoppingBag className="w-5 h-5 mr-2 group-hover:-rotate-12 transition-transform" />
                                <span>Shop Now</span>
                            </Link>
                        </div>

                        {/* Trust Indicators */}
                        <div className="flex flex-wrap items-center gap-6 pt-8 border-t border-slate-200/60 mt-8">
                            <div className="flex items-center space-x-2">
                                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><Zap className="w-4 h-4" /></div>
                                <span className="text-sm font-bold text-slate-700">Same Day Delivery</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><ShieldCheck className="w-4 h-4" /></div>
                                <span className="text-sm font-bold text-slate-700">Extended Warranty</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Visual Showcase */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        {/* Main Floating Image */}
                        <motion.div 
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative z-20 rounded-[3rem] overflow-hidden shadow-2xl shadow-primary-500/20 border-8 border-white bg-white"
                        >
                            <img 
                                src="https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=1000" 
                                alt="Premium Tech Setup" 
                                className="w-full h-[500px] object-cover"
                            />
                            
                            {/* Inner gradient overlay for depth */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                            
                            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                                <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/30 text-white">
                                    <p className="text-xs font-bold uppercase tracking-wider mb-1 opacity-80">Featured</p>
                                    <p className="font-black text-xl">MacBook Pro M3</p>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-white text-slate-900 flex items-center justify-center font-black shadow-lg">
                                    <ArrowRight className="-rotate-45" />
                                </div>
                            </div>
                        </motion.div>
                        
                        {/* Decorative background shapes behind image */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-gradient-to-tr from-primary-100 to-accent/10 rounded-[4rem] -rotate-6 z-10"></div>

                        {/* Floating Badge 1 */}
                        <motion.div 
                            animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute -left-12 top-20 z-30 bg-white/90 backdrop-blur-xl p-5 rounded-3xl shadow-xl border border-white"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="bg-gradient-to-br from-amber-400 to-orange-500 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                                    <Sparkles className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <p className="text-2xl font-black text-slate-900 leading-none">4.9<span className="text-amber-500 text-lg">★</span></p>
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-tighter mt-1">12k+ Reviews</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Badge 2 */}
                        <motion.div 
                            animate={{ y: [0, 20, 0], scale: [1, 1.05, 1] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                            className="absolute -right-8 bottom-24 z-30 bg-slate-900 text-white p-5 rounded-3xl shadow-2xl shadow-slate-900/40"
                        >
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-1">Weekly Deal</p>
                            <p className="text-lg font-black line-through text-slate-500">₹89,990</p>
                            <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">₹64,990</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
