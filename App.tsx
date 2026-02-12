
import React, { useState, useEffect, useRef } from 'react';
import FloatingHearts from './components/FloatingHearts';
import MagicLetter from './components/MagicLetter';

const traits = [
  { id: '1', title: "L'Éclat d'Assia", description: "Il y a dans tes yeux une lumière que personne d'autre ne possède, une étincelle de vie.", icon: "✨" },
  { id: '2', title: "Ta Douceur", description: "Ta voix et tes gestes sont comme une mélodie apaisante qui transforme chaque instant.", icon: "🕊️" },
  { id: '3', title: "Ton Intelligence", description: "Une finesse d'esprit et une curiosité qui rendent chaque discussion précieuse.", icon: "💎" },
  { id: '4', title: "Ton Mystère", description: "Cette aura fascinante et élégante qui fait de toi une femme inoubliable.", icon: "🌙" },
];

const FadeInSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setVisible(entry.isIntersecting));
    });
    if (domRef.current) observer.observe(domRef.current);
    return () => { if (domRef.current) observer.unobserve(domRef.current); };
  }, []);

  return (
    <div className={`fade-in-section ${isVisible ? 'is-visible' : ''}`} ref={domRef}>
      {children}
    </div>
  );
};

const App: React.FC = () => {
  const [isStarted, setIsStarted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Pour Assia',
        text: 'Un petit message spécial pour toi...',
        url: window.location.href,
      }).catch(console.error);
    }
  };

  if (!isStarted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-rose-50 p-4">
        <FloatingHearts />
        <div className="z-10 bg-white/80 backdrop-blur-3xl p-12 rounded-[3.5rem] shadow-[0_40px_100px_-20px_rgba(251,113,133,0.3)] border border-white max-w-lg w-full text-center animate-in fade-in zoom-in duration-1000">
          <div className="text-6xl mb-8 animate-bounce">👑</div>
          <h1 className="text-6xl font-cursive text-rose-600 mb-6 drop-shadow-sm">Pour Assia</h1>
          <p className="text-gray-600 mb-12 font-serif italic text-xl leading-relaxed">
            Ce site est un sanctuaire digital dédié à ta lumière. Entre pour voir ce que j'ai préparé.
          </p>
          <button
            onClick={() => setIsStarted(true)}
            className="group relative w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-6 rounded-3xl transition-all transform hover:scale-[1.02] shadow-2xl active:scale-95 overflow-hidden"
          >
            <span className="relative z-10 text-2xl font-serif tracking-widest flex items-center justify-center gap-3">
              Commencer le voyage <span className="text-3xl group-hover:translate-x-2 transition-transform">✨</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffdfd] selection:bg-rose-200">
      <FloatingHearts />
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div 
          className="transition-transform duration-700 ease-out z-10"
          style={{ transform: `translateY(${scrollY * 0.4}px)` }}
        >
          <p className="text-rose-400 font-serif italic text-2xl mb-6 animate-in fade-in slide-in-from-top duration-1000 tracking-widest">Assia...</p>
          <h1 className="text-8xl md:text-[11rem] font-cursive text-transparent bg-clip-text bg-gradient-to-b from-rose-400 via-rose-600 to-rose-900 mb-8 drop-shadow-lg p-2">
            L'Unique
          </h1>
          <div className="h-1.5 w-32 bg-rose-100 mx-auto rounded-full mb-10 shadow-sm"></div>
          <p className="text-2xl md:text-4xl font-serif text-gray-700 italic max-w-3xl mx-auto leading-relaxed opacity-90 font-light">
            Certaines personnes embellissent le monde juste en y étant.
          </p>
        </div>
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[85vw] max-w-[700px] max-h-[700px] border-[0.5px] border-rose-100 rounded-full animate-[spin_30s_linear_infinite] opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75vw] h-[75vw] max-w-[600px] max-h-[600px] border-[0.5px] border-rose-50 rounded-full animate-[spin_25s_linear_infinite_reverse] opacity-20"></div>

        <div className="absolute bottom-16 animate-bounce flex flex-col items-center text-rose-300">
          <span className="text-sm font-serif uppercase tracking-[0.3em] mb-3 opacity-60">Défile doucement</span>
          <span className="text-3xl font-light">↓</span>
        </div>
      </section>

      {/* Traits Section */}
      <section className="py-40 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <FadeInSection>
            <div className="text-center mb-24">
              <h2 className="text-6xl font-cursive text-rose-700 mb-6 italic">Pourquoi toi ?</h2>
              <div className="h-0.5 w-20 bg-rose-200 mx-auto rounded-full"></div>
            </div>
          </FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {traits.map((trait, index) => (
              <FadeInSection key={trait.id}>
                <div className="bg-white/40 backdrop-blur-xl p-12 rounded-[3rem] shadow-sm hover:shadow-[0_20px_60px_-15px_rgba(251,113,133,0.15)] transition-all transform hover:-translate-y-4 border border-rose-50 group text-center h-full flex flex-col items-center">
                  <div className="text-6xl mb-8 group-hover:scale-110 transition-transform duration-500 drop-shadow-md">
                    {trait.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-rose-700 mb-5 font-serif">{trait.title}</h3>
                  <p className="text-gray-600 leading-relaxed italic text-lg font-light">{trait.description}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Magic Letter Section */}
      <section className="py-40 px-4 bg-rose-50/20 relative z-10">
        <FadeInSection>
          <MagicLetter name="Assia" />
        </FadeInSection>
      </section>

      {/* Quote Section */}
      <section className="py-40 px-4 text-center relative z-10">
        <FadeInSection>
          <div className="max-w-4xl mx-auto bg-white p-20 rounded-[5rem] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.1)] border border-rose-50 transform hover:scale-[1.01] transition-transform duration-700">
            <span className="text-8xl text-rose-100 font-serif block mb-4">"</span>
            <blockquote className="text-4xl md:text-5xl font-serif italic text-rose-900 leading-tight mb-12 font-light">
              Assia, si chaque pensée pour toi était une fleur, le monde entier serait un jardin éternel.
            </blockquote>
            <p className="text-rose-400 font-cursive text-3xl">— Avec toute mon admiration</p>
          </div>
        </FadeInSection>
      </section>

      {/* Aesthetic Image Section */}
      <section className="py-40 px-4 relative z-10">
        <FadeInSection>
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-5xl font-cursive text-rose-700 mb-16 italic">Un instant suspendu</h2>
            <div className="relative group overflow-hidden rounded-[4rem] shadow-2xl aspect-[21/9] max-w-4xl mx-auto">
              <img 
                src={`https://images.unsplash.com/photo-1490750967868-88aa4486c946?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80`} 
                alt="Beautiful Flowers"
                className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-950/60 to-transparent flex items-end p-16">
                <p className="text-white text-3xl md:text-4xl font-serif italic leading-relaxed drop-shadow-xl font-light">
                  "Parfois, la beauté n'est pas ce que l'on voit, mais ce que l'on ressent à tes côtés."
                </p>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Footer */}
      <footer className="py-60 text-center px-4 relative z-10 bg-gradient-to-b from-transparent to-rose-100/40">
        <FadeInSection>
          <div className="max-w-3xl mx-auto">
            <div className="text-7xl text-rose-500 mb-12 animate-pulse">💖</div>
            <h2 className="text-6xl font-cursive text-rose-800 mb-10 italic">Tu es unique, Assia.</h2>
            <p className="text-2xl md:text-3xl font-serif text-rose-900 italic leading-relaxed opacity-80 font-light mb-20">
              J'espère que ce petit coin du web t'a rappelé combien tu es précieuse. Ne change jamais.
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-10">
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group flex flex-col items-center transition-all hover:-translate-y-2"
              >
                <span className="text-rose-400 font-serif italic text-lg mb-4 tracking-widest">Retourner au début</span>
                <span className="w-12 h-12 flex items-center justify-center bg-rose-100 rounded-full text-rose-500 text-2xl group-hover:bg-rose-200 transition-colors">↑</span>
              </button>
              
              <button 
                onClick={handleShare}
                className="group flex flex-col items-center transition-all hover:-translate-y-2"
              >
                <span className="text-rose-400 font-serif italic text-lg mb-4 tracking-widest">Partager ce moment</span>
                <span className="w-12 h-12 flex items-center justify-center bg-rose-100 rounded-full text-rose-500 text-2xl group-hover:bg-rose-200 transition-colors">🔗</span>
              </button>
            </div>
          </div>
        </FadeInSection>
      </footer>
    </div>
  );
};

export default App;
