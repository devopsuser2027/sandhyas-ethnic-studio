import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, Award, Users } from 'lucide-react';

const About = () => (
    <div className="bg-cream min-h-screen">
        <div className="bg-maroon-900 text-white py-16"><div className="container mx-auto px-4 text-center"><p className="text-gold-400 text-sm tracking-widest mb-2">OUR STORY</p><h1 className="font-playfair text-5xl text-gold-400 mb-4">About Sandhya's Ethnic Studio</h1><p className="text-xl text-white/80">Tradition Woven in Elegance - Crafting beautiful women's dresses since 2015</p></div></div>
        <div className="container mx-auto px-4 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                <div><h2 className="font-playfair text-4xl text-maroon-900 mb-6">Our Journey</h2>
                    <p className="text-gray-700 mb-4">Sandhya's Ethnic Studio began with a simple passion - to bring the finest handcrafted Indian ethnic wear to women who appreciate quality and tradition.</p>
                    <p className="text-gray-700 mb-4">From Pure Natural Crepe to Mul Chanderi, from Pure Chinnon to Jamdani Cotton - we source only the best fabrics and work with skilled artisans who pour their heart into every stitch.</p>
                    <p className="text-gray-700">Today, we serve customers across India and NRIs worldwide, bringing the elegance of Indian craftsmanship to their doorsteps.</p>
                </div>
                <div className="grid grid-cols-2 gap-4">{[{ i: Heart, l: 'Made with Love', d: 'Every dress crafted with care' }, { i: Sparkles, l: 'Premium Quality', d: 'Only pure fabrics' }, { i: Award, l: '10+ Years', d: 'Of craftsmanship' }, { i: Users, l: '10,000+', d: 'Happy customers' }].map((x, n) => (
                    <div key={n} className="bg-white p-6 rounded-2xl shadow-md text-center"><x.i className="w-10 h-10 mx-auto text-maroon-900 mb-2" /><h3 className="font-bold text-maroon-900">{x.l}</h3><p className="text-sm text-gray-600">{x.d}</p></div>))}</div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-md mb-16"><h2 className="font-playfair text-3xl text-maroon-900 mb-6 text-center">Our Fabric Promise</h2>
                <div className="grid md:grid-cols-3 gap-6">{[{ n: 'Pure Natural Crepe', d: 'Buttery soft, premium feel with elegant drape' }, { n: 'Mul Chanderi', d: 'Traditional weave with royal heritage' }, { n: 'Pure Chinnon', d: 'Lightweight luxury for special occasions' }, { n: 'Mul Cotton', d: 'Breathable comfort for everyday grace' }, { n: 'Jamdani Cotton', d: 'Handloom weaving, artisan crafted' }, { n: 'Raw Silk', d: 'Natural sheen, timeless elegance' }].map((f, i) => (
                    <div key={i} className="border-l-4 border-gold-500 pl-4"><h3 className="font-bold text-maroon-900 mb-1">{f.n}</h3><p className="text-sm text-gray-600">{f.d}</p></div>))}</div>
            </div>
            <div className="text-center"><h2 className="font-playfair text-3xl text-maroon-900 mb-6">Ready to Experience the Difference?</h2>
                <div className="flex flex-wrap justify-center gap-4"><Link to="/collections" className="bg-maroon-900 text-white px-8 py-3 rounded-full font-bold hover:bg-maroon-800">Shop Collections</Link><Link to="/virtual-trial" className="bg-purple-600 text-white px-8 py-3 rounded-full font-bold hover:bg-purple-700">✨ Try Virtual Trial</Link><a href="tel:8142711858" className="border-2 border-maroon-900 text-maroon-900 px-8 py-3 rounded-full font-bold hover:bg-maroon-900 hover:text-white">📞 Call Us</a></div>
            </div>
        </div>
    </div>
);
export default About;
