import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Smartphone, Banknote, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const [done, setDone] = useState(false);
    const [addr, setAddr] = useState({ name: user?.name || '', phone: user?.phone || '', street: '', city: '', state: '', pincode: '' });
    const [pay, setPay] = useState('upi');
    const shipping = cartTotal > 2000 ? 0 : 99;
    const total = cartTotal + shipping;

    const placeOrder = () => {
        if (!addr.name || !addr.phone || !addr.street || !addr.city || !addr.pincode) return toast.error('Please fill all address fields');
        clearCart(); setDone(true); toast.success('🎉 Order placed successfully!');
    };
    if (done) return <div className="min-h-[60vh] bg-cream flex items-center justify-center"><div className="text-center bg-white p-12 rounded-2xl shadow-lg max-w-md">
        <CheckCircle className="w-20 h-20 mx-auto text-green-500 mb-4" /><h2 className="font-playfair text-3xl text-maroon-900 mb-3">Order Confirmed!</h2>
        <p className="text-gray-600 mb-6">You'll receive a confirmation call on {addr.phone} shortly.</p>
        <Link to="/" className="bg-maroon-900 text-white px-8 py-3 rounded-full font-bold">Back to Home</Link>
    </div></div>;
    if (cart.length === 0) return <div className="min-h-[60vh] flex items-center justify-center"><Link to="/collections" className="text-maroon-900 font-bold">← Your cart is empty. Start Shopping</Link></div>;

    return (
        <div className="bg-cream min-h-screen py-12">
            <div className="container mx-auto px-4"><h1 className="font-playfair text-4xl text-maroon-900 mb-8">Checkout</h1>
                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl p-6 shadow-md"><h3 className="font-bold text-xl text-maroon-900 mb-4">📍 Delivery Address</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                <input placeholder="Full Name *" value={addr.name} onChange={e => setAddr({ ...addr, name: e.target.value })} className="p-3 border rounded-lg focus:border-maroon-900 focus:outline-none" />
                                <input placeholder="Phone *" value={addr.phone} onChange={e => setAddr({ ...addr, phone: e.target.value })} className="p-3 border rounded-lg focus:border-maroon-900 focus:outline-none" />
                                <input placeholder="Street Address *" value={addr.street} onChange={e => setAddr({ ...addr, street: e.target.value })} className="md:col-span-2 p-3 border rounded-lg focus:border-maroon-900 focus:outline-none" />
                                <input placeholder="City *" value={addr.city} onChange={e => setAddr({ ...addr, city: e.target.value })} className="p-3 border rounded-lg focus:border-maroon-900 focus:outline-none" />
                                <input placeholder="State" value={addr.state} onChange={e => setAddr({ ...addr, state: e.target.value })} className="p-3 border rounded-lg focus:border-maroon-900 focus:outline-none" />
                                <input placeholder="PIN Code *" value={addr.pincode} onChange={e => setAddr({ ...addr, pincode: e.target.value })} className="p-3 border rounded-lg focus:border-maroon-900 focus:outline-none" />
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-md"><h3 className="font-bold text-xl text-maroon-900 mb-4">💳 Payment Method</h3>
                            {[{ id: 'upi', l: 'UPI (GPay, PhonePe, Paytm)', i: Smartphone }, { id: 'card', l: 'Credit/Debit Card', i: CreditCard }, { id: 'cod', l: 'Cash on Delivery', i: Banknote }].map(m => (
                                <label key={m.id} className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer mb-2 ${pay === m.id ? 'border-maroon-900 bg-maroon-50' : 'border-gray-200'}`}>
                                    <input type="radio" checked={pay === m.id} onChange={() => setPay(m.id)} className="accent-maroon-900" /><m.i className="w-5 h-5 text-maroon-900" /><span className="font-medium">{m.l}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 shadow-md h-fit">
                        <h3 className="font-bold text-xl text-maroon-900 mb-4">Order Summary</h3>
                        <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">{cart.map(i => (<div key={`${i.id}-${i.size}`} className="flex gap-3 pb-3 border-b"><img src={i.image} className="w-16 h-20 object-cover rounded" /><div className="flex-1"><p className="font-bold text-sm">{i.name}</p><p className="text-xs text-gray-600">{i.size} × {i.quantity}</p><p className="font-bold text-maroon-900">₹{(i.price * i.quantity).toLocaleString()}</p></div></div>))}</div>
                        <div className="space-y-2 mb-4 text-sm"><div className="flex justify-between"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div><div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div><div className="flex justify-between text-xl font-bold border-t pt-2"><span>Total</span><span className="text-maroon-900">₹{total.toLocaleString()}</span></div></div>
                        <button onClick={placeOrder} className="w-full bg-maroon-900 text-white py-4 rounded-full font-bold hover:bg-maroon-800">Place Order - ₹{total.toLocaleString()}</button>
                        <p className="text-xs text-gray-500 text-center mt-3">🔒 Secure payment powered by Razorpay</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Checkout;