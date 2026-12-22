import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const location = useLocation();

    const links = [
        { path: '/', label: 'Home' },
        { path: '/collections', label: 'Collections' },
        { path: '/collections/party-wear', label: 'Party Wear' },
        { path: '/collections/festive', label: 'Festive' },
        { path: '/virtual-trial', label: '✨ Virtual Trial', special: true },
        { path: '/about', label: 'About' },
        { path: '/contact', label: 'Contact' },
    ];

    const active = (p) => location.pathname === p;

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            {/* Top Bar */}
            <div className="bg-maroon-900 text-white text-xs py-2">
                <div className="container mx-auto px-4 flex justify-between">
                    <span>📞 8142711858 | Free shipping above ₹2000</span>
                    <div className="hidden md:flex gap-4">
                        <span>🚚 Pan India Delivery</span>
                        <span>💯 Pure Fabric Guarantee</span>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-3xl">🪷</span>
                        <div>
                            <h1 className="font-playfair text-xl md:text-2xl font-bold text-maroon-900 leading-tight">Sandhya's</h1>
                            <p className="text-xs text-gold-600 -mt-1">Ethnic Studio</p>
                        </div>
                    </Link>

                    {/* Desktop Nav Links */}
                    <div className="hidden lg:flex items-center gap-6">
                        {links.map((l) => (
                            <Link
                                key={l.path}
                                to={l.path}
                                className={`text-sm font-medium hover:text-maroon-700 ${l.special ? 'text-purple-600 font-bold' : ''
                                    } ${active(l.path) ? 'text-maroon-900 border-b-2 border-maroon-900' : 'text-gray-700'}`}
                            >
                                {l.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Icons */}
                    <div className="flex items-center gap-3">
                        <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 hover:bg-gray-100 rounded-full">
                            <Search className="w-5 h-5 text-gray-700" />
                        </button>

                        <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-full">
                            <ShoppingCart className="w-5 h-5 text-gray-700" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-maroon-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* User Auth Section */}
                        {user ? (
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-maroon-900 font-bold hidden md:block">{user.name}</span>
                                <button onClick={logout} className="text-sm text-red-600 hover:text-red-800 font-bold">
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="p-2 hover:bg-gray-100 rounded-full">
                                <User className="w-5 h-5 text-gray-700" />
                            </Link>
                        )}

                        {/* Mobile Menu Toggle */}
                        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2">
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>

                {/* Search Bar */}
                {searchOpen && (
                    <div className="mt-4 relative">
                        <input
                            placeholder="Search for Anarkalis, Frocks..."
                            className="w-full px-4 py-3 border rounded-lg focus:border-maroon-900 focus:outline-none"
                        />
                        <Search className="absolute right-3 top-3.5 w-5 h-5 text-gray-400" />
                    </div>
                )}

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="lg:hidden mt-4 space-y-1 border-t pt-4">
                        {links.map((l) => (
                            <Link
                                key={l.path}
                                to={l.path}
                                onClick={() => setIsOpen(false)}
                                className={`block py-2 px-3 rounded ${l.special ? 'text-purple-600 font-bold' : ''
                                    } ${active(l.path) ? 'bg-maroon-50 text-maroon-900' : 'text-gray-700'}`}
                            >
                                {l.label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;