import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Star, Truck, Shield, Sparkles, Check } from 'lucide-react';
import { products } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));
    const { addToCart } = useCart();
    const [size, setSize] = useState('M');
    const [qty, setQty] = useState(1);
    if (!product) return <div className="min-h-screen flex items-center justify-center"><div className="text-center"><p className="text-6xl mb-4">👗</p><Link to="/collections" className="text-maroon-900 font-bold">← Back to Collections</Link></div></div>;
    const disc = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    return (
        <div className="bg-cream min-h-screen py-8">
            <div className="container mx-auto px-4">
                <nav className="text-sm text-gray-600 mb-6"><Link to="/" className="hover:text-maroon-900">Home</Link> / <Link to="/collections" className="hover:text-maroon-900">Collections</Link> / <span className="text-maroon-900">{product.name}</span></nav>
                <div className="grid lg:grid-cols-2 gap-12">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg"><img src={product.image} alt={product.name} className="w-full h-full object-cover" /></div>
                    <div>
                        {product.tag && <span className="inline-block bg-maroon-900 text-white px-3 py-1 rounded-full text-xs font-bold mb-3">{product.tag}</span>}
                        <h1 className="font-playfair text-3xl md:text-4xl text-maroon-900 mb-3">{product.name}</h1>
                        <div className="flex items-center gap-3 mb-4"><div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`} />)}</div><span className="text-sm text-gray-600">{product.rating} ({product.reviews} reviews)</span></div>
                        <div className="flex items-baseline gap-3 mb-6"><span className="text-4xl font-bold text-maroon-900">₹{product.price.toLocaleString()}</span>{product.originalPrice && <><span className="text-xl text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-bold">{disc}% OFF</span></>}</div>
                        <p className="text-gray-700 mb-6">{product.description}</p>
                        <div className="space-y-2 mb-6 text-sm">
                            <p><b>Fabric:</b> {product.fabric}</p><p><b>Color:</b> {product.color}</p><p><b>Work:</b> {product.work}</p><p><b>Includes:</b> {product.includes}</p>
                        </div>
                        <h3 className="font-semibold mb-2">Select Size</h3>
                        <div className="flex flex-wrap gap-2 mb-6">{product.sizes.map(s => <button key={s} onClick={() => setSize(s)} className={`px-4 py-2 rounded-lg border-2 font-medium ${size === s ? 'border-maroon-900 bg-maroon-900 text-white' : 'border-gray-300 hover:border-maroon-900'}`}>{s}</button>)}</div>
                        <h3 className="font-semibold mb-2">Quantity</h3>
                        <div className="flex items-center gap-3 mb-6"><button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 border-2 rounded-lg font-bold">-</button><span className="w-10 text-center font-bold">{qty}</span><button onClick={() => setQty(qty + 1)} className="w-10 h-10 border-2 rounded-lg font-bold">+</button></div>
                        <div className="flex gap-3 mb-6">
                            <button onClick={() => addToCart(product, size, qty)} className="flex-1 bg-maroon-900 text-white py-4 rounded-full font-bold hover:bg-maroon-800 flex items-center justify-center gap-2"><ShoppingCart className="w-5 h-5" /> Add to Cart</button>
                            <button onClick={() => { addToCart(product, size, qty); window.location.href = '/checkout'; }} className="flex-1 bg-gold-500 text-maroon-900 py-4 rounded-full font-bold hover:bg-gold-400">Buy Now</button>
                        </div>
                        {product.aiReady && <Link to="/virtual-trial" className="block bg-purple-600 text-white py-3 rounded-full font-bold hover:bg-purple-700 text-center mb-6"><Sparkles className="w-5 h-5 inline mr-2" /> Try This Dress with AI Virtual Trial</Link>}
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <p className="flex gap-2"><Truck className="w-4 h-4 text-maroon-900" /> Free shipping above ₹2000</p>
                            <p className="flex gap-2"><Shield className="w-4 h-4 text-maroon-900" /> Pure fabric guarantee</p>
                            <p className="flex gap-2"><Check className="w-4 h-4 text-maroon-900" /> COD available</p>
                            <p className="flex gap-2"><Check className="w-4 h-4 text-maroon-900" /> Easy returns</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ProductDetail;