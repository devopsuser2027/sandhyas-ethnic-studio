import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

const Cart = () => {
    const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();
    const shipping = cartTotal > 2000 ? 0 : 99;
    const total = cartTotal + shipping;
    if (cart.length === 0) return (
        <div className="min-h-[60vh] bg-cream flex items-center justify-center"><div className="text-center">
            <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-4" /><h2 className="font-playfair text-3xl text-maroon-900 mb-3">Your cart is empty</h2>
            <Link to="/collections" className="bg-maroon-900 text-white px-8 py-3 rounded-full font-bold">Start Shopping</Link>
        </div></div>
    );
    return (
        <div className="bg-cream min-h-screen py-12">
            <div className="container mx-auto px-4"><h1 className="font-playfair text-4xl text-maroon-900 mb-8">Shopping Cart</h1>
                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {cart.map(item => (
                            <div key={`${item.id}-${item.size}`} className="bg-white rounded-2xl p-4 shadow-md flex gap-4">
                                <img src={item.image} className="w-24 h-32 object-cover rounded-lg" />
                                <div className="flex-1"><h3 className="font-bold text-maroon-900 mb-1">{item.name}</h3><p className="text-sm text-gray-600 mb-1">{item.fabric} • {item.color}</p><p className="text-sm text-gray-600 mb-2">Size: {item.size}</p>
                                    <div className="flex items-center gap-3"><button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} className="p-1 border rounded"><Minus className="w-4 h-4" /></button><span className="font-bold w-8 text-center">{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} className="p-1 border rounded"><Plus className="w-4 h-4" /></button></div>
                                </div>
                                <div className="text-right"><p className="font-bold text-lg text-maroon-900">₹{(item.price * item.quantity).toLocaleString()}</p><button onClick={() => removeFromCart(item.id, item.size)} className="text-red-500 mt-2"><Trash2 className="w-5 h-5" /></button></div>
                            </div>
                        ))}
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-md h-fit">
                        <h3 className="font-bold text-xl text-maroon-900 mb-4">Order Summary</h3>
                        <div className="space-y-3 mb-4 text-sm"><div className="flex justify-between"><span>Subtotal</span><span className="font-bold">₹{cartTotal.toLocaleString()}</span></div><div className="flex justify-between"><span>Shipping</span><span className="font-bold">{shipping === 0 ? <span className="text-green-600">FREE</span> : `₹${shipping}`}</span></div></div>
                        <div className="border-t pt-4 mb-6 flex justify-between text-xl font-bold"><span>Total</span><span className="text-maroon-900">₹{total.toLocaleString()}</span></div>
                        <Link to="/checkout" className="block bg-maroon-900 text-white py-4 rounded-full font-bold text-center hover:bg-maroon-800 flex items-center justify-center gap-2">Checkout <ArrowRight className="w-5 h-5" /></Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Cart;