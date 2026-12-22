import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => (
    <footer className="bg-maroon-950 text-white">
        <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-3xl">🪷</span>
                    <div>
                        <h3 className="font-playfair text-xl font-bold text-gold-400">Sandhya's</h3>
                        <p className="text-xs text-gold-300">Ethnic Studio</p>
                    </div>
                </div>
                <p className="text-sm text-gray-300 mb-4">
                    Tradition Woven in Elegance. Handcrafted women's dresses in Pure Natural Crepe, Mul Chanderi, Chinnon & more.
                </p>
                <div className="flex gap-3">
                    <a href="https://instagram.com/sandhyasethnicstudio" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold-500 transition">📷</a>
                    <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold-500 transition">👍</a>
                    <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-gold-500 transition">▶️</a>
                </div>
            </div>

            <div>
                <h4 className="font-bold text-gold-400 mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                    <li><Link to="/collections" className="text-gray-300 hover:text-gold-400">All Collections</Link></li>
                    <li><Link to="/collections/party-wear" className="text-gray-300 hover:text-gold-400">Party Wear</Link></li>
                    <li><Link to="/collections/festive" className="text-gray-300 hover:text-gold-400">Festive Collection</Link></li>
                    <li><Link to="/virtual-trial" className="text-gray-300 hover:text-gold-400">Virtual Trial Room</Link></li>
                    <li><Link to="/about" className="text-gray-300 hover:text-gold-400">About Us</Link></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-gold-400 mb-4">Customer Care</h4>
                <ul className="space-y-2 text-sm">
                    <li><Link to="/contact" className="text-gray-300 hover:text-gold-400">Contact Us</Link></li>
                    <li><a href="#" className="text-gray-300 hover:text-gold-400">Shipping Policy</a></li>
                    <li><a href="#" className="text-gray-300 hover:text-gold-400">Return Policy</a></li>
                    <li><a href="#" className="text-gray-300 hover:text-gold-400">Size Guide</a></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-gold-400 mb-4">Get in Touch</h4>
                <ul className="space-y-3 text-sm">
                    <li className="flex gap-2"><Phone className="w-4 h-4 text-gold-400" /><a href="tel:8142711858" className="text-gray-300 hover:text-gold-400">8142711858</a></li>
                    <li className="flex gap-2"><Mail className="w-4 h-4 text-gold-400" /><span className="text-gray-300">info@sandhyasethnicstudio.com</span></li>
                    <li className="flex gap-2"><MapPin className="w-4 h-4 text-gold-400" /><span className="text-gray-300">India - Pan Delivery</span></li>
                </ul>
                <div className="mt-6">
                    <p className="text-sm mb-2">Subscribe for festive offers</p>
                    <div className="flex">
                        <input type="email" placeholder="Your email" className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-l-lg text-sm focus:outline-none" />
                        <button className="px-4 bg-gold-500 text-maroon-900 font-bold rounded-r-lg hover:bg-gold-400">Join</button>
                    </div>
                </div>
            </div>
        </div>

        <div className="border-t border-white/10 py-6">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                <p>© 2026 Sandhya's Ethnic Studio. All rights reserved.</p>
                <div className="flex gap-4"><span>💳 Razorpay</span><span>💰 UPI</span><span>💵 COD Available</span></div>
            </div>
        </div>
    </footer>
);

export default Footer;