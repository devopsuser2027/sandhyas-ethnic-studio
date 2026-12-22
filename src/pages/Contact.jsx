import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const submit = e => { e.preventDefault(); toast.success('Message sent! We will contact you soon.'); setForm({ name: '', email: '', phone: '', message: '' }); };
    return (
        <div className="bg-cream min-h-screen">
            <div className="bg-maroon-900 text-white py-16"><div className="container mx-auto px-4 text-center"><p className="text-gold-400 text-sm tracking-widest mb-2">GET IN TOUCH</p><h1 className="font-playfair text-5xl text-gold-400 mb-4">Contact Us</h1><p className="text-xl text-white/80">We'd love to hear from you</p></div></div>
            <div className="container mx-auto px-4 py-16 grid lg:grid-cols-2 gap-12">
                <div><h2 className="font-playfair text-3xl text-maroon-900 mb-6">Reach Out to Us</h2><p className="text-gray-700 mb-8">Questions about dresses, sizing, or bulk orders? We're here to help!</p>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4"><div className="p-3 bg-maroon-900 text-white rounded-full"><Phone className="w-5 h-5" /></div><div><h3 className="font-bold text-maroon-900">Phone / WhatsApp</h3><a href="tel:8142711858" className="text-gray-700">8142711858</a><p className="text-sm text-gray-500">Mon-Sat, 10AM - 8PM</p></div></div>
                        <div className="flex items-start gap-4"><div className="p-3 bg-maroon-900 text-white rounded-full"><Mail className="w-5 h-5" /></div><div><h3 className="font-bold text-maroon-900">Email</h3><span className="text-gray-700">info@sandhyasethnicstudio.com</span><p className="text-sm text-gray-500">We reply within 24 hours</p></div></div>
                        <div className="flex items-start gap-4"><div className="p-3 bg-maroon-900 text-white rounded-full"><MapPin className="w-5 h-5" /></div><div><h3 className="font-bold text-maroon-900">Location</h3><p className="text-gray-700">India - Pan India Delivery</p><p className="text-sm text-gray-500">Worldwide shipping for NRIs</p></div></div>
                        <div className="flex items-start gap-4"><div className="p-3 bg-maroon-900 text-white rounded-full"><Clock className="w-5 h-5" /></div><div><h3 className="font-bold text-maroon-900">Business Hours</h3><p className="text-gray-700">Mon-Sat: 10AM - 8PM</p><p className="text-sm text-gray-500">Sunday: By appointment</p></div></div>
                    </div>
                    <div className="mt-8 p-6 bg-purple-50 rounded-2xl border border-purple-200"><h3 className="font-bold text-purple-900 mb-2 flex items-center gap-2"><MessageCircle className="w-5 h-5" /> Quick WhatsApp Order</h3><p className="text-sm text-gray-700 mb-3">Message us on WhatsApp with the dress name and size for quick ordering!</p><a href="https://wa.me/918142711858" className="inline-block bg-green-500 text-white px-6 py-2 rounded-full font-bold hover:bg-green-600">💬 Chat on WhatsApp</a></div>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-md"><h3 className="font-playfair text-2xl text-maroon-900 mb-6">Send us a Message</h3>
                    <form onSubmit={submit} className="space-y-4">
                        <input placeholder="Your Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full p-3 border rounded-lg focus:border-maroon-900 focus:outline-none" required />
                        <input type="email" placeholder="Email *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full p-3 border rounded-lg focus:border-maroon-900 focus:outline-none" required />
                        <input type="tel" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full p-3 border rounded-lg focus:border-maroon-900 focus:outline-none" />
                        <textarea placeholder="Your Message *" rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full p-3 border rounded-lg focus:border-maroon-900 focus:outline-none" required />
                        <button type="submit" className="w-full bg-maroon-900 text-white py-3 rounded-full font-bold hover:bg-maroon-800 flex items-center justify-center gap-2"><Send className="w-5 h-5" /> Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};
export default Contact;