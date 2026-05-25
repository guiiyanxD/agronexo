import React, { useState } from 'react';
import { LOGISTIC_SERVICE_PROVIDERS } from '../mockData';
import { CheckCircle, Route, Star, Landmark, HelpCircle, ArrowRight, ArrowLeftRight, Check, Sparkles } from 'lucide-react';

interface MatchLogisticoProps {
  onBackToDashboard: () => void;
  onPublishLogisticAd: () => void; // Link to Screen 8
}

export const MatchLogistico: React.FC<MatchLogisticoProps> = ({ 
  onBackToDashboard,
  onPublishLogisticAd
}) => {
  const [requestedId, setRequestedId] = useState<string | null>(null);

  const handleRequestQuote = (id: string, name: string) => {
    setRequestedId(id);
    setTimeout(() => {
      alert(`¡Solicitud enviada a ${name}! El transportista se pondrá en contacto contigo en breve para coordinar el despacho.`);
      setRequestedId(null);
    }, 1000);
  };

  return (
    <div className="w-full">
      {/* Transactional Screen Header: Success and Purchase Record */}
      <section className="bg-white border border-brand-highest rounded-2xl p-8 mb-10 flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden">
        {/* Subtle decorative background plant leaves blurred */}
        <div className="absolute top-[-30px] right-[-30px] w-32 h-32 bg-primary-sage-fixed/15 rounded-full blur-2xl pointer-events-none"></div>

        <div className="mb-4">
          <CheckCircle className="w-20 h-20 text-primary-sage stroke-[1.5]" />
        </div>
        
        <h1 className="font-heading text-3xl font-extrabold text-brand-on-surface mb-2">
          ¡Compra Exitosa!
        </h1>
        <p className="font-sans text-base text-brand-on-surface-variant max-w-2xl leading-relaxed mb-6">
          Tu transacción por <strong className="text-brand-on-surface">500kg de Tomate Roma</strong> ha sido confirmada. El vendedor está preparando tu pedido para despacho en <span className="font-semibold text-primary-sage">Cartago</span>.
        </p>

        <div className="flex gap-3">
          <button 
            type="button"
            onClick={() => alert('Descargando PDF del recibo B2B...')}
            className="bg-brand-low hover:bg-brand-highest text-brand-on-surface hover:text-brand-on-surface-variant px-5 py-2.5 rounded-lg font-heading text-xs font-bold transition-all border border-brand-outline-variant"
          >
            Ver Recibo
          </button>
        </div>
      </section>

      {/* Logistics classified ads Matching section strictly matching screenshots */}
      <section className="mb-12">
        <div className="mb-8">
          <h2 className="font-heading text-xl font-bold text-brand-on-surface mb-2">
            ¿Necesitas transporte para tu carga?
          </h2>
          
          <div className="inline-flex flex-wrap items-center gap-2 bg-primary-sage-fixed/30 border border-primary-sage-fixed p-3 rounded-xl">
            <Route className="w-4 h-4 text-primary-sage shrink-0" />
            <p className="font-sans text-xs text-brand-on-surface-variant">
              Resultados de fletes recomendados para la ruta: <strong className="text-primary-sage">Cartago → San José</strong> (Carga estimada: 500kg)
            </p>
          </div>
        </div>

        {/* Transport list grid (Bento style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOGISTIC_SERVICE_PROVIDERS.map((provider) => (
            <article 
              key={provider.id}
              className="bg-brand-lowest rounded-2xl border border-brand-outline-variant/60 overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              {/* Truck Photo Container with Rating overlay */}
              <div className="h-44 w-full relative bg-brand-container">
                <img 
                  alt={provider.provider} 
                  className="w-full h-full object-cover" 
                  src={provider.image}
                  referrerPolicy="no-referrer"
                />
                
                {/* Rating score matching strictly */}
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-lg flex items-center gap-1 shadow border border-brand-highest">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="font-heading text-xs font-extrabold text-brand-on-surface">{provider.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Provider details */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-heading text-lg font-bold text-brand-on-surface leading-tight">
                      {provider.provider}
                    </h3>
                    {provider.verified && (
                      <span className="font-heading text-[9px] uppercase tracking-wider text-primary-sage bg-primary-sage-fixed px-2 py-0.5 rounded-full font-black">
                        Verificado
                      </span>
                    )}
                  </div>

                  <ul className="space-y-2 mb-6 font-sans text-xs text-brand-on-surface-variant">
                    <li className="flex items-center gap-2">
                      <span className="font-semibold text-brand-on-surface w-24">Capacidad:</span>
                      <span>{provider.capacity}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="font-semibold text-brand-on-surface w-24">Ruta Frecuente:</span>
                      <span>{provider.route}</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="font-semibold text-brand-on-surface w-24">Tarifa Estimada:</span>
                      <span className="text-secondary-terracotta font-semibold">₡{provider.baseRate.toLocaleString()}</span>
                    </li>
                  </ul>
                </div>

                <button 
                  type="button"
                  disabled={requestedId === provider.id}
                  onClick={() => handleRequestQuote(provider.id, provider.provider)}
                  className="w-full bg-secondary-terracotta hover:bg-amber-900 text-white py-3 rounded-xl font-heading text-xs font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-wider shadow-sm active:scale-98"
                >
                  {requestedId === provider.id ? (
                    <span>Enviando flete...</span>
                  ) : (
                    <>
                      <span>Solicitar Cotización</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Global Action Footer linking with custom ads creation to complete navigation flow */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-brand-outline-variant/40 pt-8 max-w-4xl mx-auto">
          <button 
            onClick={onPublishLogisticAd}
            className="flex items-center gap-2 text-secondary-terracotta hover:text-amber-950 font-heading text-xs font-bold transition-all px-4 py-2 bg-brand-low rounded-lg border border-brand-outline-variant/80 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-inherit" />
            <span>¿Eres transportista? Publicar mi flete</span>
          </button>

          <button 
            onClick={onBackToDashboard}
            className="flex items-center gap-2 text-primary-sage hover:text-primary-sage-container font-heading text-xs font-bold px-5 py-2.5 rounded-lg border border-primary-sage hover:bg-primary-sage-fixed/15 transition-all"
          >
            <span>Volver al Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
