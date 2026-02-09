import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen animate-gradient text-white overflow-x-hidden">
      {/* 3D Hero Section */}
      <section className="flex flex-col items-center justify-center pt-20 px-6 text-center">
        <h1 className="text-6xl md:text-8xl font-black mb-6 drop-shadow-2xl hover:scale-105 transition-transform cursor-default">
          LOVE FOR NATION
        </h1>
        <p className="max-w-2xl text-lg md:text-xl opacity-90 mb-10">
          Patriotism is not a short and frenzied outburst of emotion, but the tranquil and steady dedication of a lifetime.
        </p>

        {/* Multi-colored 3D Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl px-4">
          <button className="bg-orange-600 hover:bg-orange-500 p-6 rounded-xl shadow-[5px_5px_0px_0px_rgba(0,0,0,0.3)] active:translate-y-1 transition-all font-bold">YOUTUBE</button>
          <button className="bg-green-600 hover:bg-green-500 p-6 rounded-xl shadow-[5px_5px_0px_0px_rgba(0,0,0,0.3)] active:translate-y-1 transition-all font-bold">WHATSAPP</button>
          <button className="bg-blue-600 hover:bg-blue-500 p-6 rounded-xl shadow-[5px_5px_0px_0px_rgba(0,0,0,0.3)] active:translate-y-1 transition-all font-bold">FACEBOOK</button>
          <button className="bg-gray-800 hover:bg-gray-700 p-6 rounded-xl shadow-[5px_5px_0px_0px_rgba(0,0,0,0.3)] active:translate-y-1 transition-all font-bold">GITHUB</button>
        </div>
      </section>

      {/* Explanatory Note on Patriotism */}
      <section className="max-w-5xl mx-auto my-20 p-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10">
        <h2 className="text-4xl font-bold mb-6">What is Patriotism?</h2>
        <p className="leading-relaxed text-lg mb-4">
          Patriotism is the emotional attachment to a homeland and the alliance with other citizens who share the same sentiment. It involves the desire to contribute to the nation’s growth and the protection of its cultural heritage.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
          <img src="/n1.jpeg" alt="Patriotism 1" className="rounded-2xl shadow-2xl hover:skew-y-3 transition" />
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-2">Sacrifice & Unity</h3>
            <p className="opacity-80">True patriotism is about unity in diversity and standing together through challenges.</p>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="flex flex-col items-center py-20 px-4 bg-black/20">
        <h2 className="text-3xl font-bold mb-10">Tari Matti Main Mil Jawan</h2>
        <div className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
          <iframe 
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/wF_B_aagLfI" 
            title="Teri Mitti"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
        <img src="/n2.jpeg" className="h-64 w-full object-cover rounded-xl hover:scale-95 transition" />
        <img src="/n3.jpeg" className="h-64 w-full object-cover rounded-xl hover:scale-95 transition" />
        <img src="/n4.jpeg" className="h-64 w-full object-cover rounded-xl hover:scale-95 transition" />
        <img src="/n5.jpeg" className="h-64 w-full object-cover rounded-xl hover:scale-95 transition" />
      </section>
    </main>
  );
}