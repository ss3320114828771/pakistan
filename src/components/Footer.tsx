export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h3 className="text-2xl font-bold">PATRIOT.io</h3>
          <p className="opacity-50">Built with Next.js & Tailwind</p>
        </div>
        <div className="flex gap-6">
          <span className="hover:text-blue-400 cursor-pointer">Twitter</span>
          <span className="hover:text-red-500 cursor-pointer">YouTube</span>
          <span className="hover:text-green-500 cursor-pointer">WhatsApp</span>
        </div>
      </div>
      <div className="text-center mt-10 opacity-30 text-sm">
        © 2026 Patriot Portfolio. All Rights Reserved.
      </div>
    </footer>
  );
}