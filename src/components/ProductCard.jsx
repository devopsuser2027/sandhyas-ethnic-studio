import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
    return (
        <Link to={`/product/${product.id}`} className="group block">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
                <div className="relative overflow-hidden aspect-[3/4]">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    {product.tag && <span className="absolute top-3 left-3 bg-maroon-900 text-white px-3 py-1 rounded-full text-xs font-bold">{product.tag}</span>}
                    {discount > 0 && <span className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">-{discount}%</span>}
                    {product.aiReady && <span className="absolute bottom-3 right-3 bg-purple-600 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1"><Sparkles className="w-3 h-3" /> AI Try-On</span>}
                </div>
                <div className="p-4">
                    <p className="text-xs text-gray-500 mb-1">{product.fabric}</p>
                    <h3 className="font-bold text-maroon-900 mb-1 line-clamp-2 group-hover:text-gold-600 transition">{product.name}</h3>
                    <p className="text-xs text-gray-600 mb-2">Color: {product.color}</p>
                    <div className="flex items-center gap-1 mb-2"><span className="text-yellow-500 text-sm">★</span><span className="text-xs text-gray-600">{product.rating} ({product.reviews})</span></div>
                    <div className="flex items-center justify-between">
                        <div><span className="text-lg font-bold text-maroon-900">₹{product.price.toLocaleString()}</span>{product.originalPrice && <span className="text-xs text-gray-400 line-through ml-2">₹{product.originalPrice.toLocaleString()}</span>}</div>
                        <button onClick={e => { e.preventDefault(); addToCart(product, 'M', 1); }} className="p-2 bg-maroon-900 text-white rounded-full hover:bg-gold-500 hover:text-maroon-900 transition"><ShoppingCart className="w-4 h-4" /></button>
                    </div>
                </div>
            </div>
        </Link>
    );
};
export default ProductCard;