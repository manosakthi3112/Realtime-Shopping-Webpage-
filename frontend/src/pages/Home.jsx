import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { fetchProducts } from '../redux/slices/productSlice';
import { fetchCategories } from '../redux/slices/categorySlice';
import ProductCard from '../components/ProductCard';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Filter } from 'lucide-react';

const Home = () => {
    const { keyword, pageNumber = 1 } = useParams();
    const dispatch = useDispatch();

    const { products, loading, error, pages, page } = useSelector((state) => state.product);
    const { categories, loading: catLoading } = useSelector((state) => state.category);

    useEffect(() => {
        dispatch(fetchProducts({ keyword, pageNumber }));
        dispatch(fetchCategories());
    }, [dispatch, keyword, pageNumber]);

    return (
        <div className="pb-20">
            {!keyword && <Hero />}

            <div className="max-w-7xl mx-auto px-6">
                {/* Categories Section */}
                {!keyword && (
                    <section className="py-20">
                        <div className="flex items-center justify-between mb-12">
                            <div>
                                <h2 className="text-3xl font-black text-slate-900 mb-2">Browse by Category</h2>
                                <p className="text-slate-500 font-medium">Explore our curated collections across all industries.</p>
                            </div>
                            <button className="hidden md:flex items-center space-x-2 text-primary-600 font-bold hover:text-primary-700 transition-colors">
                                <span>View All</span>
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                            {catLoading ? (
                                [...Array(5)].map((_, i) => (
                                    <div key={i} className="h-40 bg-slate-100 rounded-3xl animate-pulse" />
                                ))
                            ) : (
                                categories.map((cat, i) => (
                                    <motion.div
                                        key={cat._id}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.1 }}
                                        viewport={{ once: true }}
                                        className="relative group h-48 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
                                    >
                                        <Link to={`/search/${cat.name}`} className="block w-full h-full relative cursor-pointer">
                                            <img 
                                                src={cat.image} 
                                                alt={cat.name} 
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                                            <div className="absolute bottom-5 left-5 right-5 pointer-events-none">
                                                <p className="text-white font-bold text-center tracking-tight group-hover:-translate-y-1 transition-transform">{cat.name}</p>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))
                            )}
                        </div>
                    </section>
                )}

                {/* Products Grid */}
                <section id="products" className="py-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
                        <div>
                            <div className="flex items-center space-x-2 text-primary-600 font-bold text-xs uppercase tracking-widest mb-2">
                                <Sparkles className="w-4 h-4" />
                                <span>{keyword ? 'Search Results' : 'Just For You'}</span>
                            </div>
                            <h2 className="text-4xl font-black text-slate-900">
                                {keyword ? `Results for "${keyword}"` : 'Discover Latest Tech'}
                            </h2>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <button className="flex items-center space-x-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-primary-500 transition-all font-semibold text-slate-700 text-sm">
                                <Filter className="w-4 h-4" />
                                <span>Filters</span>
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="h-[400px] bg-slate-100 rounded-3xl animate-pulse" />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="bg-rose-50 border border-rose-200 text-rose-600 p-6 rounded-3xl font-medium">
                            {error}
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-20">
                            <h3 className="text-2xl font-bold text-slate-400">No products found.</h3>
                            <Link to="/" className="text-primary-600 font-bold mt-4 inline-block underline">Go Back</Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}

                    {/* Pagination - Simplified for now */}
                    {pages > 1 && (
                        <div className="flex justify-center mt-12 space-x-2">
                            {[...Array(pages).keys()].map((x) => (
                                <Link
                                    key={x + 1}
                                    to={keyword ? `/search/${keyword}/page/${x + 1}` : `/page/${x + 1}`}
                                    className={`px-4 py-2 rounded-xl font-bold transition-all ${
                                        x + 1 === page 
                                        ? 'bg-primary-600 text-white shadow-lg' 
                                        : 'bg-white border border-slate-200 text-slate-600 hover:border-primary-400'
                                    }`}
                                >
                                    {x + 1}
                                </Link>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default Home;
