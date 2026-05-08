import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';
import { Sparkles } from 'lucide-react';

const RelatedProducts = ({ categoryId, currentProductId }) => {
    const [related, setRelated] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRelated = async () => {
            try {
                // Fetch products in the same category
                // For now, we'll just filter on the frontend or hit the main endpoint
                const { data } = await axios.get('/api/products');
                const filtered = data.products
                    .filter(p => p.category?._id === categoryId && p._id !== currentProductId)
                    .slice(0, 4);
                setRelated(filtered);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };

        if (categoryId) {
            fetchRelated();
        }
    }, [categoryId, currentProductId]);

    if (loading) return null;
    if (related.length === 0) return null;

    return (
        <div className="mt-20">
            <div className="flex items-center space-x-2 text-primary-600 font-bold text-xs uppercase tracking-widest mb-4">
                <Sparkles className="w-4 h-4" />
                <span>AI Recommended</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-10">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {related.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default RelatedProducts;
