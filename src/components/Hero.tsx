"use client";
import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden">
      
      {/* 1. Advanced Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 animate-gradient bg-gradient-to-br from-orange-600 via-white to-green-600 opacity-30" />
      
      {/* 2. 3D Floating Header */}
      <div className="text-center px-4 mb-16 transform hover:scale-105 transition-transform duration-500 cursor-default">
        <h1 className="text-5xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-gray-800 to-green-600 drop-shadow-2xl">
          PATRIOTISM
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-gray-700 font-medium max-w-3xl mx-auto italic">
          "The love of one's country is a splendid thing. But why should love stop at the border?"
        </p>
      </div>

      {/* 3. Explanatory Note on Patriotism (Advanced Glassmorphism Card) */}
      <div className="max-w-4xl mx-auto p-8 mb-16 bg-white/20 backdrop-blur-lg rounded-[2rem] border border-white/30 shadow-2xl mx-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-4 border-b-2 border-orange-500 w-fit">What is Patriotism?</h2>
        <p className="text-gray-800 leading-relaxed text-lg">
          Patriotism is the feeling of love, devotion, and sense of attachment to one's country. This attachment can be a combination of many different feelings, language relating to one's own homeland, including ethnic, cultural, political, or historical aspects. 
          <br /><br />
          In our modern era, it means standing for the truth, contributing to social welfare, and maintaining the 3 pillars: **Unity, Faith, and Discipline.**
        </p>
      </div>

      {/* 4. Multi-colored 3D Motion Buttons (Social Links) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl px-6 mb-20">
        <a href="https://youtube.com" target="_blank" className="group">
          <div className="bg-red-600 text-white p-6 rounded-2xl text-center font-bold shadow-[0_10px_0_0_#991b1b] hover:shadow-[0_5px_0_0_#991b1b] hover:translate-y-1 transition-all duration-150 transform active:scale-95">
            YouTube
          </div>
        </a>
        <a href="https://wa.me/" target="_blank" className="group">
          <div className="bg-green-600 text-white p-6 rounded-2xl text-center font-bold shadow-[0_10px_0_0_#166534] hover:shadow-[0_5px_0_0_#166534] hover:translate-y-1 transition-all duration-150 transform active:scale-95">
            WhatsApp
          </div>
        </a>
        <a href="https://facebook.com" target="_blank" className="group">
          <div className="bg-blue-700 text-white p-6 rounded-2xl text-center font-bold shadow-[0_10px_0_0_#1e40af] hover:shadow-[0_5px_0_0_#1e40af] hover:translate-y-1 transition-all duration-150 transform active:scale-95">
            Facebook
          </div>
        </a>
        <a href="https://github.com" target="_blank" className="group">
          <div className="bg-gray-900 text-white p-6 rounded-2xl text-center font-bold shadow-[0_10px_0_0_#000000] hover:shadow-[0_5px_0_0_#000000] hover:translate-y-1 transition-all duration-150 transform active:scale-95">
            GitHub
          </div>
        </a>
      </div>

      {/* 5. Stunning Image Gallery (Mobile Responsive Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-6xl px-4 mb-20">
        <div className="relative h-64 overflow-hidden rounded-3xl group">
          <img src="/n1.jpeg" alt="Patriotism 1" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <span className="text-white font-semibold">Unity</span>
          </div>
        </div>
        <div className="relative h-64 overflow-hidden rounded-3xl group">
          <img src="/n2.jpeg" alt="Patriotism 2" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <span className="text-white font-semibold">Faith</span>
          </div>
        </div>
        <div className="relative h-64 overflow-hidden rounded-3xl group">
          <img src="/n3.jpeg" alt="Patriotism 3" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
            <span className="text-white font-semibold">Discipline</span>
          </div>
        </div>
      </div>

      {/* 6. Advanced YouTube Video Integration */}
      <div className="w-full max-w-5xl px-4 mb-10">
        <div className="bg-black/80 p-4 rounded-[2.5rem] shadow-2xl border-4 border-orange-500/30">
          <h3 className="text-center text-white text-2xl font-bold mb-4">Tari Matti Main Mil Jawan</h3>
          <div className="relative aspect-video rounded-[1.5rem] overflow-hidden">
            <iframe 
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/wF_B_aagLfI" 
              title="Teri Mitti"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>

      {/* 7. Extra Patriotic Images Grid */}
      <div className="flex flex-wrap justify-center gap-4 px-4 opacity-80">
          <img src="/n4.jpeg" alt="n4" className="w-32 h-32 rounded-full border-4 border-white shadow-lg" />
          <img src="/n5.jpeg" alt="n5" className="w-32 h-32 rounded-full border-4 border-white shadow-lg" />
      </div>
    </section>
  );
};

export default Hero;