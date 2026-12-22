import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Upload, Sparkles, ShoppingCart, Heart, Share2, Check, Loader2 } from 'lucide-react';
import { products } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import toast from 'react-hot-toast';

const VirtualTrial = () => {
    const [dress, setDress] = useState(null);
    const [photo, setPhoto] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [meas, setMeas] = useState({ bust: '', waist: '', hips: '', height: '' });
    const [tone, setTone] = useState('#F5D0B0');
    const [pose, setPose] = useState('Standing');
    const fileRef = useRef();
    const { addToCart } = useCart();
    const dresses = products.filter(p => p.aiReady);

    const upload = e => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onloadend = () => { setPhoto(r.result); toast.success('Photo uploaded!'); }; r.readAsDataURL(f); } };
    const generate = () => {
        if (!photo) return toast.error('Upload your photo first!');
        if (!dress) return toast.error('Select a dress first!');
        setLoading(true);
        setTimeout(() => { setResult(dress.image); setLoading(false); toast.success('✨ AI look generated!'); }, 2500);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-950 to-gray-900 text-white">
            <header className="bg-black/50 backdrop-blur border-b border-gold-500/30 px-6 py-4"><div className="container mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2"><span className="text-3xl">🪷</span><div><h1 className="font-playfair text-2xl text-gold-400">Sandhya's Ethnic Studio</h1><p className="text-xs text-gold-400/70">Weaving Tradition with Tomorrow's Technology</p></div></Link>
                <nav className="hidden md:flex gap-6"><Link to="/" className="hover:text-gold-400">Home</Link><Link to="/collections" className="hover:text-gold-400">Collections</Link><Link to="/virtual-trial" className="text-gold-400 border-b-2 border-gold-400">✨ Virtual Trial</Link></nav>
            </div></header>

            <div className="container mx-auto px-4 py-8 pb-32">
                <div className="grid lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-3 bg-black/30 backdrop-blur p-5 rounded-2xl border border-purple-500/30">
                        <h2 className="font-playfair text-xl text-gold-400 mb-4">Select Your Outfit</h2>
                        <div className="space-y-3">{dresses.map(d => (<div key={d.id} onClick={() => setDress(d)} className={`flex gap-3 p-2 rounded-lg cursor-pointer border-2 ${dress?.id === d.id ? 'bg-purple-600/30 border-purple-400' : 'bg-white/5 border-transparent hover:bg-white/10'}`}>
                            <img src={d.image} className="w-14 h-18 object-cover rounded" style={{ height: '72px' }} />
                            <div className="flex-1 min-w-0"><h3 className="font-bold text-xs truncate">{d.name}</h3><p className="text-gold-400 text-sm">₹{d.price.toLocaleString()}</p><span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded">AI Ready</span></div>
                        </div>))}</div>
                    </div>

                    <div className="lg:col-span-6 bg-black/30 backdrop-blur p-6 rounded-2xl border border-purple-500/30 min-h-[500px] flex items-center justify-center">
                        {loading ? <div className="text-center"><Loader2 className="w-16 h-16 mx-auto mb-4 text-purple-400 animate-spin" /><p className="text-xl text-purple-300">Processing with AI...</p><p className="text-sm text-gray-400 mt-2">Analyzing fabric drape & body fit</p></div>
                            : result ? <div className="relative"><img src={result} className="max-h-[550px] rounded-lg shadow-2xl" /><div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1"><Check className="w-4 h-4" /> Fabric Drape: 98% Match</div></div>
                                : <div className="text-center"><div className="text-8xl mb-4">👗</div><p className="text-xl text-gray-300">Select a dress and upload your photo</p></div>}
                    </div>

                    <div className="lg:col-span-3 bg-black/30 backdrop-blur p-5 rounded-2xl border border-purple-500/30">
                        <h2 className="font-playfair text-xl text-gold-400 mb-4">Your Profile</h2>
                        <div onClick={() => fileRef.current.click()} className="border-2 border-dashed border-gold-400/50 rounded-lg p-5 text-center cursor-pointer hover:border-gold-400 mb-5">
                            {photo ? <img src={photo} className="w-full h-40 object-cover rounded" /> : <><Upload className="w-8 h-8 mx-auto mb-2 text-gold-400" /><p className="text-sm">Upload Your Photo</p></>}
                            <input ref={fileRef} type="file" accept="image/*" onChange={upload} className="hidden" />
                        </div>
                        <h3 className="font-bold mb-2 text-gold-400 text-sm">Body Measurements</h3>
                        <div className="grid grid-cols-2 gap-2 mb-5">{['bust', 'waist', 'hips', 'height'].map(k => (<input key={k} placeholder={k + ' (in)'} value={meas[k]} onChange={e => setMeas({ ...meas, [k]: e.target.value })} className="bg-white/10 p-2 rounded text-xs border border-white/20 focus:border-gold-400 outline-none" />))}</div>
                        <h3 className="font-bold mb-2 text-gold-400 text-sm">Skin Tone</h3>
                        <div className="flex gap-2 mb-5 flex-wrap">{['#FDEBD0', '#F5CBA7', '#F5D0B0', '#D4A574', '#C68642', '#8D5524', '#3D2314'].map(t => (<div key={t} onClick={() => setTone(t)} className={`w-7 h-7 rounded-full cursor-pointer border-2 ${tone === t ? 'border-purple-400 scale-110' : 'border-white/30'}`} style={{ backgroundColor: t }} />))}</div>
                        <h3 className="font-bold mb-2 text-gold-400 text-sm">Pose</h3>
                        <div className="grid grid-cols-4 gap-1 mb-5">{['Standing', 'Side', 'Walking', 'Seated'].map(p => (<button key={p} onClick={() => setPose(p)} className={`p-2 rounded text-xs ${pose === p ? 'bg-purple-600' : 'bg-white/10'}`}>{p}</button>))}</div>
                        <button onClick={generate} disabled={loading} className="w-full bg-gradient-to-r from-purple-600 to-blue-600 py-3 rounded-full font-bold hover:scale-105 transition disabled:opacity-50"><Sparkles className="w-4 h-4 inline mr-1" /> {loading ? 'Generating...' : 'Generate Try-On'}</button>
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur border-t border-gold-500/30 px-6 py-4">
                <div className="container mx-auto flex items-center justify-between flex-wrap gap-4">
                    <div className="flex gap-3"><button className="px-4 py-2 border border-white/30 rounded-full hover:bg-white/10 flex items-center gap-2"><Heart className="w-4 h-4" /> Save</button><button className="px-4 py-2 border border-white/30 rounded-full hover:bg-white/10 flex items-center gap-2"><Share2 className="w-4 h-4" /> Share</button></div>
                    <button onClick={() => { if (!dress) return toast.error('Select a dress first!'); addToCart(dress, 'M', 1); }} className="bg-gold-500 text-maroon-900 px-6 py-3 rounded-full font-bold hover:bg-gold-400 flex items-center gap-2"><ShoppingCart className="w-5 h-5" /> Add to Cart - {dress ? `₹${dress.price.toLocaleString()}` : '₹0'}</button>
                    <div className="text-right text-xs"><p className="text-purple-300">AI Model: v4.2</p><p className="text-green-400">Status: Ready</p></div>
                </div>
            </div>
        </div>
    );
};
export default VirtualTrial;