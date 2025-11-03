import { Heart } from 'lucide-react';

function Footer() {
  return (
    <footer className="relative z-10 bg-black border-t-2 border-cyan-400 mt-auto w-full">
      <div className="max-w-6xl mx-auto px-6 py-8 text-center">
        <p className="text-cyan-400 text-sm mb-2 font-light tracking-widest"></p>
        <div className="flex items-center justify-center gap-2 text-gray-300 font-medium">
          <span>© {new Date().getFullYear()} JBMovie | Charlie Gadapan</span>
          <Heart className="text-cyan-400" size={16} fill="currentColor" />
        </div>
        <p className="text-gray-400 text-sm mt-2">Made for Jhoanna Bianca <span className="text-cyan-400">♡</span></p>
        <p className="text-cyan-400 text-xs mt-3 font-light tracking-wider"></p>
      </div>
    </footer>
  );
}

export default Footer;