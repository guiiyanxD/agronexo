import React, { useState } from 'react';
import { CATALOG } from '../mockData';
import { Product } from '../types';
import { MapPin, Filter, Layers, HelpCircle, Warehouse, Leaf, Tag } from 'lucide-react';

interface MarketplaceCatalogoProps {
  onProductClick: (product: Product) => void;
}

export const MarketplaceCatalogo: React.FC<MarketplaceCatalogoProps> = ({ onProductClick }) => {
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('Todos');

  const filteredCatalog = CATALOG.filter((item) => {
    if (selectedSubCategory === 'Todos') return true;
    if (selectedSubCategory === 'Vegetales') return item.category === 'Vegetales';
    if (selectedSubCategory === 'Frutas') return item.category === 'Frutas';
    if (selectedSubCategory === 'Tubérculos') return item.category === 'Tubérculos';
    return true;
  });

  return (
    <div className="w-full">
      {/* Page Header & Info */}
      <section className="mb-8">
        <h2 className="font-heading text-3xl font-extrabold text-brand-on-surface mb-2">
          Catálogo Disponible
        </h2>
        <p className="font-sans text-base text-brand-on-surface-variant mb-6">
          Explora productos agrícolas al por mayor directamente de productores locales de Costa Rica.
        </p>

        {/* Filter Chips inside styled layout */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide select-none">
          {['Todos', 'Vegetales', 'Frutas', 'Granos', 'Tubérculos'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedSubCategory(cat)}
              className={`px-4 py-2 rounded-full font-heading text-xs font-semibold whitespace-nowrap transition-all border ${
                selectedSubCategory === cat
                  ? 'bg-primary-sage-container text-white border-transparent shadow-sm'
                  : 'bg-brand-low text-brand-on-surface border-brand-outline-variant hover:bg-brand-container'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid of high-fidelity classified items matching screenshot strictly */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCatalog.map((product) => (
          <article
            key={product.id}
            onClick={() => onProductClick(product)}
            className="bg-brand-lowest border border-brand-outline-variant/60 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col cursor-pointer"
          >
            {/* Image with agricultural site badges */}
            <div className="relative h-48 w-full bg-brand-container overflow-hidden">
              <img
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={product.image}
                referrerPolicy="no-referrer"
              />
              
              {/* Agricultural Site Badge (e.g. En campo / En almacén) strictly placed */}
              <div className="absolute top-3 right-3 bg-primary-sage-container text-white font-heading text-[10px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                {product.tag === 'En almacén' ? (
                  <>
                    <Warehouse className="w-3 h-3 text-white" />
                    <span>En almacén</span>
                  </>
                ) : (
                  <>
                    <Leaf className="w-3 h-3 text-white" />
                    <span>En campo</span>
                  </>
                )}
              </div>

              {/* Discount Tag */}
              {product.id === 'cat3' && (
                <div className="absolute bottom-3 left-3 bg-secondary-terracotta text-white font-sans text-[10px] font-semibold px-2.5 py-1 rounded shadow-sm flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  <span>-15% Descuento</span>
                </div>
              )}
            </div>

            {/* Product description content */}
            <div className="p-5 flex flex-col justify-between flex-grow">
              <div className="mb-4">
                <h3 className="font-heading text-base font-extrabold text-brand-on-surface group-hover:text-primary-sage transition-colors leading-tight mb-2">
                  {product.title}
                </h3>
                
                <div className="flex items-center gap-1.5 text-brand-on-surface-variant font-sans text-xs">
                  <MapPin className="w-4 h-4 text-inherit shrink-0" />
                  <span>{product.location} ({product.distance} km)</span>
                </div>
              </div>

              {/* Bottom properties layout with total volume and prices strictly structured like screenshot */}
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-brand-outline-variant/40 mt-auto">
                <div>
                  <p className="font-sans text-[10px] font-semibold text-brand-on-surface-variant uppercase tracking-wider">
                    VOLUMEN
                  </p>
                  <p className="font-heading text-sm text-brand-on-surface font-bold">
                    {product.volume}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-sans text-[10px] font-semibold text-brand-on-surface-variant uppercase tracking-wider">
                    PRECIO / {product.unit.toUpperCase()}
                  </p>
                  <p className="font-heading text-lg text-primary-sage font-extrabold">
                    ₡{product.price.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
