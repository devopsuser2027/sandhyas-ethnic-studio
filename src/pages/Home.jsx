import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Truck, Shield, Phone, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data/products.js';

const Home = () => {
    const featured = products.slice(0, 4);
    const arrivals = products.slice(4, 8);
    const budget = products.filter(p => p.price < 2000);
    const cats = [
        { id: 'party-wear', name: 'Party Wear', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600', desc: 'Natural Crepe & Chinnon luxury', count: 28 },
        { id: 'festive', name: 'Festive Collection', image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600', desc: 'Dasara & Diwali specials', count: 56 },
        { id: 'casual', name: 'Daily & Casual', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600', desc: 'Mul Cotton & Jamdani comfort', count: 75 },
    ];
    return (
        <div className="bg-cream">
            <section className="relative min-h-screen flex items-center bg-gradient-to-br from-maroon-900 via-maroon-800 to-maroon-950 overflow-hidden">
                <div className="container mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="animate-fade-in">
                        <p className="text-gold-400 text-sm tracking-widest mb-4">SANDHYA'S ETHNIC STUDIO</p>
                        <h1 className="font-playfair text-5xl md:text-7xl text-gold-400 mb-6 leading-tight">Tradition Woven<br />in Elegance</h1>
                        <p className="text-xl text-white/90 mb-3">Pure Natural Crepe • Mul Chanderi • Pure Chinnon • Mul Cotton</p>
                        <p className="text-lg text-white/70 mb-8">Handcrafted women's dresses for festivals, parties & everyday grace. Starting from ₹949.</p>
                        <div className="flex flex-wrap gap-4 mb-8">
                            <Link to="/collections/party-wear" className="bg-gold-500 text-maroon-900 px-8 py-4 rounded-full font-bold hover:bg-gold-400 transition flex items-center gap-2 shadow-xl">Shop Festive <ArrowRight className="w-5 h-5" /></Link>
                            <Link to="/virtual-trial" className="border-2 border-gold-400 text-gold-400 px-8 py-4 rounded-full font-bold hover:bg-gold-400 hover:text-maroon-900 transition flex items-center gap-2"><Sparkles className="w-5 h-5" /> Try On Virtually</Link>
                        </div>
                        <div className="flex flex-wrap gap-6 text-sm text-white/70">
                            <span className="flex items-center gap-2"><Phone className="w-4 h-4" /> 8142711858</span>
                            <span className="flex items-center gap-2"><Truck className="w-4 h-4" /> Pan India Shipping</span>
                            <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Pure Fabric Guarantee</span>
                        </div>
                    </div>
                    <div className="relative animate-fade-in">
                        <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800" alt="Natural Crepe Anarkali" className="rounded-2xl shadow-2xl max-h-[600px] object-cover w-full" />
                        <div className="absolute -bottom-6 -left-6 bg-gold-500 text-maroon-900 p-6 rounded-2xl shadow-2xl"><p className="font-bold text-3xl">₹2,999</p><p className="text-sm">onwards • Pure Fabric</p></div>
                    </div>
                </div>
            </section>

            <section className="bg-maroon-900 text-white py-8">
                <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-5 gap-6">
                    {[{ i: '🌿', t: 'Pure Natural Crepe', d: 'Feel the fineness' }, { i: '🧵', t: 'Hand Thread Work', d: 'Artisan crafted' }, { i: '✨', t: 'Mirror & Pearl', d: 'Premium detailing' }, { i: '🪷', t: 'Mul Chanderi', d: 'Traditional weave' }, { i: '🎁', t: 'Dupatta Included', d: 'With every set' }].map((x, n) => (
                        <div key={n} className="text-center"><p className="text-3xl mb-2">{x.i}</p><p className="font-bold text-sm">{x.t}</p><p className="text-xs text-white/70">{x.d}</p></div>
                    ))}
                </div>
            </section>

            <section className="py-20 container mx-auto px-4">
                <div className="text-center mb-12"><p className="text-gold-600 text-sm tracking-widest mb-2">EXPLORE OUR RANGE</p><h2 className="font-playfair text-4xl md:text-5xl text-maroon-900">Shop by Category</h2></div>
                <div className="grid md:grid-cols-3 gap-6">
                    {cats.map(c => (
                        <Link key={c.id} to={`/collections/${c.id}`} className="group relative overflow-hidden rounded-2xl shadow-lg aspect-[4/5]">
                            <img src={c.image} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/95 via-maroon-900/50 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-6 text-white"><h3 className="font-playfair text-2xl mb-2">{c.name}</h3><p className="text-sm text-white/80 mb-2">{c.desc}</p><p className="text-gold-400 font-bold text-sm">{c.count} designs →</p></div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-end mb-12"><div><p className="text-gold-600 text-sm tracking-widest mb-2">CURATED FOR YOU</p><h2 className="font-playfair text-4xl md:text-5xl text-maroon-900">Featured Dresses</h2></div><Link to="/collections" className="text-maroon-900 font-bold hover:text-gold-600 hidden md:block">View All →</Link></div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{featured.map(p => <ProductCard key={p.id} product={p} />)}</div>
                </div>
            </section>

            <section className="py-20 bg-gradient-to-r from-purple-900 via-maroon-900 to-purple-900 text-white">
                <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <p className="text-gold-400 text-sm tracking-widest mb-2">✨ AI-POWERED FEATURE</p>
                        <h2 className="font-playfair text-4xl md:text-5xl text-gold-400 mb-4">Virtual Trial Room</h2>
                        <p className="text-xl mb-2 font-bold">See Yourself in Our Dresses!</p>
                        <p className="mb-6 text-white/80">Upload your photo, pick any dress, and our AI shows you exactly how it looks. Perfect for NRIs and outstation customers!</p>
                        <Link to="/virtual-trial" className="bg-gold-500 text-maroon-900 px-8 py-3 rounded-full font-bold hover:bg-gold-400 transition inline-block">Launch AI Trial ✨</Link>
                    </div>
                    <div className="flex justify-center gap-4">
                        <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/20 text-center"><div className="text-5xl mb-2">📷</div><p className="text-sm">Your Photo</p></div>
                        <div className="text-4xl self-center text-gold-400">→</div>
                        <div className="bg-gold-500/20 backdrop-blur p-6 rounded-2xl border-2 border-gold-400 text-center"><div className="text-5xl mb-2">✨</div><p className="text-sm text-gold-400 font-bold">AI Look</p></div>
                    </div>
                </div>
            </section>

            <section className="py-20 container mx-auto px-4">
                <div className="text-center mb-12"><p className="text-gold-600 text-sm tracking-widest mb-2">FRESH STOCK</p><h2 className="font-playfair text-4xl md:text-5xl text-maroon-900">New Arrivals</h2></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{arrivals.map(p => <ProductCard key={p.id} product={p} />)}</div>
            </section>

            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12"><p className="text-gold-600 text-sm tracking-widest mb-2">VALUE FOR MONEY</p><h2 className="font-playfair text-4xl md:text-5xl text-maroon-900">Budget Picks Under ₹2000</h2></div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{budget.map(p => <ProductCard key={p.id} product={p} />)}</div>
                </div>
            </section>

            <section className="py-20 bg-cream">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12"><p className="text-gold-600 text-sm tracking-widest mb-2">LOVED BY CUSTOMERS</p><h2 className="font-playfair text-4xl text-maroon-900">What They Say</h2></div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[{ n: 'Priya S.', l: 'Hyderabad', t: 'The Natural Crepe quality is amazing! Felt so premium.' }, { n: 'Lakshmi R.', l: 'Chennai', t: 'Ordered Mul Chanderi for Dasara. The magam work is so detailed!' }, { n: 'Anitha K.', l: 'USA (NRI)', t: 'Virtual Trial Room helped me choose from abroad. Amazing!' }].map((r, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl shadow-md"><div className="flex gap-1 mb-3">{[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-yellow-500 text-yellow-500" />)}</div><p className="text-gray-700 mb-4 italic">"{r.t}"</p><p className="font-bold text-maroon-900">{r.n}</p><p className="text-sm text-gray-500">{r.l}</p></div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};
export default Home;