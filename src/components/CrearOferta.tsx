import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Plus, Image as ImageIcon, Sparkles, MapPin, Map, Gavel, X, Info } from 'lucide-react';

interface CrearOfertaProps {
  onBack: () => void;
  onPublishSuccess: (newProduct: any) => void;
}

export const CrearOferta: React.FC<CrearOfertaProps> = ({ onBack, onPublishSuccess }) => {
  const [step, setStep] = useState<number>(1);
  const [category, setCategory] = useState<string>('Vegetales');
  const [title, setTitle] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('kg');
  const [price, setPrice] = useState('');
  const [state, setState] = useState<'campo' | 'almacen'>('campo');
  const [auctionEnabled, setAuctionEnabled] = useState(false);
  const [photoAdded, setPhotoAdded] = useState(true);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !quantity || !price) {
      alert('Por favor complete los campos obligatorios: título, cantidad y precio.');
      return;
    }

    const priceNum = Number(price);
    const quantityNum = Number(quantity);

    const generatedProduct = {
      id: `prod_${Date.now()}`,
      title: title,
      category: category as any,
      location: 'Cartago',
      distance: 8,
      volume: `${quantityNum} ${unit}`,
      price: priceNum,
      unit: unit,
      tag: state === 'campo' ? 'En campo' : 'En almacén',
      description: `Excelente lote de ${title.toLowerCase()} listos para recolección en finca de Cartago. Condiciones 100% orgánicas.`,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwHds0rSWK2xmisViobAmJGTAj8QJ39vw1mX3sZVU5rqqnD7dqMBNjYZ4lC32voBk4zEOcpsgj1cTJ1VsbRrP7g03hn1_rveM5VMXb9Q9WHTuhrXFi2nPX9wi1IChTwh2Z8hp1Ff6HlDcyqnsIVsoXASOF3KvZ8r4xxjAepJYCY8to2mWQOHMCCuqZz0f5elVjs0e_iiFYvZD8hRBjG67imrAWd2JFT5S1oNeRRLXhP8xvruOI7Z7WYuUqbsbiKYCSmLmFCuZNr6I',
      verified: true
    };

    alert(`¡Oferta "${title}" creada exitosamente en AgroNexo! Los compradores corporativos ya pueden enviarte ofertas o comprar tu lote de excedentes.`);
    onPublishSuccess(generatedProduct);
  };

  return (
    <div className="w-full">
      {/* Top Header */}
      <section className="mb-6 flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-brand-low rounded-full transition-colors text-brand-on-surface-variant flex items-center justify-center border border-brand-highest"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="font-heading text-2xl font-extrabold text-brand-on-surface">
            Nueva Oferta
          </h2>
          <p className="font-sans text-xs text-brand-on-surface-variant">
            Detalla tu producto para publicarlo en el mercado B2B AgroNexo.
          </p>
        </div>
      </section>

      {/* Modern Agricultural Stepper matching exactly */}
      <div className="flex items-center justify-between relative mb-8 max-w-lg mx-auto">
        <div className="absolute left-0 top-1/2 w-full h-0.5 bg-brand-highest -z-10 -translate-y-1/2"></div>
        
        {/* Step 1 */}
        <div className="flex flex-col items-center gap-1 bg-brand-bg px-2 z-10">
          <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-heading text-xs font-bold transition-all ${
            step >= 1 ? 'bg-primary-sage text-white border-primary-sage' : 'bg-white text-brand-on-surface-variant border-brand-outline-variant'
          }`}>
            1
          </div>
          <span className={`font-heading text-[10px] font-bold uppercase ${step >= 1 ? 'text-primary-sage' : 'text-brand-on-surface-variant'}`}>
            Producto
          </span>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col items-center gap-1 bg-brand-bg px-2 z-10">
          <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-heading text-xs font-bold transition-all ${
            step >= 2 ? 'bg-primary-sage text-white border-primary-sage' : 'bg-white text-brand-on-surface-variant border-brand-outline-variant'
          }`}>
            2
          </div>
          <span className={`font-heading text-[10px] font-bold uppercase ${step >= 2 ? 'text-primary-sage' : 'text-brand-on-surface-variant'}`}>
            Ubicación
          </span>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col items-center gap-1 bg-brand-bg px-2 z-10">
          <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-heading text-xs font-bold transition-all ${
            step >= 3 ? 'bg-primary-sage text-white border-primary-sage' : 'bg-white text-brand-on-surface-variant border-brand-outline-variant'
          }`}>
            3
          </div>
          <span className={`font-heading text-[10px] font-bold uppercase ${step >= 3 ? 'text-primary-sage' : 'text-brand-on-surface-variant'}`}>
            Condiciones
          </span>
        </div>
      </div>

      {/* Main Multi-step Form */}
      <form onSubmit={handlePublish} className="max-w-xl mx-auto space-y-8 bg-white p-6 md:p-8 rounded-2xl border border-brand-outline-variant/60 shadow-sm relative overflow-hidden">
        {/* Subtle decorative mesh */}
        <div className="absolute top-[-40px] right-[-40px] w-32 h-32 bg-primary-sage-fixed/20 rounded-full blur-2xl pointer-events-none"></div>

        {/* STEP 1: DETALLES DEL PRODUCTO */}
        {step === 1 && (
          <div className="space-y-6">
            <h3 className="font-heading text-lg font-bold text-brand-on-surface">Detalles del Producto</h3>
            
            {/* Photo upload row strictly matching screen design */}
            <div>
              <label className="block font-sans text-xs font-bold text-brand-on-surface mb-2">Fotos del producto</label>
              <div className="grid grid-cols-2 gap-4">
                <div 
                  onClick={() => setPhotoAdded(true)}
                  className="aspect-square bg-brand-low border-2 border-dashed border-brand-outline-variant rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-brand-container transition-colors group"
                >
                  <span className="material-symbols-outlined text-3xl text-brand-on-surface-variant group-hover:text-primary-sage transition-colors mb-1">
                    add_a_photo
                  </span>
                  <span className="font-heading text-[10px] font-bold text-brand-on-surface-variant group-hover:text-primary-sage">Añadir foto</span>
                </div>

                {photoAdded && (
                  <div className="aspect-square bg-brand-low rounded-xl overflow-hidden relative border border-brand-outline-variant">
                    <img 
                      alt="Tomates cosechados prep" 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwHds0rSWK2xmisViobAmJGTAj8QJ39vw1mX3sZVU5rqqnD7dqMBNjYZ4lC32voBk4zEOcpsgj1cTJ1VsbRrP7g03hn1_rveM5VMXb9Q9WHTuhrXFi2nPX9wi1IChTwh2Z8hp1Ff6HlDcyqnsIVsoXASOF3KvZ8r4xxjAepJYCY8to2mWQOHMCCuqZz0f5elVjs0e_iiFYvZD8hRBjG67imrAWd2JFT5S1oNeRRLXhP8xvruOI7Z7WYuUqbsbiKYCSmLmFCuZNr6I"
                      referrerPolicy="no-referrer"
                    />
                    <button 
                      type="button"
                      onClick={() => setPhotoAdded(false)}
                      className="absolute top-2 right-2 w-6 h-6 bg-white/90 rounded-full flex items-center justify-center text-brand-error hover:bg-white shadow"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Category selection chips strictly matching */}
            <div>
              <label className="block font-sans text-xs font-bold text-brand-on-surface mb-2">Categoría</label>
              <div className="flex flex-wrap gap-2">
                {['Vegetales', 'Frutas', 'Granos', 'Tubérculos'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 rounded-full font-heading text-xs font-bold border transition-colors ${
                      category === cat
                        ? 'bg-primary-sage-container text-white border-transparent'
                        : 'bg-white text-brand-on-surface border-brand-outline-variant hover:bg-brand-low'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs layout strictly constructed */}
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block font-sans text-xs font-bold text-brand-on-surface-variant mb-1">
                  Título de la oferta
                </label>
                <input 
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej. Tomate Perita Primera Calidad"
                  className="w-full bg-brand-low border-b-2 border-brand-outline-variant text-brand-on-surface font-sans text-sm px-4 py-3 rounded-t-lg focus:border-primary-sage focus:ring-0 outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-bold text-brand-on-surface-variant mb-1">
                    Cantidad disponible
                  </label>
                  <div className="flex">
                    <input 
                      type="number"
                      required
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="0.00"
                      className="w-2/3 bg-brand-low border-b-2 border-brand-outline-variant text-brand-on-surface font-sans text-sm px-4 py-2.5 rounded-tl-lg focus:border-primary-sage focus:ring-0 outline-none transition-colors border-r border-brand-outline-variant/40"
                    />
                    <select 
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-1/3 bg-brand-low border-b-2 border-brand-outline-variant focus:border-primary-sage focus:ring-0 rounded-tr-lg px-2 text-brand-on-surface font-sans text-xs outline-none"
                    >
                      <option value="kg">kg</option>
                      <option value="ton">ton</option>
                      <option value="cajas">cajas</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold text-brand-on-surface-variant mb-1">
                    Precio unitario (₡)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-on-surface-variant font-sans text-sm font-semibold">₡</span>
                    <input 
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-brand-low border-b-2 border-brand-outline-variant text-brand-on-surface font-sans text-sm pl-8 pr-4 py-2.5 rounded-t-lg focus:border-primary-sage focus:ring-0 outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Stepper continue */}
            <div className="flex justify-end pt-4 border-t border-brand-low">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-6 py-2.5 rounded-full bg-secondary-terracotta text-white font-heading text-xs font-bold hover:bg-on-secondary-fixed-variant transition-colors flex items-center gap-1.5"
              >
                <span>Siguiente: Ubicación</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: UBICACIÓN Y ESTADO */}
        {step === 2 && (
          <div className="space-y-6">
            <h3 className="font-heading text-lg font-bold text-brand-on-surface">Ubicación y Estado</h3>
            
            {/* Crop condition radio cards */}
            <div>
              <label className="block font-sans text-xs font-bold text-brand-on-surface mb-2">Estado de la mercancía</label>
              <div className="grid grid-cols-2 gap-4">
                <div 
                  onClick={() => setState('campo')}
                  className={`p-4 rounded-xl border cursor-pointer flex flex-col items-center gap-2 text-center transition-all ${
                    state === 'campo'
                      ? 'border-primary-sage bg-primary-sage-fixed/15 text-primary-sage'
                      : 'border-brand-outline-variant bg-white hover:bg-brand-low'
                  }`}
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" className="shrink-0 text-inherit">
                    <path d="M12 2L2 22h20L12 2z" />
                  </svg>
                  <span className="font-heading text-xs font-bold text-brand-on-surface">En campo</span>
                  <span className="font-sans text-[10px] text-brand-on-surface-variant">Por cosechar próximamente</span>
                </div>

                <div 
                  onClick={() => setState('almacen')}
                  className={`p-4 rounded-xl border cursor-pointer flex flex-col items-center gap-2 text-center transition-all ${
                    state === 'almacen'
                      ? 'border-primary-sage bg-primary-sage-fixed/15 text-primary-sage'
                      : 'border-brand-outline-variant bg-white hover:bg-brand-low'
                  }`}
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" className="shrink-0 text-inherit">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18" />
                  </svg>
                  <span className="font-heading text-xs font-bold text-brand-on-surface">En almacén</span>
                  <span className="font-sans text-[10px] text-brand-on-surface-variant">Listo para recolección en acopio</span>
                </div>
              </div>
            </div>

            {/* Static map representation styled exactly */}
            <div>
              <label className="block font-sans text-xs font-bold text-brand-on-surface mb-2">Punto exacto de recolección</label>
              <div className="h-44 w-full bg-brand-container rounded-xl overflow-hidden relative border border-brand-outline-variant">
                <img 
                  alt="Static Map of pick-up location in Cartago" 
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRvet0T4YjqOV0GeGYfQr847uPX0aeI-Z7wFRl62oSbduMH1vDoXKhH5Z2YeAKsvJ0cVvEOFVk8QBeaA7rqiOdGrSwAmTRpNKEnD8xlq_yHSgNcVRVpI5wYbfQuP9muHN5N3ULdXN5N1Rm_oAB1VjJmeJo55ki8Qyke2HnZeuwRHxd-PUJshvOkilYK8qjmkTGxYoyHGfVUtghsSvzTuDjjh-Y4Xj55OGW-bNMA3w9eC5WN1WmPPGK38Rc8P7I2bLOrziZo7P3lC8"
                  referrerPolicy="no-referrer"
                />
                {/* Red Pin placed in center strictly */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <MapPin className="w-8 h-8 text-secondary-terracotta drop-shadow-md fill-secondary-terracotta" />
                </div>
                
                <button 
                  type="button"
                  onClick={() => alert('Coordenadas de finca sincronizadas por geolocalización.')}
                  className="absolute bottom-3 right-3 bg-white text-brand-on-surface px-3 py-1.5 rounded-lg border border-brand-outline-variant shadow-sm font-heading text-[10px] font-bold flex items-center gap-1 hover:bg-brand-low transition-colors"
                >
                  <Map className="w-4 h-4 text-primary-sage" />
                  <span>Mi ubicación</span>
                </button>
              </div>
              
              <p className="mt-2 font-sans text-[10px] text-brand-on-surface-variant flex items-center gap-1.5 opacity-80">
                <Info className="w-3.5 h-3.5 shrink-0" />
                <span>Mueve el mapa para ajustar la geocerca de carga en finca.</span>
              </p>
            </div>

            {/* Stepper buttons */}
            <div className="flex justify-between pt-4 border-t border-brand-low">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-full border border-brand-outline text-brand-on-surface font-heading text-xs font-bold hover:bg-brand-low transition-colors"
              >
                Atrás
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-6 py-2.5 rounded-full bg-secondary-terracotta text-white font-heading text-xs font-bold hover:bg-on-secondary-fixed-variant transition-colors flex items-center gap-1.5"
              >
                <span>Siguiente: Condiciones</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CONDICIONES DE VENTA */}
        {step === 3 && (
          <div className="space-y-6">
            <h3 className="font-heading text-lg font-bold text-brand-on-surface">Condiciones de Venta</h3>
            
            {/* Gavel auction toggle switch nicely formatted */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-brand-low border border-brand-outline-variant">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-sage-fixed text-primary-sage flex items-center justify-center shrink-0">
                  <Gavel className="w-5 h-5 text-inherit" />
                </div>
                <div>
                  <span className="block font-heading text-xs font-bold text-brand-on-surface">Habilitar Subasta Directa</span>
                  <span className="block font-sans text-[10px] text-brand-on-surface-variant">Permite a múltiples compradores corporativos pujar</span>
                </div>
              </div>

              {/* Sub-Switch button */}
              <button
                type="button"
                onClick={() => setAuctionEnabled(!auctionEnabled)}
                className={`w-12 h-6 rounded-full transition-colors relative flex items-center shrink-0 ${
                  auctionEnabled ? 'bg-primary-sage' : 'bg-brand-outline-variant'
                }`}
              >
                <motion.div 
                  className="w-5 h-5 bg-white rounded-full shadow absolute left-[2px]"
                  animate={{ x: auctionEnabled ? 24 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
            </div>

            {/* Stepper buttons and publish action */}
            <div className="flex justify-between pt-4 border-t border-brand-low">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-full border border-brand-outline text-brand-on-surface font-heading text-xs font-bold hover:bg-brand-low transition-colors"
              >
                Atrás
              </button>
              
              <button
                type="button"
                onClick={handlePublish}
                className="px-8 py-3 rounded-full bg-primary-sage text-white font-heading text-xs font-bold hover:bg-primary-sage-container transition-colors shadow flex items-center gap-1.5 uppercase tracking-wider"
              >
                <span>Siguiente y Publicar</span>
                <span className="material-symbols-outlined text-[16px]">check</span>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
