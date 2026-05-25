import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gavel, Award, Timer, Shield, Info, ArrowLeft, Trophy, CheckCircle } from 'lucide-react';
import { INITIAL_BIDS } from '../mockData';
import { Bid } from '../types';

interface SubastaPujaProps {
  onBack: () => void;
  onBidWon: () => void; // Trigger Match Logístico on winning
}

export const SubastaPuja: React.FC<SubastaPujaProps> = ({ onBack, onBidWon }) => {
  const [bids, setBids] = useState<Bid[]>(INITIAL_BIDS);
  const [highestBid, setHighestBid] = useState<number>(2850000);
  const [bidValue, setBidValue] = useState<number>(2860000);
  const [timeLeft, setTimeLeft] = useState<string>('02:14:55');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Dynamic countdown simulator
  useEffect(() => {
    let totalSeconds = 2 * 3600 + 14 * 60 + 55;
    const interval = setInterval(() => {
      if (totalSeconds > 0) {
        totalSeconds--;
        const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
        const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
        const seconds = (totalSeconds % 60).toString().padStart(2, '0');
        setTimeLeft(`${hours}:${minutes}:${seconds}`);
      } else {
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleIncrement = (amount: number) => {
    const updatedValue = Math.max(bidValue, highestBid) + amount;
    setBidValue(updatedValue);
  };

  const handlePlaceBid = (e: React.FormEvent) => {
    e.preventDefault();
    if (bidValue <= highestBid) {
      alert('La puja debe ser mayor que la oferta actual más alta de ₡' + highestBid.toLocaleString());
      return;
    }

    const newBid: Bid = {
      id: `bid_${Date.now()}`,
      buyer: 'Tú (Productor Local)',
      time: 'Hace un momento',
      amount: bidValue
    };

    setBids([newBid, ...bids]);
    setHighestBid(bidValue);
    setBidValue(bidValue + 5000);
    setShowSuccessToast(true);

    // Dynamic auto closing of toast
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 4000);
  };

  return (
    <div className="w-full relative">
      {/* Transactional top controls */}
      <div className="flex items-center gap-3 mb-6">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-brand-low rounded-full transition-colors text-brand-on-surface-variant flex items-center justify-center border border-brand-highest"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-1.5 text-brand-on-surface-variant font-sans text-xs">
          <span className="cursor-pointer hover:underline" onClick={onBack}>Marketplace</span>
          <span>&gt;</span>
          <span className="font-bold text-primary-sage">Lotes de Café Especial</span>
        </div>
      </div>

      {/* Success Toast Notification */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-[#e1e3dc] border-l-4 border-primary-sage rounded-r-xl shadow-xl p-4 flex items-center gap-3 w-80 md:w-96 text-brand-on-surface"
          >
            <CheckCircle className="w-6 h-6 text-primary-sage shrink-0" />
            <div className="flex-1">
              <h4 className="font-heading text-sm font-bold text-on-surface">¡Puja registrada!</h4>
              <p className="font-sans text-xs text-brand-on-surface-variant">Llevas la delantera en este lote de Geisha.</p>
            </div>
            <button 
              onClick={onBidWon}
              className="text-xs font-bold text-secondary-terracotta hover:underline ml-1 uppercase shrink-0"
            >
              Ir a Logística
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Image & Details */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-brand-container border border-brand-outline-variant shadow-sm">
            <img 
              alt="Premium roasted coffee beans in burlap sack" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsk-j4VKdh91Rv_s0g60ZgRwUEslTWjR7NFqb3tZ4rdfjU1UmEFgZFGWgAMwrqNhqFy4JNZxPZno1wxHLIk0DrJFLi-FxeLNZ6juUgc81NkQE3mraNgvgz4jloF7XESyrFiuLuvxUrVoyKIzWUzhf4ELXt4nA_bOobVNIwb9Ln2sTaB-MO9tu1zjRHBstdPJrMvWWg5cy5U3gMtr61x5_cW3dNnnmTOS6il61hk3NwGa3b1rETfwW70gpJVV2LT9PLOS7GDnLbBL4"
              referrerPolicy="no-referrer"
            />
            {/* Custom Badges matching exactly */}
            <div className="absolute top-4 left-4 flex gap-2">
              <div className="bg-primary-sage-container text-white text-[10px] font-heading font-black tracking-wider px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                <Trophy className="w-3.5 h-3.5" />
                <span>SCA 88.5</span>
              </div>
              <div className="bg-white text-brand-on-surface text-[10px] font-heading font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md border border-brand-highest">
                <Award className="w-3.5 h-3.5 text-primary-sage" />
                <span>ORGÁNICO</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="font-heading text-3xl font-extrabold text-brand-on-surface tracking-tight">
              Tarrazú Geisha Reserve
            </h1>
            <div className="flex flex-wrap gap-4 text-brand-on-surface-variant font-sans text-xs pb-3 border-b border-brand-outline-variant/60">
              <span className="flex items-center gap-1"><MapPinIcon className="w-4 h-4" /> San Marcos, Costa Rica</span>
              <span className="flex items-center gap-1"><Info className="w-4 h-4" /> Lote de 500 kg de Café en Grano</span>
            </div>
            <p className="font-sans text-sm text-brand-on-surface-variant leading-relaxed">
              Un micro-lote excepcional de variedad Geisha lavado, procedente de Finca Los Nubes. Se caracteriza por sus aromas intensos florales, notas a bergamota, jazmín y una pronunciada dulzura melosa. Cultivado a 1,850 MSNM. Ideal para tostadores de café de especialidad exótico.
            </p>
          </div>
        </div>

        {/* Right Column: Console */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white rounded-xl border border-brand-outline-variant p-6 shadow-sm flex flex-col gap-5">
            {/* Countdown block */}
            <div className="bg-brand-low rounded-lg p-4 border border-brand-outline-variant/40 flex flex-col items-center">
              <span className="font-sans text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-widest flex items-center gap-1 mb-1">
                <Timer className="w-3.5 h-3.5 text-secondary-terracotta" />
                Tiempo Restante
              </span>
              <div className="font-heading text-3xl font-extrabold text-primary-sage tracking-normal tabular-nums">
                {timeLeft}
              </div>
            </div>

            {/* Pricing Section */}
            <div className="flex justify-between items-end border-b border-brand-outline-variant/60 pb-3">
              <div className="flex flex-col">
                <span className="font-sans text-[10px] font-semibold text-brand-on-surface-variant uppercase tracking-wider">Precio Base</span>
                <span className="font-sans text-sm font-medium text-brand-on-surface">₡2,500,000</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-sans text-[10px] font-bold text-secondary-terracotta uppercase tracking-wider flex items-center gap-1">
                  Puja más alta
                  <TrendingUpIcon className="w-3.5 h-3.5" />
                </span>
                <span className="font-heading text-2xl text-secondary-terracotta font-extrabold tabular-nums">
                  ₡{highestBid.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handlePlaceBid} className="space-y-4">
              <label className="block font-sans text-xs font-bold text-brand-on-surface">
                Tu oferta en colones (₡)
              </label>

              {/* Quick increment buttons strictly placed matching specs */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleIncrement(5000)}
                  className="flex-1 bg-white hover:bg-brand-low border border-primary-sage text-primary-sage px-3 py-2 rounded-full font-heading text-xs font-bold transition-all text-center focus:ring-1 focus:ring-primary-sage"
                >
                  + 5,000
                </button>
                <button
                  type="button"
                  onClick={() => handleIncrement(10000)}
                  className="flex-1 bg-white hover:bg-brand-low border border-primary-sage text-primary-sage px-3 py-2 rounded-full font-heading text-xs font-bold transition-all text-center focus:ring-1 focus:ring-primary-sage"
                >
                  + 10,000
                </button>
              </div>

              {/* Manual input */}
              <div className="relative mt-2">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-heading text-lg font-bold text-brand-on-surface-variant">₡</span>
                <input
                  type="text"
                  value={bidValue.toLocaleString()}
                  onChange={(e) => {
                    const cleanNum = Number(e.target.value.replace(/[^0-9]/g, ''));
                    if (!isNaN(cleanNum)) {
                      setBidValue(cleanNum);
                    }
                  }}
                  className="w-full bg-brand-low border-b-2 border-brand-outline text-brand-on-surface font-heading text-xl font-extrabold px-10 py-3 rounded-t-lg focus:border-primary-sage outline-none transition-colors"
                />
              </div>

              {/* Place Bid Button */}
              <button
                type="submit"
                className="w-full bg-secondary-terracotta text-white font-heading text-sm font-bold py-4 pr-6 rounded-full hover:bg-on-secondary-fixed-variant transition-all hover:scale-[1.01] flex items-center justify-center gap-2 shadow-sm uppercase tracking-wider"
              >
                <span>Colocar Puja</span>
                <Gavel className="w-4 h-4" />
              </button>

              <p className="font-sans text-[10px] text-brand-on-surface-variant text-center opacity-80 mt-2">
                Al enviar una oferta te comprometes a comprar al precio pujado si resultas ganador del lote.
              </p>
            </form>
          </div>

          {/* Recent Bid activity lists */}
          <div className="bg-white border border-brand-outline-variant p-4 rounded-xl shadow-sm">
            <h3 className="font-sans text-xs font-bold text-brand-on-surface-variant uppercase tracking-wider border-b border-brand-outline-variant/60 pb-2 mb-2">
              Actividad Reciente
            </h3>
            <div className="flex flex-col gap-2 max-h-40 overflow-y-auto custom-scrollbar pr-1">
              {bids.map((b, idx) => (
                <div 
                  key={b.id} 
                  className={`flex justify-between items-center py-2 border-b border-brand-outline-variant/20 last:border-0 ${
                    idx === 0 ? 'text-secondary-terracotta font-semibold' : 'text-brand-on-surface/80 opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-brand-low flex items-center justify-center">
                      <Gavel className="w-3.5 h-3.5 text-brand-on-surface-variant" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-sans text-xs font-semibold">{b.buyer}</span>
                      <span className="font-sans text-[9px] text-brand-on-surface-variant">{b.time}</span>
                    </div>
                  </div>
                  <span className="font-heading text-sm font-bold">₡{b.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Quick icons inside file to bypass typescript imports
const MapPinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" {...props}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const TrendingUpIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" {...props}>
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);
