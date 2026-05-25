import React from 'react';
import { Product } from '../types';
import { ArrowLeft, CheckCircle, Calendar, Truck, ArrowRight, ShieldCheck } from 'lucide-react';

interface ResumenCompraProps {
  product?: Product;
  onBack: () => void;
  onConfirm: () => void;
}

export const ResumenCompra: React.FC<ResumenCompraProps> = ({ 
  product, 
  onBack, 
  onConfirm 
}) => {
  // Use product fallback matching screenshot
  const displayTitle = product?.title || 'Tomate Hidropónico Primera';
  const displayLocation = product?.location || 'Cartago';
  const displayPrice = product?.price || 850;
  const isCajas = product?.unit === 'caja';
  
  const quantity = 500; // 500kg
  const subtotal = displayPrice * (isCajas ? 25 : quantity);
  const logisticsFee = 45000;
  const total = subtotal + logisticsFee;

  return (
    <div className="w-full">
      {/* Page Content Layout */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-2 items-stretch">
        
        {/* Left Column: Product & Billing details */}
        <div className="flex flex-col gap-6">
          {/* Order Details Card */}
          <div className="bg-white rounded-xl p-6 border border-brand-highest shadow-sm">
            <h2 className="font-heading text-lg font-bold mb-4 text-brand-on-surface">
              Detalles del Producto
            </h2>
            
            <div className="flex items-start gap-4 mb-4 pb-4 border-b border-brand-low">
              <div className="w-20 h-20 rounded-lg bg-brand-container overflow-hidden shrink-0">
                <img 
                  alt="Tomates frescos" 
                  className="w-full h-full object-cover" 
                  src={
                    product?.image || 
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuAD-akhhEa0d1cH9u_42cWSKSBlvrUsvwloLbikq2ZSYQIE_dOyk6mh19la1Fs2KmyWHK714SzDAQiOye33wyvyABm_qfmDRoFhWApsIwC93s8b9HUssFms9reiF6WDIWL6Cd7GOIUsBahBr_ChkMqfjH22hyt-AfeuO_vktksLPxBuFIedNOTFmXGMpDtyi_RvOd8vArunyK5NpwbJbrU5X37-h-grQmuaR2unjg9qq0Sk9gXGZiTz6JI67o3YxeD9c6lZQRSkg_Q"
                  }
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-grow">
                <h3 className="font-heading text-base font-bold text-brand-on-surface leading-tight">
                  {displayTitle}
                </h3>
                <p className="font-sans text-xs text-brand-on-surface-variant mb-1">
                  Finca La Esperanza - {displayLocation}
                </p>
                <div className="flex items-center gap-1 text-primary-sage">
                  <ShieldCheck className="w-4 h-4 text-inherit" />
                  <span className="font-sans text-[10px] font-bold uppercase tracking-wider">Productor Verificado</span>
                </div>
              </div>
            </div>

            {/* Price breakdown lists */}
            <div className="flex flex-col gap-2 font-sans text-sm">
              <div className="flex justify-between items-center text-brand-on-surface-variant">
                <span>Cantidad</span>
                <span className="font-medium text-brand-on-surface">{isCajas ? '25 cajas' : `${quantity} kg`}</span>
              </div>
              <div className="flex justify-between items-center text-brand-on-surface-variant">
                <span>Precio por {isCajas ? 'caja' : 'kg'}</span>
                <span className="font-medium text-brand-on-surface">₡{displayPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-brand-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-medium text-brand-on-surface">₡{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-brand-on-surface-variant">
                <span>Logística (Flete)</span>
                <span className="font-medium text-brand-on-surface">₡{logisticsFee.toLocaleString()}</span>
              </div>
              
              <div className="mt-4 pt-3 border-t border-brand-outline-variant/40 flex justify-between items-center">
                <span className="font-heading text-base font-bold text-brand-on-surface">Total estimado</span>
                <span className="font-heading text-lg font-extrabold text-primary-sage-container">
                  ₡{total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Payment Method strictly custom */}
          <div className="bg-white rounded-xl p-6 border border-brand-highest shadow-sm">
            <h2 className="font-heading text-base font-bold mb-3 text-brand-on-surface">
              Método de Pago
            </h2>
            <div className="flex items-center gap-4 p-4 rounded-lg bg-brand-low border border-primary-sage">
              <div className="w-10 h-10 rounded-full bg-primary-sage-fixed text-primary-sage flex items-center justify-center shrink-0">
                <span className="font-sans font-black text-sm">₡</span>
              </div>
              <div className="flex-grow">
                <p className="font-heading text-xs font-bold text-brand-on-surface">
                  Transferencia Bancaria / SINPE Móvil
                </p>
                <p className="font-sans text-[10px] text-brand-on-surface-variant">
                  Garantía AgroNexo: Pago seguro a contra entrega.
                </p>
              </div>
              <CheckCircle className="w-5 h-5 text-primary-sage shrink-0 fill-primary-sage-fixed" />
            </div>
          </div>
        </div>

        {/* Right Column: Logistics & Map details */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-xl p-6 border border-brand-highest shadow-sm flex flex-col h-full">
            <h2 className="font-heading text-lg font-bold mb-4 text-brand-on-surface">
              Información de Entrega
            </h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-primary-sage mt-0.5 shrink-0" />
                <div>
                  <p className="font-heading text-xs font-bold text-brand-on-surface">Fecha Estimada</p>
                  <p className="font-sans text-xs text-brand-on-surface-variant">Jueves, 28 de Mayo - 08:00 AM</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-primary-sage mt-0.5 shrink-0" />
                <div>
                  <p className="font-heading text-xs font-bold text-brand-on-surface">Transporte Recomendado</p>
                  <p className="font-sans text-xs text-brand-on-surface-variant">Camión Refrigerado Ligero (Logística Coordinada)</p>
                </div>
              </div>
            </div>

            {/* Map Simulator with topographies strictly matching description */}
            <div className="flex-grow mt-2 relative rounded-xl overflow-hidden border border-brand-outline-variant bg-brand-low min-h-[220px]">
              <img 
                alt="Delivery transit map blueprint topography" 
                className="absolute inset-0 w-full h-full object-cover opacity-80"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWpDv8-XIZ6cUuBaGDeBUlx9BHvdjPdQAoL9SeYWEDONXEDcOVDgu_6wPv6z2nlgTTeIiOth1h-tmWua2-TszsM7Nb702q8FzloSByrTwyBbY37KxbtEAZV05rGAPN4eARCefOmDIetx2Xs1WOlSG3HLb6Zr09PrBikNLESh1I64_ipTzLN_ce1fMeLxqldTjxKjWe5Telznwsk9dMY7nRm8fJJD_FnJ6ito6NV_w7v1UYmLIseSc996XADQOUZcHNgwDPtP-ffGM"
                referrerPolicy="no-referrer"
              />
              
              {/* Dynamic Overlay routing locations strictly matching layout */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-lowest via-transparent to-transparent flex flex-col justify-end p-4">
                <div className="bg-white/90 backdrop-blur border border-brand-highest rounded-lg p-3 shadow-md max-w-xs">
                  <div className="flex items-center gap-1.5 text-xs">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary-sage shrink-0"></div>
                    <span className="font-sans text-brand-on-surface">
                      <strong>Origen:</strong> {displayLocation}
                    </span>
                  </div>
                  <div className="border-l-2 border-dashed border-brand-outline-variant/60 ml-1.25 my-1.5 h-4"></div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <div className="w-2.5 h-2.5 rounded-full bg-secondary-terracotta shrink-0"></div>
                    <span className="font-sans text-brand-on-surface">
                      <strong>Destino:</strong> San José, Bodega Central
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transactional sticky bottom bar */}
      <div className="max-w-4xl mx-auto mt-8 pt-6 border-t border-brand-outline-variant flex justify-end">
        <button 
          onClick={onConfirm}
          className="bg-primary-sage hover:bg-primary-sage-container text-white font-heading text-sm font-bold px-10 py-3.5 rounded-full transition-all flex items-center gap-2 shadow-md hover:shadow-lg active:scale-98 uppercase tracking-wider"
        >
          <span>Confirmar Compra</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
