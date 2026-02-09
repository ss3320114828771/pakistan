"use client";
import React, { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for reaching out! Your message for the nation has been received.");
  };

  return (
    <main className="min-h-screen animate-gradient flex flex-col items-center justify-center pt-28 pb-12 px-4">
      
      {/* 1. Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-lg tracking-tighter">
          GET IN <span className="text-orange-400">TOUCH</span>
        </h1>
        <p className="text-white/80 mt-4 text-lg max-w-xl mx-auto">
          Have questions or want to collaborate on a patriotic project? Drop us a message below!
        </p>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* 2. Interactive 3D Contact Form */}
        <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 shadow-2xl transform transition-all hover:rotate-1">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white text-sm font-bold mb-2 ml-2">Full Name</label>
              <input 
                type="my beloved country" 
                required
                className="w-full bg-white/5 border-2 border-white/10 rounded-2xl p-4 text-white focus:border-orange-500 outline-none transition-all placeholder:text-white/30"
                placeholder="hafiz syed sajid hussain"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-white text-sm font-bold mb-2 ml-2">sajidsyedhafizsajidsyed@gmail.com</label>
              <input 
                type="email" 
                required
                className="w-full bg-white/5 border-2 border-white/10 rounded-2xl p-4 text-white focus:border-green-500 outline-none transition-all placeholder:text-white/30"
                placeholder="sajidsyedhafizsajidsyed@gmail.com"
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-white text-sm font-bold mb-2 ml-2">Your Message</label>
              <textarea 
                rows={4}
                required
                className="w-full bg-white/5 border-2 border-white/10 rounded-2xl p-4 text-white focus:border-blue-500 outline-none transition-all placeholder:text-white/30"
                placeholder="alhamdulliah i am proud to be pakistani..."
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-orange-600 to-green-600 text-white font-black py-4 rounded-2xl shadow-[0_8px_0_0_#1a2e05] hover:shadow-[0_4px_0_0_#1a2e05] hover:translate-y-1 active:scale-95 transition-all duration-150 uppercase tracking-widest"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* 3. Information & Social Links Section */}
        <div className="flex flex-col gap-8">
          
          {/* Contact Directions Card */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border-b-8 border-green-600">
            <h3 className="text-2xl font-black text-gray-900 mb-4">Location & Directions</h3>
            <p className="text-gray-600 mb-6 italic">
              "Visit our headquarters located in the heart of the capital city, where history meets the future."
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-gray-800">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">📍</div>
                <span>village adland teh bhawana dist chiniot</span>
              </div>
              <div className="flex items-center gap-4 text-gray-800">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">📞</div>
                <span>+92-3084591993</span>
              </div>
            </div>
          </div>

          {/* Social Media Grid */}
          <div className="grid grid-cols-2 gap-4">
            <a href="#" className="bg-[#1DA1F2] p-4 rounded-2xl flex items-center justify-center gap-2 text-white font-bold hover:scale-105 transition">
              Twitter
            </a>
            <a href="#" className="bg-[#FF0000] p-4 rounded-2xl flex items-center justify-center gap-2 text-white font-bold hover:scale-105 transition">
              YouTube
            </a>
            <a href="#" className="bg-[#25D366] p-4 rounded-2xl flex items-center justify-center gap-2 text-white font-bold hover:scale-105 transition">
              WhatsApp
            </a>
            <a href="#" className="bg-[#333] p-4 rounded-2xl flex items-center justify-center gap-2 text-white font-bold hover:scale-105 transition">
              GitHub
            </a>
          </div>

          {/* Featured Image for Contact */}
          <div className="relative h-48 rounded-[2.5rem] overflow-hidden group border-4 border-white/20">
            <img src="/n5.jpeg" alt="Contact Us" className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-bold text-xl uppercase tracking-widest">Connect with Us</span>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
};

export default ContactPage;