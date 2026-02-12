
import React, { useState } from 'react';
import { generatePoem, playAudioLocal } from '../services/geminiService';
import { PoemResponse } from '../types';
import confetti from 'canvas-confetti';

interface MagicLetterProps {
  name: string;
}

const MagicLetter: React.FC<MagicLetterProps> = ({ name }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [poem, setPoem] = useState<PoemResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const fireConfetti = () => {
    const defaults = { spread: 360, ticks: 100, gravity: 0.5, decay: 0.94, startVelocity: 30, colors: ['#fb7185', '#fda4af', '#f43f5e'] };
    confetti({ ...defaults, particleCount: 40, scalar: 1.2, shapes: ['heart'] });
    confetti({ ...defaults, particleCount: 20, scalar: 2, shapes: ['heart'] });
  };

  const handleOpen = async () => {
    if (loading) return;
    setIsOpen(true);
    setLoading(true);
    fireConfetti();
    try {
      const res = await generatePoem(name);
      setPoem(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleListen = () => {
    if (poem) {
      playAudioLocal(poem.content.join(" "));
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 mt-12 w-full max-w-2xl mx-auto">
      <h3 className="text-2xl font-serif text-rose-700 mb-8 italic">Assia, quelque chose m'est venu à l'esprit...</h3>
      
      {!isOpen ? (
        <div 
          onClick={handleOpen}
          className="relative w-80 h-52 bg-rose-50 border-2 border-rose-200 rounded-2xl shadow-2xl cursor-pointer hover:scale-105 transition-all duration-500 group overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-white opacity-50"></div>
          <div className="absolute top-0 left-0 w-full h-1/2 bg-rose-200 rounded-t-lg origin-bottom group-hover:-rotate-x-12 transition-transform shadow-inner" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}></div>
          <div className="flex flex-col items-center justify-center h-full gap-2 relative z-10">
            <span className="text-rose-400 font-serif italic text-lg group-hover:text-rose-600 transition-colors">Appuie pour découvrir</span>
            <div className="text-4xl group-hover:scale-125 transition-transform duration-500 drop-shadow-md">💌</div>
          </div>
        </div>
      ) : (
        <div className="bg-white/95 backdrop-blur-xl p-12 rounded-[2.5rem] shadow-[0_30px_100px_rgba(251,113,133,0.2)] border border-rose-50 text-center animate-in fade-in zoom-in duration-1000 w-full relative">
          <button 
            onClick={() => setIsOpen(false)} 
            className="absolute top-6 right-6 text-rose-200 hover:text-rose-400 transition-colors text-xl"
          >
            ✕
          </button>
          
          {loading ? (
            <div className="flex flex-col items-center py-16">
              <div className="relative">
                <div className="animate-spin rounded-full h-20 w-20 border-t-2 border-b-2 border-rose-500"></div>
                <div className="absolute inset-0 flex items-center justify-center text-rose-500 animate-pulse text-2xl">❤️</div>
              </div>
              <p className="mt-8 text-rose-600 font-serif italic text-xl tracking-wide">Écriture de ton poème...</p>
            </div>
          ) : (
            <div className="animate-in fade-in duration-1000">
              <div className="flex justify-center mb-8">
                <span className="text-5xl animate-bounce">✨</span>
              </div>
              <h2 className="text-5xl font-cursive text-rose-600 mb-10 decoration-rose-200 underline underline-offset-8">{poem?.title}</h2>
              <div className="space-y-8">
                {poem?.content.map((line, idx) => (
                  <p 
                    key={idx} 
                    className="text-2xl md:text-3xl font-serif text-gray-800 italic leading-relaxed animate-in fade-in slide-in-from-bottom duration-1000"
                    style={{ animationDelay: `${idx * 200}ms` }}
                  >
                    {line}
                  </p>
                ))}
              </div>
              <div className="mt-16 flex flex-col items-center gap-6">
                <button 
                  onClick={handleListen}
                  className="bg-rose-500 hover:bg-rose-600 text-white px-10 py-4 rounded-full text-xl font-serif italic transition-all transform hover:scale-105 shadow-xl flex items-center gap-3 active:scale-95"
                >
                  <span>M'écouter le lire</span> 🎧
                </button>
                <p className="text-rose-400 text-base font-serif italic opacity-70">Des mots sincères, pour une femme unique.</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MagicLetter;
