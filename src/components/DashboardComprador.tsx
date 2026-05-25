import React, { useState } from 'react';
import { OPPORTUNITIES } from '../mockData';
import { Product } from '../types';
import { Search, MapPin, ChevronRight, Apple, Carrot, Leaf, Coffee } from 'lucide-react';

interface DashboardCompradorProps {
  onSelectProduct: (product: Product) => void;
  onNavigateToCatalog: () => void;
  userName?: string;
}

export const DashboardComprador: React.FC<DashboardCompradorProps> = ({ 
  onSelectProduct, 
  onNavigateToCatalog,
  userName = 'Comprador'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredOpportunities = OPPORTUNITIES.filter(prod => {
    const matchesSearch = prod.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prod.location.toLowerCase().includes(searchQuery.toLowerCase());
    if (selectedCategory === 'all') return matchesSearch;
    if (selectedCategory === 'tubérculos') return matchesSearch && prod.category === 'Tubérculos';
    if (selectedCategory === 'vegetales') return matchesSearch && prod.category === 'Vegetales';
    return matchesSearch;
  });

  return (
    <div className="w-full">
      {/* Welcome & Search */}
      <section className="mb-6 md:mb-10 mt-2">
        <h1 className="font-heading text-3xl font-extrabold text-brand-on-surface mb-2">
          Bienvenido, {userName.split(' ')[0]}
        </h1>
        <p className="font-sans text-base text-brand-on-surface-variant mb-6">
          Encuentra los mejores productos agrícolas cerca de ti en Costa Rica.
        </p>

        {/* Search Bar matching original design strictly */}
        <div className="relative w-full max-w-2xl bg-brand-low border-b-2 border-brand-highest rounded-t-lg">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-brand-on-surface-variant w-5 h-5 pointer-events-none" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar productos, proveedores o regiones..."
            className="w-full bg-transparent font-sans py-4 pl-12 pr-4 text-brand-on-surface focus:outline-none placeholder:text-brand-on-surface-variant/60"
          />
        </div>
      </section>

      {/* Styled categories chips (scrolling) */}
      <section className="mb-8 select-none">
        <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
          <button 
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-full font-heading text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all border ${
              selectedCategory === 'all' 
                ? 'bg-primary-sage-container text-white border-transparent shadow' 
                : 'bg-brand-low text-brand-on-surface-variant border-brand-outline-variant hover:bg-brand-container'
            }`}
          >
            <span>Todos</span>
          </button>
          
          <button 
            type="button"
            onClick={() => setSelectedCategory('tubérculos')}
            className={`px-5 py-2.5 rounded-full font-heading text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all border ${
              selectedCategory === 'tubérculos' 
                ? 'bg-primary-sage-container text-white border-transparent shadow' 
                : 'bg-brand-low text-brand-on-surface-variant border-brand-outline-variant hover:bg-brand-container'
            }`}
          >
            <Carrot className="w-4 h-4 text-inherit" />
            <span>Tubérculos</span>
          </button>

          <button 
            type="button"
            onClick={() => setSelectedCategory('vegetales')}
            className={`px-5 py-2.5 rounded-full font-heading text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all border ${
              selectedCategory === 'vegetales' 
                ? 'bg-primary-sage-container text-white border-transparent shadow' 
                : 'bg-brand-low text-brand-on-surface-variant border-brand-outline-variant hover:bg-brand-container'
            }`}
          >
            <Leaf className="w-4 h-4 text-inherit" />
            <span>Vegetales y Hortalizas</span>
          </button>

          <button 
            type="button"
            className="px-5 py-2.5 rounded-full font-heading text-xs font-semibold flex items-center gap-2 bg-brand-low text-brand-on-surface-variant border border-brand-outline-variant hover:bg-brand-container transition-all whitespace-nowrap"
          >
            <Apple className="w-4 h-4" />
            <span>Frutas</span>
          </button>

          <button 
            type="button"
            className="px-5 py-2.5 rounded-full font-heading text-xs font-semibold flex items-center gap-2 bg-brand-low text-brand-on-surface-variant border border-brand-outline-variant hover:bg-brand-container transition-all whitespace-nowrap"
          >
            <Coffee className="w-4 h-4" />
            <span>Café y Granos</span>
          </button>
        </div>
      </section>

      {/* Oportunidades cerca de ti feed */}
      <section className="mb-10">
        <div className="flex justify-between items-end mb-6">
          <h2 className="font-heading text-xl font-bold text-brand-on-surface">Oportunidades cerca de ti</h2>
          <button 
            onClick={onNavigateToCatalog} 
            className="font-sans text-xs font-bold text-primary-sage hover:text-primary-sage-container transition-colors flex items-center gap-0.5"
          >
            <span>Ver todas</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOpportunities.length === 0 ? (
            <div className="col-span-full py-12 text-center text-brand-on-surface-variant">
              No hay oportunidades para los criterios de búsqueda actuales.
            </div>
          ) : (
            filteredOpportunities.map((product) => (
              <article 
                key={product.id}
                className="bg-brand-lowest border border-brand-high rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col cursor-pointer"
                onClick={() => onSelectProduct(product)}
              >
                <div className="h-48 bg-brand-container relative overflow-hidden">
                  <img 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    src={product.image}
                    referrerPolicy="no-referrer"
                  />
                  {product.tag && (
                    <div className="absolute top-3 left-3 bg-secondary-terracotta text-white font-sans text-[11px] font-bold px-2.5 py-1 rounded shadow-sm">
                      {product.tag}
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-heading text-lg font-bold text-brand-on-surface leading-snug group-hover:text-primary-sage transition-colors">
                        {product.title}
                      </h3>
                      {product.verified && (
                        <span className="font-heading text-[10px] uppercase tracking-wider text-primary-sage bg-primary-sage-fixed px-2 py-0.5 rounded font-black shrink-0 ml-1">
                          Verificado
                        </span>
                      )}
                    </div>
                    <p className="font-sans text-xs text-brand-on-surface-variant mb-4 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-brand-low">
                    <div className="flex items-center gap-1 text-brand-on-surface-variant font-sans text-xs">
                      <MapPin className="w-4 h-4 text-inherit shrink-0" />
                      <span>A {product.distance} km en {product.location}</span>
                    </div>

                    <div className="flex justify-between items-end">
                      <div>
                        <span className="font-heading text-[10px] text-brand-on-surface-variant uppercase tracking-wider block">
                          Precio por {product.unit}
                        </span>
                        <span className="font-heading text-xl text-brand-on-surface font-extrabold">
                          ₡{product.price.toLocaleString()}
                        </span>
                      </div>
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProduct(product);
                        }}
                        className="bg-brand-low text-primary-sage hover:bg-primary-sage hover:text-white px-4 py-2 rounded-lg font-heading text-xs font-bold transition-all border border-primary-sage/20"
                      >
                        Contactar
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
