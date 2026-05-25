import React from 'react';
import { TrendingUp, Plus, Eye, Timer, Inbox, Gavel, Award } from 'lucide-react';

interface DashboardProductorProps {
  onPublishClick: () => void;
  onSelectAuction: () => void;
  userName?: string;
}

export const DashboardProductor: React.FC<DashboardProductorProps> = ({
  onPublishClick,
  onSelectAuction,
  userName = 'Productor'
}) => {
  return (
    <div className="w-full relative">
      {/* Header */}
      <section className="mb-6 md:mb-10 mt-2">
        <h1 className="font-heading text-3xl font-extrabold text-[#4c6243] mb-2">
          Dashboard del Vendedor
        </h1>
        <p className="font-sans text-base text-brand-on-surface-variant">
          Resumen de actividad, finanzas y excedentes de <span className="font-semibold text-brand-on-surface">{userName}</span>.
        </p>
      </section>

      {/* Metrics Summary (Bento Grid matching screenshot strictly) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Earnings Card */}
        <div className="bg-primary-sage-container text-white rounded-2xl p-6 flex flex-col justify-between shadow-md relative overflow-hidden h-40">
          <div className="absolute right-[-10px] top-[-10px] opacity-10 pointer-events-none">
            <span className="font-heading text-[120px] leading-none select-none">₡</span>
          </div>
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-white/80">
              Ganancias acumuladas
            </h3>
          </div>
          <div className="flex items-baseline gap-3 mt-auto">
            <span className="font-heading text-3xl md:text-4xl font-extrabold">
              ₡4,250,000
            </span>
            <span className="font-sans text-xs font-semibold bg-white/20 px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+12%</span>
            </span>
          </div>
        </div>

        {/* Active Offers Card */}
        <div className="bg-white border border-brand-highest rounded-2xl p-6 flex flex-col justify-between shadow-sm h-40">
          <div className="flex justify-between items-start">
            <h3 className="font-sans text-xs font-semibold text-brand-on-surface-variant uppercase tracking-wider">
              Ofertas Activas
            </h3>
            <div className="p-2 bg-brand-low rounded-lg text-primary-sage">
              <Inbox className="w-5 h-5 text-inherit" />
            </div>
          </div>
          <span className="font-heading text-3xl text-brand-on-surface font-extrabold mt-auto">
            14
          </span>
        </div>

        {/* Auctions Card */}
        <div className="bg-white border border-brand-highest rounded-2xl p-6 flex flex-col justify-between shadow-sm h-40">
          <div className="flex justify-between items-start">
            <h3 className="font-sans text-xs font-semibold text-brand-on-surface-variant uppercase tracking-wider">
              Subastas en Curso
            </h3>
            <div className="p-2 bg-brand-low text-secondary-terracotta rounded-lg">
              <Gavel className="w-5 h-5 text-inherit" />
            </div>
          </div>
          <span className="font-heading text-3xl text-brand-on-surface font-extrabold mt-auto">
            3
          </span>
        </div>
      </section>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Active Inventory / Offers List */}
        <section className="flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-brand-highest pb-2">
            <h3 className="font-heading text-xl font-bold text-primary-sage">
              Listado de ofertas activas
            </h3>
            <button className="font-sans text-xs font-bold text-primary-sage hover:underline">
              Ver todas
            </button>
          </div>
          
          <div className="flex flex-col gap-3">
            {/* Offer 1 */}
            <div className="bg-white hover:bg-brand-low transition-colors border border-brand-highest rounded-xl p-4 flex items-center justify-between group shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg bg-brand-container overflow-hidden shrink-0">
                  <img 
                    alt="Tomates frescos" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZKcEwXBF-iy-s9qVdhhW0EbwAQkiHDG-ALVZh5DzcZ_6kvdH39IIe8tyFdln2TFRbSuv6cv4opR3yi_dxv1pFnFQIEJjEHd9kSAWrAaMqsKJmORWesI_5M0dL4O5h3su1TGH0XWKZ-zFhu6T009nd1QIkQVXKuvtW0m0UXcKkzjAq7kgjsne_GsI9uZySFfs0iyvwKtXsdQPcza0zD4qveBQs6M54DDUrUDb3XB_YmT-n6rU6IRjYtXS5wIj8zgoqvLvrMi6rsfM"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-brand-on-surface">Tomate Perita Primera</h4>
                  <p className="font-sans text-xs text-brand-on-surface-variant">500 kg disponibles</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="font-heading text-base font-bold text-brand-on-surface">₡850 / kg</span>
                <span className="font-sans text-[10px] font-bold bg-primary-sage-fixed text-primary-sage px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Activa
                </span>
              </div>
            </div>

            {/* Offer 2 */}
            <div className="bg-white hover:bg-brand-low transition-colors border border-brand-highest rounded-xl p-4 flex items-center justify-between group shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg bg-brand-container overflow-hidden shrink-0">
                  <img 
                    alt="Cebollas" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWlxHq1OyBJ5KjgI9K2-t28OClcMm5AjNm7Dog0ylqVURHDCP4xLV5iYQHAKJtbOmJU9RxMShsx45AwNDhWaTLTNGTHDX_0kWvzHQWRFLf_IA1GtX7byJnN7Z1N4rIk0obG9iVa3zNkWHp6pavCUlNVE5lGiqkXzJkLFj1qb8czZWIQ_9ZoPRGBkmxn7eMN0nrFwiVYc8O6BkGC7c8qYy7cZRpnEk4gJaQJ0uTWudb0NuZnzFds2jmmpMmlBNdB0sK6kw0oInBQ-Y"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-brand-on-surface">Cebolla Blanca Seca</h4>
                  <p className="font-sans text-xs text-brand-on-surface-variant">1200 kg disponibles</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <span className="font-heading text-base font-bold text-brand-on-surface">₡420 / kg</span>
                <span className="font-sans text-[10px] font-bold bg-primary-sage-fixed text-primary-sage px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Activa
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Auctions Section */}
        <section className="flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-brand-highest pb-2">
            <h3 className="font-heading text-xl font-bold text-primary-sage">
              Estado de subastas
            </h3>
          </div>
          
          <div className="flex flex-col gap-4">
            {/* Active Auction Clickable Item */}
            <div 
              onClick={onSelectAuction}
              className="bg-brand-low border-l-4 border-secondary-terracotta rounded-r-xl p-4 flex flex-col gap-3 relative overflow-hidden cursor-pointer hover:bg-brand-container transition-colors shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-sans text-[10px] font-bold text-secondary-terracotta uppercase tracking-[0.08em] block mb-1">
                    TERMINA EN 2H 15M
                  </span>
                  <h4 className="font-heading text-base font-bold text-brand-on-surface group-hover:text-secondary-terracotta transition-colors">
                    Lote Zanahoria Premium (2 Toneladas)
                  </h4>
                </div>
                <Timer className="w-12 h-12 text-secondary-terracotta opacity-10 absolute right-2 top-2 shrink-0" />
              </div>

              <div className="flex justify-between items-end mt-2 bg-white p-3 rounded-lg border border-brand-highest shadow-inner">
                <div className="flex flex-col">
                  <span className="font-sans text-[10px] text-brand-on-surface-variant uppercase tracking-wider">Puja actual</span>
                  <span className="font-heading text-xl text-brand-on-surface font-extrabold">₡1,200,000</span>
                </div>
                <span className="font-sans text-xs text-primary-sage font-semibold flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-inherit" />
                  <span>12 interesados</span>
                </span>
              </div>
            </div>

            {/* Upcoming Auction */}
            <div className="bg-brand-low border-l-4 border-brand-outline-variant rounded-r-xl p-4 flex flex-col gap-3 relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-sans text-[10px] font-bold text-brand-on-surface-variant uppercase tracking-[0.08em] block mb-1">
                    PROGRAMADA: MAÑANA 08:00 AM
                  </span>
                  <h4 className="font-heading text-base font-bold text-brand-on-surface">
                    Papaya Híbrida (500 Cajas)
                  </h4>
                </div>
              </div>

              <div className="flex justify-between items-end mt-2 bg-white p-3 rounded-lg border border-brand-highest shadow-inner">
                <div className="flex flex-col">
                  <span className="font-sans text-[10px] text-brand-on-surface-variant uppercase tracking-wider">Precio Base</span>
                  <span className="font-heading text-base text-brand-on-surface font-bold">₡450,000</span>
                </div>
                <span className="font-sans text-xs text-brand-on-surface-variant font-semibold">
                  Esperando inicio
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Floating Action Button (FAB) strictly matching layout */}
      <button 
        onClick={onPublishClick}
        className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-40 bg-secondary-terracotta text-white shadow-xl hover:shadow-2xl rounded-xl flex items-center gap-2 px-5 py-3.5 hover:bg-on-secondary-fixed-variant transition-all duration-200 group border border-amber-900/10 active:scale-95"
      >
        <Plus className="w-5 h-5 transition-transform group-hover:rotate-180 duration-300" />
        <span className="font-heading text-xs font-bold uppercase tracking-wider">Publicar Excedente</span>
      </button>
    </div>
  );
};
