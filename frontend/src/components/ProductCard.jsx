import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const addToCartHandler = () => {
        dispatch(addToCart({
            productId: product._id,
            name: product.name,
            image: product.image,
            price: product.price,
            countInStock: product.countInStock,
            quantity: 1
        }));
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="group relative bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500"
        >
            {/* Image Section */}
            <div className="relative aspect-square overflow-hidden bg-slate-50">
                <Link to={`/product/${product._id}`}>
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                </Link>
                
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                    <button 
                        onClick={addToCartHandler}
                        className="p-3 bg-white text-dark rounded-full shadow-lg hover:bg-primary-600 hover:text-white transition-all transform translate-y-10 group-hover:translate-y-0 duration-500 delay-75"
                        title="Add to Cart"
                    >
                        <ShoppingCart className="w-5 h-5" />
                    </button>
                    <Link 
                        to={`/product/${product._id}`}
                        className="p-3 bg-white text-dark rounded-full shadow-lg hover:bg-primary-600 hover:text-white transition-all transform translate-y-10 group-hover:translate-y-0 duration-500"
                    >
                        <Eye className="w-5 h-5" />
                    </Link>
                </div>

                {product.countInStock === 0 && (
                    <div className="absolute top-4 left-4">
                        <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                            Out of Stock
                        </span>
                    </div>
                )}
            </div>

            {/* Info Section */}
            <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-primary-600 uppercase tracking-widest">
                        {product.category?.name || 'Category'}
                    </span>
                    <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span className="text-xs font-semibold text-slate-600">{product.rating}</span>
                    </div>
                </div>

                <Link to={`/product/${product._id}`}>
                    <h3 className="text-slate-800 font-bold text-lg mb-1 line-clamp-1 group-hover:text-primary-600 transition-colors">
                        {product.name}
                    </h3>
                </Link>
                
                <p className="text-slate-500 text-xs line-clamp-2 mb-4 h-8">
                    {product.description}
                </p>

                <div className="flex items-center justify-between">
                    <span className="text-xl font-black text-slate-900">₹{product.price}</span>
                    <button 
                         onClick={addToCartHandler}
                         disabled={product.countInStock === 0}
                         className="text-xs font-bold text-primary-600 hover:text-primary-700 underline underline-offset-4 decoration-primary-200 hover:decoration-primary-600 transition-all"
                    >
                        Quick Add +
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
