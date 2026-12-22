import React, { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Filter, SlidersHorizontal } from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import { products, categories, fabrics } from '../data/products.js';

const Collections = () => {
    const { category } = useParams();
    const [cat, setCat] = useState(category || 'all');
    const [fabric, setFabric] = useState('all');
    const [sort, setSort] = useState('default');
    const [price, setPrice] = useState('all');
    const [showF, setShowF] = useState(false);
    useEffect(() => { if (category) setCat(category); }, [category]);

    const filtered = useMemo(() => {
        let f = products;
        if (cat !== 'all') f = f.filter(p => p.category === cat);
        if (fabric !== 'all') f = f.filter(p => p.fabric === fabric);
        if (price !== 'all') { const [min, max] = { 'under-1000': [0, 1000], '1000-2000': [1000, 2000], '2000-3000': [2000, 3000], '3000-plus': [3000, 999999] }[price]; f = f.filter(p => p.price >= min && p.price <= max); }
        if (sort === 'price-low') f = [...f].sort((a, b) => a.price - b.price);
        if (sort === 'price-high') f = [...f].sort((a, b) => b.price - a.price);
        if (sort === 'rating') f = [...f].sort((a, b) => b.rating - a.rating);
        return f;
    }, [cat, fabric, sort, price]);

    return (
        <div className="bg-cream min-h-screen">
            <div className="bg-maroon-900 text-white py-12"><div className="container mx-auto px-4"><h1 className="font-playfair text-4xl md:text-5xl text-gold-400 mb-2">{categories.find(c => c.id === cat)?.name || 'All Collections'}</h1><p className="text-white/70">{filtered.length} dresses found</p></div></div>
            <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
                <aside className={`lg:w-64 ${showF ? 'block' : 'hidden lg:block'}`}>
                    <div className="bg-white p-6 rounded-2xl shadow-md">
                        <h3 className="font-bold text-maroon-900 mb-4 flex items-center gap-2"><Filter className="w-4 h-4" /> Filters</h3>
                        <div className="mb-6"><h4 className="font-semibold text-sm mb-3">Category</h4>{categories.map(c => (<label key={c.id} className="flex items-center gap-2 cursor-pointer mb-1"><input type="radio" checked={cat === c.id} onChange={() => setCat(c.id)} className="accent-maroon-900" /><span className="text-sm">{c.name} ({c.count})</span></label>))}</div>
                        <div className="mb-6"><h4 className="font-semibold text-sm mb-3">Fabric</h4><select value={fabric} onChange={e => setFabric(e.target.value)} className="w-full p-2 border rounded-lg text-sm"><option value="all">All Fabrics</option>{fabrics.map(f => <option key={f} value={f}>{f}</option>)}</select></div>
                        <div className="mb-6"><h4 className="font-semibold text-sm mb-3">Price</h4>{[{ id: 'all', l: 'All Prices' }, { id: 'under-1000', l: 'Under ₹1,000' }, { id: '1000-2000', l: '₹1,000-₹2,000' }, { id: '2000-3000', l: '₹2,000-₹3,000' }, { id: '3000-plus', l: '₹3,000+' }].map(r => (<label key={r.id} className="flex items-center gap-2 cursor-pointer mb-1"><input type="radio" checked={price === r.id} onChange={() => setPrice(r.id)} className="accent-maroon-900" /><span className="text-sm">{r.l}</span></label>))}</div>
                        <button onClick={() => { setCat('all'); setFabric('all'); setPrice('all'); setSort('default') }} className="w-full py-2 border border-maroon-900 text-maroon-900 rounded-lg text-sm font-bold hover:bg-maroon-900 hover:text-white transition">Clear All</button>
                    </div>
                </aside>
                <div className="flex-1">
                    <div className="flex justify-between items-center mb-6">
                        <button onClick={() => setShowF(!showF)} className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow"><SlidersHorizontal className="w-4 h-4" /> Filters</button>
                        <select value={sort} onChange={e => setSort(e.target.value)} className="p-2 border rounded-lg text-sm ml-auto"><option value="default">Sort: Default</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option><option value="rating">Highest Rated</option></select>
                    </div>
                    {filtered.length > 0 ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{filtered.map(p => <ProductCard key={p.id} product={p} />)}</div> : <div className="text-center py-20"><p className="text-6xl mb-4">👗</p><p className="text-xl text-gray-600">No dresses match your filters</p></div>}
                </div>
            </div>
        </div>
    );
};
export default Collections;