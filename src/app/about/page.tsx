"use client";
import React from 'react';

const AboutPage = () => {
  return (
    <main className="min-h-screen animate-gradient bg-slate-50 overflow-x-hidden">
      {/* 1. Page Header Section */}
      <section className="pt-32 pb-16 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight mb-4">
          OUR <span className="text-orange-600">STORY</span>
        </h1>
        <div className="w-24 h-2 bg-green-600 mx-auto rounded-full mb-8"></div>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-700 leading-relaxed">
          More than just a website, this platform is a digital monument to the values that define us: 
          Honor, Sacrifice, and an unwavering commitment to our Motherland.
        </p>
      </section>

      {/* 2. Advanced 2-Column Responsive Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* 3D Image Composition */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-green-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative grid grid-cols-2 gap-4">
              <img src="/n1.jpeg" alt="Heritage" className="rounded-2xl shadow-xl transform group-hover:-translate-y-2 transition duration-500" />
              <img src="/n2.jpeg" alt="Service" className="rounded-2xl shadow-xl mt-8 transform group-hover:translate-y-2 transition duration-500" />
            </div>
          </div>

          {/* Narrative Content */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">The Roots of Our Patriotism</h2>
            <p className="text-gray-600 text-lg">
              Our journey began with a simple idea: to celebrate the unsung heroes and the vibrant culture that makes our nation unique. We believe that patriotism isn't just about flags; it's about the daily acts of kindness and responsibility that build a better future.
            </p>
            
            {/* 3D Feature Boxes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="p-6 bg-white rounded-2xl shadow-[8px_8px_0px_0px_rgba(234,88,12,1)] border-2 border-orange-600 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-default">
                <h4 className="font-bold text-orange-600">Our Vision</h4>
                <p className="text-sm text-gray-500">To inspire the youth to lead with national pride.</p>
              </div>
              <div className="p-6 bg-white rounded-2xl shadow-[8px_8px_0px_0px_rgba(22,163,74,1)] border-2 border-green-600 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-default">
                <h4 className="font-bold text-green-600">Our Mission</h4>
                <p className="text-sm text-gray-500">Documenting history through a modern lens.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The "Patriotic Pillars" Section */}
      <section className="bg-gray-900 py-20 mt-20 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">The Core Ideology</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Pillar 1 */}
            <div className="flex flex-col items-center text-center p-8 bg-white/5 rounded-3xl hover:bg-white/10 transition border border-white/10">
              <div className="w-16 h-16 bg-orange-500 rounded-full mb-6 flex items-center justify-center text-3xl">🤝</div>
              <h3 className="text-2xl font-bold mb-4">Unity</h3>
              <p className="opacity-70">Standing together as one voice, regardless of background or belief, to achieve a common goal.</p>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col items-center text-center p-8 bg-white/5 rounded-3xl hover:bg-white/10 transition border border-white/10">
              <div className="w-16 h-16 bg-white rounded-full mb-6 flex items-center justify-center text-3xl text-gray-900">🕊️</div>
              <h3 className="text-2xl font-bold mb-4">Faith</h3>
              <p className="opacity-70">The unwavering belief in our potential and the bright future that lies ahead for our people.</p>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col items-center text-center p-8 bg-white/5 rounded-3xl hover:bg-white/10 transition border border-white/10">
              <div className="w-16 h-16 bg-green-500 rounded-full mb-6 flex items-center justify-center text-3xl">⚔️</div>
              <h3 className="text-2xl font-bold mb-4">Discipline</h3>
              <p className="opacity-70">The strength to follow the right path even when it is difficult, for the benefit of the collective.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Final Visual Gallery */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-1/3">
            <h2 className="text-4xl font-bold mb-4">Every Frame Tells a Story</h2>
            <p className="text-gray-600">Captured moments of national pride and historical significance.</p>
          </div>
          <div className="w-full md:w-2/3 grid grid-cols-3 gap-2">
            <img src="/n3.jpeg" alt="n3" className="w-full h-48 object-cover rounded-xl" />
            <img src="/n4.jpeg" alt="n4" className="w-full h-48 object-cover rounded-xl mt-4" />
            <img src="/n5.jpeg" alt="n5" className="w-full h-48 object-cover rounded-xl" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;