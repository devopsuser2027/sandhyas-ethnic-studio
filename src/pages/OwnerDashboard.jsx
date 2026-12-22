import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, Sparkles, BarChart3, Upload, Settings, Bell, TrendingUp, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { products } from '../data/products.js';
import toast from 'react-hot-toast';

const OwnerDashboard = () => {
    const { user, logout } = useAuth();
    const [tab, setTab] = useState('dashboard');

    // ---- Upload form state ----
    const [allProducts, setAllProducts] = useState(products);
    const [form, setForm] = useState({ name: '', price: '', stock: '', category: 'party-wear', fabric: '', color: '', image: '' });
    const [dragging, setDragging] = useState(false);
    const fileRef = useRef();

    const handleFile = (file) => {
        if (!file) return;
        if (!file.type.startsWith('image/')) { toast.error('Please choose an image file'); return; }
        const reader = new FileReader();
        reader.onloadend = () => setForm(f => ({ ...f, image: reader.result }));
        reader.readAsDataURL(file);
    };

    const onDrop = (e) => {
        e.preventDefault(); setDragging(false);
        handleFile(e.dataTransfer.files[0]);
    };

    const addProduct = () => {
        if (!form.name || !form.price || !form.stock || !form.image) {
            toast.error('Fill name, price, stock and add a photo'); return;
        }
        const newProduct = {
            id: Date.now(),
            name: form.name,
            price: Number(form.price),
            category: form.category,
            fabric: form.fabric || 'Premium Fabric',
            color: form.color || 'Assorted',
            work: 'Handcrafted',
            includes: 'With matching dupatta',
            sizes: ['S', 'M', 'L', 'XL'],
            image: form.image,
            description: `${form.name} — fresh stock added by owner.`,
            tag: 'New',
            stock: Number(form.stock),
            aiReady: true,
            rating: 5,
            reviews: 0,
        };
        const updated = [...allProducts, newProduct];
        setAllProducts(updated);
        localStorage.setItem('sandhya_uploaded_products', JSON.stringify(updated.filter(p => !products.find(o => o.id === p.id))));
        toast.success(`✅ ${form.name} added to your shop!`);
        setForm({ name: '', price: '', stock: '', category: 'party-wear', fabric: '', color: '', image: '' });
    };

    const menu = [
        { id: 'dashboard', l: 'Dashboard', i: LayoutDashboard }, { id: 'inventory', l: 'Inventory', i: Package }, { id: 'orders', l: 'Orders', i: ShoppingCart },
        { id: 'customers', l: 'Customers', i: Users }, { id: 'ai', l: 'AI Assistant', i: Sparkles }, { id: 'analytics', l: 'Analytics', i: BarChart3 },
        { id: 'upload', l: 'Upload Products', i: Upload }, { id: 'settings', l: 'Settings', i: Settings },
    ];
    const stats = [
        { l: 'Total Revenue', v: '₹12,45,000', c: '+12.5%', col: 'from-maroon-900 to-maroon-700' },
        { l: 'Orders Today', v: '47', c: '+8', col: 'from-purple-900 to-purple-700' },
        { l: 'Active Users', v: '1,234', c: '+156', col: 'from-blue-900 to-blue-700' },
        { l: 'Low Stock Alerts', v: allProducts.filter(p => p.stock <= 5).length, c: 'Action needed', col: 'from-red-900 to-red-700' },
    ];

    if (!user) return <div className="min-h-screen bg-gray-900 flex items-center justify-center"><div className="text-center text-white"><p className="text-6xl mb-4">🔒</p><p className="text-xl mb-4">Login to access owner dashboard</p><Link to="/login" className="bg-gold-500 text-maroon-900 px-8 py-3 rounded-full font-bold">Login</Link></div></div>;

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <div className="flex">
                <aside className="w-64 bg-black/50 min-h-screen p-4 border-r border-gold-500/20 hidden md:block">
                    <div className="flex items-center gap-2 mb-8 pb-4 border-b border-gold-500/20"><span className="text-2xl">🪷</span><div><h1 className="font-playfair text-lg text-gold-400">Sandhya's</h1><p className="text-xs text-gray-400">Owner Console</p></div></div>
                    <nav className="space-y-2">{menu.map(m => (<button key={m.id} onClick={() => setTab(m.id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left ${tab === m.id ? 'bg-gold-500/20 text-gold-400' : 'hover:bg-white/5 text-gray-300'}`}><m.i className="w-5 h-5" /> {m.l}</button>))}</nav>
                    <button onClick={logout} className="w-full mt-8 px-4 py-3 border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500/10">Logout</button>
                </aside>

                <main className="flex-1 p-8">
                    <div className="flex justify-between items-center mb-8"><h2 className="font-playfair text-3xl text-gold-400">Welcome back, {user.name}!</h2>
                        <div className="flex items-center gap-4"><button className="relative p-2 hover:bg-white/10 rounded-full"><Bell className="w-5 h-5" /><span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span></button><div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center text-maroon-900 font-bold">{user.name?.[0]?.toUpperCase()}</div></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">{stats.map((s, i) => (<div key={i} className={`bg-gradient-to-br ${s.col} p-6 rounded-2xl`}><p className="text-gray-300 text-sm mb-2">{s.l}</p><p className="text-3xl font-bold mb-1">{s.v}</p><p className="text-sm text-green-400 flex items-center gap-1"><TrendingUp className="w-4 h-4" /> {s.c}</p></div>))}</div>

                    <div className="grid lg:grid-cols-2 gap-6 mb-8">
                        <div className="bg-black/40 p-6 rounded-2xl border border-gold-500/20"><h3 className="text-gold-400 font-bold text-xl mb-4 flex items-center gap-2"><Sparkles className="w-5 h-5" /> AI Insights</h3>
                            <div className="bg-gradient-to-r from-gold-500/10 to-transparent p-4 rounded-lg border-l-4 border-gold-400"><p>Based on trends, I recommend stocking more Natural Crepe dresses in Hot Pink for wedding season. Sales predicted to increase 35%.</p></div>
                            <div className="flex gap-3 mt-4"><button className="bg-gold-500 text-maroon-900 px-4 py-2 rounded-lg font-bold hover:bg-gold-400">Apply Recommendation</button><button className="border border-gold-500/50 px-4 py-2 rounded-lg hover:bg-gold-500/10">View Details</button></div>
                        </div>
                        <div className="bg-black/40 p-6 rounded-2xl border border-gold-500/20"><h3 className="font-bold text-xl mb-4">Monthly Revenue</h3>
                            <div className="h-48 flex items-end justify-around gap-2">{[40, 55, 45, 60, 75, 90].map((h, i) => (<div key={i} className="flex-1 flex flex-col items-center"><div className="w-full bg-gradient-to-t from-gold-500 to-gold-400 rounded-t" style={{ height: `${h}%` }} /><span className="text-xs text-gray-400 mt-2">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i]}</span></div>))}</div>
                        </div>
                    </div>

                    <div className="bg-black/40 p-6 rounded-2xl border border-gold-500/20 mb-8 overflow-x-auto"><h3 className="font-bold text-xl mb-4">Inventory Status ({allProducts.length} products)</h3>
                        <table className="w-full"><thead><tr className="border-b border-gold-500/20 text-left text-sm text-gray-400"><th className="pb-3">Product</th><th>Fabric</th><th>Stock</th><th>Price</th><th>Status</th></tr></thead>
                            <tbody>{allProducts.map(p => (<tr key={p.id} className="border-b border-white/5"><td className="py-3 flex items-center gap-3"><img src={p.image} className="w-12 h-12 rounded object-cover" /><span className="font-medium text-sm">{p.name}</span></td><td className="text-sm text-gray-400">{p.fabric}</td><td>{p.stock} units</td><td>₹{p.price.toLocaleString()}</td><td><span className={`px-3 py-1 rounded-full text-xs font-bold ${p.stock > 10 ? 'bg-green-500/20 text-green-400' : p.stock > 0 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>{p.stock > 10 ? 'In Stock' : p.stock > 0 ? 'Low Stock' : 'Out of Stock'}</span></td></tr>))}</tbody>
                        </table>
                    </div>

                    {/* ===== WORKING UPLOAD ===== */}
                    <div className="bg-black/40 p-6 rounded-2xl border border-gold-500/20">
                        <h3 className="font-bold text-xl mb-4">Quick Upload New Product</h3>

                        {/* Drop zone */}
                        <div
                            onClick={() => fileRef.current.click()}
                            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                            onDragLeave={() => setDragging(false)}
                            onDrop={onDrop}
                            className={`border-2 border-dashed rounded-lg p-8 text-center mb-4 cursor-pointer transition ${dragging ? 'border-gold-400 bg-gold-500/10 scale-[1.01]' : 'border-gold-500/30 hover:border-gold-500'}`}
                        >
                            {form.image ? (
                                <div className="relative inline-block">
                                    <img src={form.image} className="w-40 h-52 object-cover rounded-lg mx-auto" />
                                    <button onClick={(e) => { e.stopPropagation(); setForm(f => ({ ...f, image: '' })); }} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1"><X className="w-4 h-4" /></button>
                                    <p className="text-xs text-green-400 mt-2">✓ Photo ready</p>
                                </div>
                            ) : (
                                <><Upload className="w-12 h-12 mx-auto mb-2 text-gold-400" /><p className="mb-2">{dragging ? 'Drop it here!' : 'Drag & drop product image here'}</p><p className="text-sm text-gray-400">or click to browse files</p></>
                            )}
                            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
                        </div>

                        {/* Fields */}
                        <div className="grid md:grid-cols-2 gap-3 mb-3">
                            <input placeholder="Product Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="bg-black/50 border border-gold-500/30 rounded-lg p-3 focus:outline-none focus:border-gold-400" />
                            <input placeholder="Fabric (e.g. Pure Chinnon)" value={form.fabric} onChange={e => setForm({ ...form, fabric: e.target.value })} className="bg-black/50 border border-gold-500/30 rounded-lg p-3 focus:outline-none focus:border-gold-400" />
                            <input placeholder="Price (₹) *" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="bg-black/50 border border-gold-500/30 rounded-lg p-3 focus:outline-none focus:border-gold-400" />
                            <input placeholder="Stock Qty *" type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} className="bg-black/50 border border-gold-500/30 rounded-lg p-3 focus:outline-none focus:border-gold-400" />
                            <input placeholder="Color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} className="bg-black/50 border border-gold-500/30 rounded-lg p-3 focus:outline-none focus:border-gold-400" />
                            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="bg-black/50 border border-gold-500/30 rounded-lg p-3 focus:outline-none focus:border-gold-400"><option value="party-wear">Party Wear</option><option value="festive">Festive</option><option value="casual">Casual</option></select>
                        </div>

                        <button onClick={addProduct} className="w-full bg-gold-500 text-maroon-900 py-3 rounded-lg font-bold hover:bg-gold-400">Upload New Stock</button>
                        <p className="text-xs text-gray-400 mt-3 text-center">💡 Demo mode: saved to your browser. After deploying, we'll route this to Firebase Storage so every customer sees new stock live.</p>
                    </div>
                </main>
            </div>
        </div>
    );
};
export default OwnerDashboard;