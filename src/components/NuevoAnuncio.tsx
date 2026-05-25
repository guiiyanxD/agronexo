import React, { useState } from 'react';
import { ArrowLeft, Plus, Image as ImageIcon, MapPin, Truck, HelpCircle } from 'lucide-react';

interface NuevoAnuncioProps {
  onBack: () => void;
  onPublishSuccess: () => void;
}

export const NuevoAnuncio: React.FC<NuevoAnuncioProps> = ({ onBack, onPublishSuccess }) => {
  const [vehicleType, setVehicleType] = useState('Refrigerated Truck');
  const [capacity, setCapacity] = useState('4500');
  const [region, setRegion] = useState('Central Valley');
  const [rate, setRate] = useState('1200');
  const [notes, setNotes] = useState('');
  const [imgUploaded, setImgUploaded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!capacity || !rate) {
      alert('Por favor complete la capacidad de carga y la tarifa base.');
      return;
    }
    // Simulate publication
    alert('¡Anuncio de Transporte publicado exitosamente! Ahora aparecerás en el listado de Match Logístico para los agricultores que requieran fletes en esta ruta.');
    onPublishSuccess();
  };

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="mb-8 flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-brand-low rounded-full transition-colors text-brand-on-surface-variant flex items-center justify-center border border-brand-highest"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="font-heading text-2xl font-extrabold text-brand-on-surface">
            Publish Logistics Service
          </h2>
          <p className="font-sans text-xs text-brand-on-surface-variant mt-1">
            Provide details about your transport capabilities to connect with producers.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl pb-12">
        {/* Vehicle Image Upload */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-brand-highest">
          <h3 className="font-heading text-base font-bold text-brand-on-surface mb-3">Vehicle Photo</h3>
          <div 
            onClick={() => setImgUploaded(true)}
            className="border-2 border-dashed border-brand-outline-variant rounded-lg p-8 flex flex-col items-center justify-center bg-brand-low hover:bg-brand-container transition-colors cursor-pointer group"
          >
            {imgUploaded ? (
              <div className="flex flex-col items-center">
                <Truck className="w-12 h-12 text-primary-sage mb-2" />
                <span className="font-heading text-xs font-bold text-primary-sage">Camión Refrigerado - Cargado</span>
                <span className="font-sans text-[10px] text-brand-on-surface-variant">Click para cambiar imagen</span>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center">
                <span className="material-symbols-outlined text-4xl text-primary-sage mb-2 group-hover:scale-110 transition-transform">
                  add_photo_alternate
                </span>
                <span className="font-heading text-xs font-bold text-brand-on-surface-variant">Click to upload vehicle image</span>
                <span className="font-sans text-[10px] text-brand-on-surface-variant/70 mt-1">JPG, PNG up to 5MB</span>
              </div>
            )}
          </div>
        </section>

        {/* Specifications */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-brand-highest grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <h3 className="font-heading text-base font-bold text-brand-on-surface">Vehicle Specifications</h3>
          </div>
          
          <div className="flex flex-col">
            <label className="font-sans text-xs font-bold text-brand-on-surface-variant mb-2">Vehicle Type</label>
            <select 
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              className="bg-brand-low border-b-2 border-brand-outline-variant focus:border-primary-sage focus:ring-0 rounded-t-lg px-4 py-3 font-sans text-sm text-brand-on-surface outline-none appearance-none"
            >
              <option value="Refrigerated Truck">Refrigerated Truck (Camión Refrigerado)</option>
              <option value="Flatbed">Flatbed (Plataforma Abierta)</option>
              <option value="Panel Van">Panel Van (Cajón Cerrado Ligero)</option>
              <option value="Dry Van">Dry Van (Cajón Seco Grande)</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="font-sans text-xs font-bold text-brand-on-surface-variant mb-2">Load Capacity (kg)</label>
            <input 
              type="number"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              placeholder="e.g. 5000"
              className="bg-brand-low border-b-2 border-brand-outline-variant focus:border-primary-sage focus:ring-0 rounded-t-lg px-4 py-3 font-sans text-sm text-brand-on-surface outline-none"
            />
          </div>
        </section>

        {/* Coverage & Pricing */}
        <section className="bg-white p-6 rounded-xl shadow-sm border border-brand-highest space-y-4">
          <h3 className="font-heading text-base font-bold text-brand-on-surface">Coverage & Pricing</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className="font-sans text-xs font-bold text-brand-on-surface-variant mb-2">Primary Region</label>
              <select 
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="bg-brand-low border-b-2 border-brand-outline-variant focus:border-primary-sage focus:ring-0 rounded-t-lg px-4 py-3 font-sans text-sm text-brand-on-surface outline-none"
              >
                <option value="Central Valley">Central Valley (Valle Central)</option>
                <option value="Guanacaste">Guanacaste (Zona Norte)</option>
                <option value="Puntarenas">Puntarenas (Pacífico Central)</option>
                <option value="Limón">Limón (Atlántico)</option>
              </select>
            </div>

            <div className="flex flex-col">
              <label className="font-sans text-xs font-bold text-brand-on-surface-variant mb-2">Base Rate (per km)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-brand-on-surface-variant font-sans text-sm">₡</span>
                <input 
                  type="number"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-brand-low border-b-2 border-brand-outline-variant focus:border-primary-sage focus:ring-0 rounded-t-lg pl-8 pr-4 py-3 font-sans text-sm text-brand-on-surface outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <label className="font-sans text-xs font-bold text-brand-on-surface-variant mb-2">Additional Notes</label>
            <textarea 
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any special conditions, cargo-strap specs, or equipment available..."
              className="bg-brand-low border-b-2 border-brand-outline-variant focus:border-primary-sage focus:ring-0 rounded-t-lg px-4 py-3 font-sans text-sm text-brand-on-surface outline-none resize-none"
            ></textarea>
          </div>
        </section>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-3">
          <button 
            type="button"
            onClick={onBack}
            className="px-6 py-2.5 rounded-full font-heading text-xs font-bold text-brand-on-surface border border-brand-outline hover:bg-brand-low transition-colors"
          >
            Cancel
          </button>
          
          <button 
            type="submit"
            className="px-6 py-2.5 rounded-full font-heading text-xs font-bold bg-secondary-terracotta text-white hover:bg-amber-900 transition-colors shadow-sm"
          >
            Publish Ad
          </button>
        </div>
      </form>
    </div>
  );
};
