"use client";
import React from 'react';

const InfoPage = () => {
  return (
    <main className="min-h-screen animate-gradient pb-20 pt-28 px-4">
      {/* 1. Page Title & Introduction */}
      <section className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-5xl md:text-8xl font-black text-white drop-shadow-2xl mb-6">
          INFO <span className="text-green-400">CENTER</span>
        </h1>
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 inline-block">
          <p className="text-white text-lg md:text-xl font-medium">
            Essential facts, statistics, and historical milestones of our nation.
          </p>
        </div>
      </section>

      {/* 2. Advanced Info Grid (3D Cards) */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          { title: "Geography", icon: "🌍", desc: "A diverse landscape ranging from mountain peaks to coastal plains.", color: "border-orange-500" },
          { title: "Demographics", icon: "👥", desc: "A vibrant population of over 240 million people with rich diversity.", color: "border-white" },
          { title: "Economy", icon: "📈", desc: "A rapidly growing market with immense potential in tech and agriculture.", color: "border-green-500" },
        ].map((item, index) => (
          <div 
            key={index}
            className={`bg-white/5 backdrop-blur-xl p-8 rounded-[2.5rem] border-t-8 ${item.color} shadow-2xl transform transition-all hover:-translate-y-4 hover:bg-white/10`}
          >
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
            <p className="text-white/70 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* 3. Patriotic Image Catalog (Using n1-n5) */}
      <section className="max-w-7xl mx-auto mb-20">
        <h2 className="text-3xl font-bold text-white mb-10 text-center uppercase tracking-widest">Visual Archives</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {['n1', 'n2', 'n3', 'n4', 'n5'].map((img) => (
            <div key={img} className="relative w-full sm:w-64 h-80 rounded-3xl overflow-hidden group shadow-2xl border-4 border-white/10">
              <img 
                src={`/${img}.jpeg`} 
                alt={img} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-3"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <p className="text-white font-black text-xl uppercase italic">{img}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Responsive Data Table */}
      <section className="max-w-5xl mx-auto bg-white rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        <div className="bg-gray-900 p-6 text-center">
          <h2 className="text-2xl font-bold text-white">National Metrics</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-6 font-bold text-gray-700 border-b">Category</th>
                <th className="p-6 font-bold text-gray-700 border-b">Detail</th>
                <th className="p-6 font-bold text-gray-700 border-b">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-600">
              <tr className="hover:bg-orange-50 transition">
                <td className="p-6 border-b font-semibold">National Anthem</td>
                <td className="p-6 border-b">Qaumi Taranah</td>
                <td className="p-6 border-b text-green-600 font-bold">Official</td>
              </tr>
              <tr className="hover:bg-white transition">
                <td className="p-6 border-b font-semibold">National Sport</td>
                <td className="p-6 border-b">Field Hockey</td>
                <td className="p-6 border-b text-green-600 font-bold">Traditional</td>
              </tr>
              <tr className="hover:bg-green-50 transition">
                <td className="p-6 border-b font-semibold">Independence</td>
                <td className="p-6 border-b">August 14th</td>
                <td className="p-6 border-b text-orange-600 font-bold">Celebrated</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Bottom Call to Action */}
      <section className="mt-20 text-center">
        <button className="bg-white text-gray-900 px-10 py-4 rounded-full font-black text-xl shadow-[0_10px_0_0_#cbd5e1] hover:shadow-none hover:translate-y-2 transition-all active:scale-95">
          DOWNLOAD FULL REPORT PDF
        </button>
      </section>
    </main>
  );
};

export default InfoPage;