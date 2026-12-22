import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [show, setShow] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const { login, signup, loginWithGoogle, resetPassword } = useAuth();
    const nav = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const u = isLogin
            ? await login(form.email, form.password)
            : await signup(form.name, form.email, form.password);
        setLoading(false);
        if (u) nav(u.email === 'admin@sandhyas.com' ? '/owner' : '/');
    };

    const handleGoogle = async () => {
        setLoading(true);
        const u = await loginWithGoogle();
        setLoading(false);
        if (u) nav('/');
    };

    const handleReset = async () => {
        if (!form.email) return alert('Enter your email first');
        await resetPassword(form.email);
    };

    return (
        <div className="min-h-screen flex">
            <div className="hidden lg:block w-1/2 bg-gradient-to-br from-maroon-900 via-maroon-700 to-purple-900 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-gold-400/30 max-w-md">
                        <h2 className="text-gold-400 font-playfair text-3xl mb-4">Virtual Trial Room</h2>
                        <div className="flex gap-4 mb-6 items-center justify-center">
                            <div className="w-32 h-40 bg-white/20 rounded-lg flex items-center justify-center text-4xl">📷</div>
                            <span className="text-4xl text-gold-400">→</span>
                            <div className="w-32 h-40 bg-gold-400/20 rounded-lg border-2 border-gold-400 flex items-center justify-center text-4xl">✨</div>
                        </div>
                        <Link to="/virtual-trial" className="block bg-gold-500 text-maroon-900 px-6 py-3 rounded-full font-bold text-center hover:bg-gold-400">Generate My Look</Link>
                        <p className="text-white/80 text-sm mt-3 text-center">AI-powered fit & drape simulation</p>
                    </div>
                </div>
            </div>

            <div className="w-full lg:w-1/2 flex items-center justify-center bg-cream p-8">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <div className="text-6xl mb-2">🪷</div>
                        <h1 className="font-playfair text-4xl text-maroon-900">Sandhya's Ethnic Studio</h1>
                        <p className="text-gold-600 italic">Tradition Woven in Elegance</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <div className="relative">
                                <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                                <input placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full pl-10 pr-4 py-3 border rounded-lg focus:border-maroon-900 focus:outline-none" required />
                            </div>
                        )}
                        <div className="relative">
                            <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                            <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full pl-10 pr-4 py-3 border rounded-lg focus:border-maroon-900 focus:outline-none" required />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                            <input type={show ? 'text' : 'password'} placeholder="Password (min 6 chars)" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="w-full pl-10 pr-12 py-3 border rounded-lg focus:border-maroon-900 focus:outline-none" required minLength="6" />
                            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-3.5 text-gray-400">{show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button>
                        </div>

                        {isLogin && <div className="text-right"><button type="button" onClick={handleReset} className="text-sm text-maroon-900 hover:text-gold-600">Forgot Password?</button></div>}

                        <button type="submit" disabled={loading} className="w-full bg-maroon-900 text-white py-3 rounded-lg font-bold hover:bg-maroon-800 disabled:opacity-50 flex items-center justify-center gap-2">
                            {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                            {isLogin ? 'Login' : 'Create Account'}
                        </button>
                    </form>

                    <div className="text-center my-4 text-gray-500 text-sm">or continue with</div>
                    <button onClick={handleGoogle} disabled={loading} className="w-full border p-3 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2 disabled:opacity-50">
                        <span className="text-xl">🔵</span> Continue with Google
                    </button>

                    <p className="text-center mt-6 text-sm">
                        {isLogin ? "New to Sandhya's?" : "Already have an account?"}
                        <button onClick={() => setIsLogin(!isLogin)} className="text-maroon-900 font-bold ml-2">{isLogin ? 'Create an Account' : 'Login'}</button>
                    </p>

                    <p className="text-center mt-4 text-xs text-gray-500">
                        💡 Owner access: sign up with <b>admin@sandhyas.com</b>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;