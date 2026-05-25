import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sprout, ArrowRight, HelpCircle, Eye, EyeOff } from 'lucide-react';
import { UserState } from '../types';

interface LoginScreenProps {
  onLoginSuccess: (user: UserState) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [profileType, setProfileType] = useState<'productor' | 'comprador'>('comprador');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) {
      alert('Por favor ingrese su nombre y correo electrónico.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      onLoginSuccess({
        fullName,
        email,
        role: profileType,
        isLoggedIn: true
      });
      setIsSubmitting(false);
    }, 1200);
  };

  // Pre-fill button helper
  const handleDemoFill = (role: 'productor' | 'comprador') => {
    setProfileType(role);
    if (role === 'productor') {
      setFullName('Carlos Mendoza (Finca Los Nubes)');
      setEmail('carlos@losnubes.com');
    } else {
      setFullName('Supermercados El Agro S.A.');
      setEmail('compras@elagro.com');
    }
    setPassword('agro123456');
    setAgreed(true);
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-brand-bg text-brand-on-surface antialiased">
      {/* Left Column: Atmospheric Agriculture Representation (Desktop Only) */}
      <div className="hidden md:flex md:w-1/2 lg:w-3/5 bg-brand-high relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Finca Agrícola" 
            className="w-full h-full object-cover opacity-75 mix-blend-multiply"
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200"
            referrerPolicy="no-referrer"
          />
          {/* Earth-green gradient overlay for readability and tone */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary-sage/90 via-primary-sage/40 to-transparent"></div>
        </div>
        
        {/* Brand Anchor */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <span className="font-heading text-2xl font-extrabold text-white tracking-tight">AgroNexo</span>
        </div>
        
        {/* Value Proposition */}
        <div className="relative z-10 max-w-md pb-12 text-white">
          <h1 className="font-heading text-4xl font-bold tracking-tight mb-4">
            Conecta. Cultiva. Comercializa.
          </h1>
          <p className="font-sans text-white/80 text-lg leading-relaxed mb-6">
            El mercado B2B diseñado específicamente para el sector agrícola de Costa Rica, uniendo a productores con compradores corporativos sin fricciones.
          </p>
        </div>
      </div>

      {/* Right Column: Form Area */}
      <div className="w-full md:w-1/2 lg:w-2/5 flex flex-col justify-center px-6 md:px-12 lg:px-16 py-12 bg-white relative z-10 shadow-2xl">
        {/* Mobile Brand Header */}
        <div className="md:hidden flex items-center gap-2 mb-8 justify-center">
          <Sprout className="w-8 h-8 text-primary-sage" />
          <span className="font-heading text-2xl font-extrabold text-primary-sage tracking-tight">AgroNexo</span>
        </div>

        <div className="max-w-md w-full mx-auto">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-brand-outline-variant">
            <h2 className="font-heading text-2xl font-semibold text-brand-on-surface">Crear Cuenta / Login</h2>
            <button 
              type="button" 
              onClick={() => handleDemoFill(profileType)}
              className="text-xs font-semibold text-secondary-terracotta hover:underline"
            >
              Demo Auto-completar
            </button>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Segmented Control for Profile Type */}
            <div>
              <span className="block font-sans text-xs font-semibold text-brand-on-surface-variant mb-2">
                Tipo de Perfil
              </span>
              <div class="flex bg-brand-low p-1 rounded-xl border border-brand-outline-variant/50">
                <button
                  type="button"
                  onClick={() => setProfileType('productor')}
                  className={`flex-1 text-center py-2 px-3 rounded-lg font-heading text-xs font-bold transition-all ${
                    profileType === 'productor' 
                      ? 'bg-white text-primary-sage shadow-sm' 
                      : 'text-brand-on-surface-variant'
                  }`}
                >
                  Soy Productor
                </button>
                <button
                  type="button"
                  onClick={() => setProfileType('comprador')}
                  className={`flex-1 text-center py-2 px-3 rounded-lg font-heading text-xs font-bold transition-all ${
                    profileType === 'comprador' 
                      ? 'bg-white text-primary-sage shadow-sm' 
                      : 'text-brand-on-surface-variant'
                  }`}
                >
                  Soy Comprador
                </button>
              </div>
            </div>

            {/* Field: Full Name */}
            <div className="space-y-1">
              <label className="block font-sans text-xs font-semibold text-brand-on-surface-variant" htmlFor="fullName">
                Nombre Completo o Empresa
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={profileType === 'productor' ? 'Ej. Juan Pérez (Finca La Loma)' : 'Ej. Distribuidora del Norte S.A.'}
                className="w-full bg-brand-low border-b-2 border-brand-outline-variant text-brand-on-surface font-sans text-sm px-4 py-3 rounded-t-lg focus:border-primary-sage focus:ring-0 outline-none transition-colors"
              />
            </div>

            {/* Field: Email */}
            <div className="space-y-1">
              <label className="block font-sans text-xs font-semibold text-brand-on-surface-variant" htmlFor="email">
                Correo Electrónico
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
                className="w-full bg-brand-low border-b-2 border-brand-outline-variant text-brand-on-surface font-sans text-sm px-4 py-3 rounded-t-lg focus:border-primary-sage focus:ring-0 outline-none transition-colors"
              />
            </div>

            {/* Field: Password */}
            <div className="space-y-1">
              <label className="block font-sans text-xs font-semibold text-brand-on-surface-variant" htmlFor="password">
                Contraseña
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-brand-low border-b-2 border-brand-outline-variant text-brand-on-surface font-sans text-sm px-4 py-3 rounded-t-lg pr-10 focus:border-primary-sage focus:ring-0 outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-on-surface-variant hover:text-primary-sage"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Agreement */}
            <div className="flex items-start gap-3 pt-1">
              <input
                id="terms"
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 rounded border-brand-outline-variant text-primary-sage focus:ring-primary-sage"
              />
              <label htmlFor="terms" className="font-sans text-xs text-brand-on-surface-variant leading-relaxed">
                Acepto los <span className="text-secondary-terracotta underline cursor-pointer">Términos de Servicio</span> y la <span className="text-secondary-terracotta underline cursor-pointer">Política de Privacidad</span> de AgroNexo Costa Rica.
              </label>
            </div>

            {/* Actions */}
            <div className="pt-2 space-y-3">
              <button
                type="submit"
                disabled={isSubmitting || !agreed}
                className={`w-full bg-primary-sage text-white font-sans text-sm font-semibold py-3 px-6 rounded-full shadow-md transition-all flex items-center justify-center gap-2 ${
                  !agreed || isSubmitting ? 'opacity-60 cursor-not-allowed' : 'hover:bg-primary-sage-container active:scale-[0.98]'
                }`}
              >
                {isSubmitting ? (
                  <span>Iniciando Sesión...</span>
                ) : (
                  <>
                    <span>Entrar como {profileType === 'productor' ? 'Productor' : 'Comprador'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <button
                type="button"
                className="w-full bg-white text-brand-on-surface-variant border border-brand-outline-variant font-sans text-xs py-3 px-6 rounded-full hover:bg-brand-low hover:text-brand-on-surface transition-colors flex justify-center items-center gap-2"
              >
                <HelpCircle className="w-4 h-4 text-brand-on-surface-variant" />
                <span>¿Necesitas ayuda? Contactar Soporte</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
