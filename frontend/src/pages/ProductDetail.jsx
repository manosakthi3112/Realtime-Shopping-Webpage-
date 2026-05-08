import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById, createProductReview } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck, RotateCcw, Plus, Minus, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import RelatedProducts from '../components/RelatedProducts';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [qty, setQty] = useState(1);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    const { product, loading, error } = useSelector((state) => state.product);
    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(fetchProductById(id));
    }, [dispatch, id]);

    const addToCartHandler = () => {
        dispatch(addToCart({
            productId: product._id,
            name: product.name,
            image: product.image,
            price: product.price,
            countInStock: product.countInStock,
            quantity: Number(qty)
        }));
        navigate('/cart');
    };

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(createProductReview({ id, review: { rating, comment } }))
            .unwrap()
            .then(() => {
                alert('Review Submitted!');
                setRating(0);
                setComment('');
                dispatch(fetchProductById(id));
            })
            .catch((err) => alert(err));
    };

    if (loading) return (
        <div className="max-w-7xl mx-auto px-6 py-20 animate-pulse">
            <div className="h-10 w-32 bg-slate-100 rounded-xl mb-10" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="aspect-square bg-slate-100 rounded-[3rem]" />
                <div className="space-y-6">
                    <div className="h-12 w-3/4 bg-slate-100 rounded-xl" />
                    <div className="h-6 w-1/4 bg-slate-100 rounded-xl" />
                    <div className="h-32 w-full bg-slate-100 rounded-xl" />
                </div>
            </div>
        </div>
    );

    if (error) return <div className="max-w-7xl mx-auto px-6 py-20 text-rose-500 font-bold">{error}</div>;

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            {/* Breadcrumb / Back */}
            <Link to="/" className="inline-flex items-center space-x-2 text-slate-500 hover:text-primary-600 transition-colors mb-10 group">
                <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100 group-hover:border-primary-200">
                    <ArrowLeft className="w-4 h-4" />
                </div>
                <span className="font-bold text-sm tracking-tight">Back to Collection</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Image Gallery Column */}
                <div className="lg:col-span-7">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative rounded-[3rem] overflow-hidden bg-white border border-slate-100 shadow-sm aspect-square lg:aspect-auto lg:h-[600px]"
                    >
                        <img 
                            src={product.image} 
                            alt={product.name} 
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </div>

                {/* Info & Purchase Column */}
                <div className="lg:col-span-5 space-y-8">
                    <div>
                        <div className="inline-block px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                            {product.category?.name || 'New Arrival'}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-4">
                            {product.name}
                        </h1>
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                                ))}
                            </div>
                            <span className="text-sm font-bold text-slate-400">
                                {product.numReviews} Verified Reviews
                            </span>
                        </div>
                    </div>

                    <div className="flex items-baseline space-x-2">
                        <span className="text-4xl font-black text-slate-900">₹{product.price}</span>
                        <span className="text-slate-400 text-sm font-medium line-through">₹{(product.price * 1.2).toFixed(2)}</span>
                    </div>

                    <p className="text-slate-600 leading-relaxed font-medium">
                        {product.description}
                    </p>

                    {/* Features Card */}
                    <div className="grid grid-cols-3 gap-2 py-6 border-y border-slate-100">
                        <div className="text-center space-y-1">
                            <ShieldCheck className="w-5 h-5 mx-auto text-primary-500" />
                            <p className="text-[10px] font-bold text-slate-900">Warranty</p>
                            <p className="text-[8px] text-slate-400 uppercase">2 Years</p>
                        </div>
                        <div className="text-center space-y-1 border-x border-slate-100 px-2">
                            <Truck className="w-5 h-5 mx-auto text-primary-500" />
                            <p className="text-[10px] font-bold text-slate-900">Shipping</p>
                            <p className="text-[8px] text-slate-400 uppercase">Free Express</p>
                        </div>
                        <div className="text-center space-y-1">
                            <RotateCcw className="w-5 h-5 mx-auto text-primary-500" />
                            <p className="text-[10px] font-bold text-slate-900">Returns</p>
                            <p className="text-[8px] text-slate-400 uppercase">30 Days</p>
                        </div>
                    </div>

                    {/* Purchase Box */}
                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100 space-y-6">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-700 uppercase tracking-tighter">Availability</span>
                            <span className={`text-sm font-black ${product.countInStock > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {product.countInStock > 0 ? `${product.countInStock} Left in Stock` : 'Out of Stock'}
                            </span>
                        </div>

                        {product.countInStock > 0 && (
                            <div className="flex items-center space-x-6">
                                <span className="text-sm font-bold text-slate-700 uppercase tracking-tighter">Quantity</span>
                                <div className="flex items-center space-x-4 bg-white rounded-2xl p-2 border border-slate-100 shadow-sm">
                                    <button 
                                        onClick={() => setQty(Math.max(1, qty - 1))}
                                        className="p-1 hover:bg-slate-50 rounded-lg"
                                    >
                                        <Minus className="w-4 h-4 text-slate-400" />
                                    </button>
                                    <span className="w-8 text-center font-black text-slate-900">{qty}</span>
                                    <button 
                                        onClick={() => setQty(Math.min(product.countInStock, qty + 1))}
                                        className="p-1 hover:bg-slate-50 rounded-lg transition-all"
                                    >
                                        <Plus className="w-4 h-4 text-slate-400" />
                                    </button>
                                </div>
                            </div>
                        )}

                        <button 
                            onClick={addToCartHandler}
                            disabled={product.countInStock === 0}
                            className="w-full btn-primary py-4 flex items-center justify-center space-x-3 group"
                        >
                            <ShoppingCart className="w-5 h-5 transition-transform group-hover:scale-110" />
                            <span className="text-lg">Add to Cart</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="mt-20 border-t border-slate-100 pt-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div className="space-y-10">
                        <div>
                            <h2 className="text-4xl font-black text-slate-900 mb-4">Customer Reviews</h2>
                            <div className="flex items-center space-x-4">
                                <div className="text-5xl font-black text-primary-600">{product.rating}</div>
                                <div>
                                    <div className="flex items-center space-x-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                                        ))}
                                    </div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Based on {product.reviews?.length} reviews</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {product.reviews?.length === 0 && <p className="text-slate-500 font-medium italic">No reviews yet. Be the first to share your experience!</p>}
                            {product.reviews?.map((review) => (
                                <motion.div 
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    key={review._id} 
                                    className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <p className="font-black text-slate-900">{review.name}</p>
                                        <div className="flex items-center space-x-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-slate-600 font-medium text-sm leading-relaxed">{review.comment}</p>
                                    <p className="text-[10px] text-slate-400 mt-4 font-bold uppercase">{new Date(review.createdAt).toLocaleDateString()}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Write a Review */}
                    <div className="lg:pl-10">
                        <div className="bg-slate-50 rounded-[3rem] p-10 border border-slate-100">
                            <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center space-x-3">
                                <MessageSquare className="w-6 h-6 text-primary-500" />
                                <span>Write a Review</span>
                            </h3>

                            {userInfo ? (
                                <form onSubmit={submitHandler} className="space-y-6">
                                    <div>
                                        <label className="block text-xs font-black text-slate-400 tracking-widest uppercase mb-3 text-center">Your Rating</label>
                                        <div className="flex justify-center space-x-4">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    type="button"
                                                    onClick={() => setRating(star)}
                                                    className="group transition-transform hover:scale-125"
                                                >
                                                    <Star className={`w-8 h-8 ${rating >= star ? 'text-amber-400 fill-amber-400' : 'text-slate-300 group-hover:text-amber-200'}`} />
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-black text-slate-400 tracking-widest uppercase mb-3">Your Experience</label>
                                        <textarea
                                            value={comment}
                                            onChange={(e) => setComment(e.target.value)}
                                            rows="4"
                                            placeholder="Tell others what you think about this product..."
                                            className="input-field resize-none h-40 pt-4"
                                            required
                                        ></textarea>
                                    </div>

                                    <button type="submit" className="w-full btn-primary py-4">
                                        Post Review
                                    </button>
                                </form>
                            ) : (
                                <div className="text-center py-6">
                                    <p className="text-slate-600 font-medium mb-6">Please sign in to write a review of this product.</p>
                                    <Link to="/login" className="btn-secondary px-10">Login Now</Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
