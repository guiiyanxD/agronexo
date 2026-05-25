import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, UserState, Product } from './types';
import { SplashScreen } from './components/SplashScreen';
import { LoginScreen } from './components/LoginScreen';
import { DashboardComprador } from './components/DashboardComprador';
import { DashboardProductor } from './components/DashboardProductor';
import { MarketplaceCatalogo } from './components/MarketplaceCatalogo';
import { SubastaPuja } from './components/SubastaPuja';
import { ResumenCompra } from './components/ResumenCompra';
import { MatchLogistico } from './components/MatchLogistico';
import { NuevoAnuncio } from './components/NuevoAnuncio';
import { CrearOferta } from './components/CrearOferta';
import { 
  Sprout, Store, Gavel, User, LayoutGrid, Search, 
  MapPin, Settings, Server, Wrench, Menu, X, ArrowRight
} from 'lucide-react';

export default function App() {
  // Screens navigation state
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  
  // Simulated User status
  const [user, setUser] = useState<UserState>({
    fullName: 'Carlos Mendoza',
    email: 'contacto@agronexo.com',
    role: 'comprador',
    isLoggedIn: false
  });

  // Selected transactional product
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);
  
  // Developer/Prototype Settings drawer toggle
  const [showDevPanel, setShowDevPanel] = useState<boolean>(true);

  // Transition controller
  const navigateTo = (screenName: Screen, productSelected?: Product) => {
    if (productSelected) {
      setSelectedProduct(productSelected);
    }
    setCurrentScreen(screenName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (loggedInUser: UserState) => {
    setUser(loggedInUser);
    if (loggedInUser.role === 'productor') {
      navigateTo('dashboard-productor');
    } else {
      navigateTo('dashboard-comprador');
    }
  };

  const handleAddCustomProduct = (newProduct: Product) => {
    // Navigate back to producer dashboard upon publishing
    if (user.role === 'productor') {
      navigateTo('dashboard-productor');
    } else {
      navigateTo('dashboard-comprador');
    }
  };

  // Human-readable labels for the screen links inside Developer drawer
  const screenLabels: { value: Screen; label: string }[] = [
    { value: 'splash', label: '1. Splash Screen' },
    { value: 'login', label: '10. Login / Auto-Registro' },
    { value: 'dashboard-comprador', label: '2. Dashboard Comprador' },
    { value: 'dashboard-productor', label: '3. Dashboard Vendedor' },
    { value: 'marketplace-catalogo', label: '4. Catálogo Marketplace' },
    { value: 'subasta-puja', label: '5. Subasta y Puja' },
    { value: 'resumen-compra', label: '6. Resumen de Compra' },
    { value: 'match-logistico', label: '7. Match Logístico (Éxito)' },
    { value: 'nuevo-anuncio', label: '8. Nuevo Anuncio Transporte' },
    { value: 'crear-oferta', label: '9. Crear Oferta' }
  ];

  return (
    <div className="relative min-h-screen flex flex-col font-sans bg-brand-bg text-brand-on-surface">
      
      {/* Persisted Prototype Assistant Navigation Drawer */}
      <div className="fixed top-20 right-4 z-40">
        {!showDevPanel ? (
          <button 
            onClick={() => setShowDevPanel(true)}
            className="bg-primary-sage text-white p-3 rounded-xl shadow-xl border border-white/20 hover:bg-primary-sage-container transition-all flex items-center gap-1.5 font-heading text-xs font-black z-50 animate-pulse cursor-pointer"
          >
            <Wrench className="w-4 h-4 shrink-0" />
            <span>Navegación Prototipo</span>
          </button>
        ) : (
          <div className="bg-[#e7e9e1] border border-brand-outline-variant/80 rounded-2xl shadow-2xl p-4 w-72 flex flex-col gap-3 relative overflow-hidden backdrop-blur-md">
            <div className="flex justify-between items-center border-b border-brand-outline-variant/60 pb-2">
              <div className="flex items-center gap-2 text-primary-sage">
                <Server className="w-4 h-4 text-inherit" />
                <span className="font-heading text-xs font-black uppercase tracking-wider">Flujo de Navegación</span>
              </div>
              <button 
                onClick={() => setShowDevPanel(false)}
                className="text-brand-on-surface-variant hover:text-brand-on-surface p-1 rounded hover:bg-brand-low"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <p className="font-sans text-[10px] text-brand-on-surface-variant leading-relaxed">
              Selecciona cualquier pantalla para visualizar de forma directa e inmediata, o completa los flujos interactivos haciendo clic en los botones de cotizar, contactar o publicar.
            </p>

            <div className="flex flex-col gap-1 max-h-64 overflow-y-auto custom-scrollbar">
              {screenLabels.map((sc) => (
                <button
                  key={sc.value}
                  onClick={() => {
                    // Pre-fill mock product for checkout flow if users jump directly to purchase review
                    if (sc.value === 'resumen-compra' && !selectedProduct) {
                      setSelectedProduct({
                        id: 'cat1',
                        title: 'Tomate Hidropónico de Cartago',
                        category: 'Vegetales',
                        location: 'Cartago',
                        distance: 12,
                        volume: '500 kg',
                        price: 850,
                        unit: 'kg',
                        tag: 'En campo',
                        description: 'Excelente calidad hidropónica.',
                        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD-akhhEa0d1cH9u_42cWSKSBlvrUsvwloLbikq2ZSYQIE_dOyk6mh19la1Fs2KmyWHK714SzDAQiOye33wyvyABm_qfmDRoFhWApsIwC93s8b9HUssFms9reiF6WDIWL6Cd7GOIUsBahBr_ChkMqfjH22hyt-AfeuO_vktksLPxBuFIedNOTFmXGMpDtyi_RvOd8vArunyK5NpwbJbrU5X37-h-grQmuaR2unjg9qq0Sk9gXGZiTz6JI67o3YxeD9c6lZQRSkg_Q',
                        verified: true
                      });
                    }
                    navigateTo(sc.value);
                  }}
                  className={`text-left px-3 py-1.5 rounded-lg text-xs font-medium font-sans transition-all ${
                    currentScreen === sc.value
                      ? 'bg-primary-sage text-white font-extrabold shadow-sm'
                      : 'text-brand-on-surface-variant hover:bg-brand-low hover:text-brand-on-surface'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>

            {/* Quick Helper to reset simulation status */}
            <div className="flex justify-between items-center border-t border-brand-outline-variant/60 pt-2 mt-1">
              <span className="text-[10px] text-brand-on-surface/80">
                Rol actual: <strong className="text-primary-sage capitalize">{user.role}</strong>
              </span>
              <button
                onClick={() => {
                  setUser({ fullName: '', email: '', role: 'comprador', isLoggedIn: false });
                  navigateTo('splash');
                }}
                className="text-[9px] font-bold text-secondary-terracotta hover:underline uppercase"
              >
                Resetear Sesión
              </button>
            </div>
          </div>
        )}
      </div>

      {/* RENDER SPLASH AND LOGIN WITHOUT THE COMPAT/DASHBOARD NAV CHROMES */}
      {currentScreen === 'splash' ? (
        <SplashScreen onEnter={() => navigateTo('login')} />
      ) : currentScreen === 'login' ? (
        <LoginScreen onLoginSuccess={handleLoginSuccess} />
      ) : (
        /* STANDARD APP CHROMES (Persistent Header & Footers with clean responsive layout) */
        <div className="flex flex-col flex-1 min-h-screen">
          
          {/* Top AppBar matching screenshot exact design */}
          <header className="flex justify-between items-center px-4 md:px-12 h-16 w-full z-30 bg-white shadow-sm sticky top-0">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigateTo(user.role === 'productor' ? 'dashboard-productor' : 'dashboard-comprador')}
                className="flex items-center justify-center p-2 text-primary-sage hover:bg-brand-low rounded-full transition-all focus:outline-none"
              >
                <Sprout className="w-6 h-6 text-inherit shrink-0" />
              </button>
              <h1 className="font-heading text-lg md:text-xl font-black tracking-tight text-primary-sage">
                AgroNexo
              </h1>
            </div>

            {/* Desktop Navigation Row strictly styled matching screen specs */}
            <nav className="hidden md:flex items-center gap-6 font-sans text-xs">
              <button 
                onClick={() => navigateTo('marketplace-catalogo')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-all font-bold ${
                  currentScreen === 'marketplace-catalogo' 
                    ? 'text-primary-sage bg-primary-sage-fixed/30' 
                    : 'text-brand-on-surface-variant hover:bg-brand-low'
                }`}
              >
                <Store className="w-4 h-4" />
                <span>Marketplace</span>
              </button>

              <button 
                onClick={() => navigateTo('subasta-puja')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-all font-bold ${
                  currentScreen === 'subasta-puja' 
                    ? 'text-primary-sage bg-primary-sage-fixed/30' 
                    : 'text-brand-on-surface-variant hover:bg-brand-low'
                }`}
              >
                <Gavel className="w-4 h-4" />
                <span>Subasta Geisha</span>
              </button>

              <button 
                onClick={() => navigateTo(user.role === 'productor' ? 'dashboard-productor' : 'dashboard-comprador')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-all font-bold ${
                  currentScreen === 'dashboard-comprador' || currentScreen === 'dashboard-productor'
                    ? 'text-primary-sage bg-primary-sage-fixed/30' 
                    : 'text-brand-on-surface-variant hover:bg-brand-low'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Mi Panel</span>
              </button>

              <button 
                onClick={() => navigateTo('login')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-all font-bold ${
                  currentScreen === 'login' 
                    ? 'text-primary-sage bg-primary-sage-fixed/30' 
                    : 'text-brand-on-surface-variant hover:bg-brand-low'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Cuenta ({user.role === 'productor' ? 'Productor' : 'Comprador'})</span>
              </button>
            </nav>

            <div className="flex items-center">
              <button 
                onClick={() => navigateTo('marketplace-catalogo')}
                className="text-brand-on-surface-variant hover:bg-brand-low p-2 rounded-full transition-colors flex items-center justify-center cursor-pointer"
              >
                <Search className="w-5 h-5 text-inherit" />
              </button>
            </div>
          </header>

          {/* MAIN PROTOTYPE CONTENT CANVAS */}
          <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 md:px-12 py-6 pb-28 md:pb-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.25 }}
                className="w-full"
              >
                {currentScreen === 'dashboard-comprador' && (
                  <DashboardComprador 
                    onSelectProduct={(p) => navigateTo('resumen-compra', p)}
                    onNavigateToCatalog={() => navigateTo('marketplace-catalogo')}
                    userName={user.fullName}
                  />
                )}

                {currentScreen === 'dashboard-productor' && (
                  <DashboardProductor 
                    onPublishClick={() => navigateTo('crear-oferta')}
                    onSelectAuction={() => navigateTo('subasta-puja')}
                    userName={user.fullName}
                  />
                )}

                {currentScreen === 'marketplace-catalogo' && (
                  <MarketplaceCatalogo 
                    onProductClick={(p) => navigateTo('resumen-compra', p)}
                  />
                )}

                {currentScreen === 'subasta-puja' && (
                  <SubastaPuja 
                    onBack={() => navigateTo(user.role === 'productor' ? 'dashboard-productor' : 'dashboard-comprador')}
                    onBidWon={() => navigateTo('match-logistico')}
                  />
                )}

                {currentScreen === 'resumen-compra' && (
                  <ResumenCompra 
                    product={selectedProduct}
                    onBack={() => navigateTo('marketplace-catalogo')}
                    onConfirm={() => navigateTo('match-logistico')}
                  />
                )}

                {currentScreen === 'match-logistico' && (
                  <MatchLogistico 
                    onBackToDashboard={() => navigateTo(user.role === 'productor' ? 'dashboard-productor' : 'dashboard-comprador')}
                    onPublishLogisticAd={() => navigateTo('nuevo-anuncio')}
                  />
                )}

                {currentScreen === 'nuevo-anuncio' && (
                  <NuevoAnuncio 
                    onBack={() => navigateTo('match-logistico')}
                    onPublishSuccess={() => navigateTo('match-logistico')}
                  />
                )}

                {currentScreen === 'crear-oferta' && (
                  <CrearOferta 
                    onBack={() => navigateTo('dashboard-productor')}
                    onPublishSuccess={handleAddCustomProduct}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Bottom Navigation Bar (Mobile Only - strictly styled with screenshot high contrast primary indicators) */}
          <nav className="fixed bottom-0 left-0 w-full z-30 flex justify-around items-center px-4 py-2 bg-white border-t border-brand-outline-variant md:hidden shadow-lg rounded-t-2xl pb-safe">
            <button 
              onClick={() => navigateTo('marketplace-catalogo')}
              className={`flex flex-col items-center justify-center px-4 py-1 rounded-2xl transition-all ${
                currentScreen === 'marketplace-catalogo' 
                  ? 'bg-primary-sage-fixed/40 text-primary-sage scale-105 font-bold' 
                  : 'text-brand-on-surface-variant hover:bg-brand-low'
              }`}
            >
              <Store className="w-5 h-5 text-inherit" />
              <span className="font-sans text-[10px] tracking-tight mt-1">Marketplace</span>
            </button>

            <button 
              onClick={() => navigateTo('subasta-puja')}
              className={`flex flex-col items-center justify-center px-4 py-1 rounded-2xl transition-all ${
                currentScreen === 'subasta-puja' 
                  ? 'bg-primary-sage-fixed/40 text-primary-sage scale-105 font-bold' 
                  : 'text-brand-on-surface-variant hover:bg-brand-low'
              }`}
            >
              <Gavel className="w-5 h-5 text-inherit" />
              <span className="font-sans text-[10px] tracking-tight mt-1">Ofertas/Bids</span>
            </button>

            <button 
              onClick={() => navigateTo(user.role === 'productor' ? 'dashboard-productor' : 'dashboard-comprador')}
              className={`flex flex-col items-center justify-center px-4 py-1 rounded-2xl transition-all ${
                currentScreen === 'dashboard-comprador' || currentScreen === 'dashboard-productor' 
                  ? 'bg-primary-sage-fixed/40 text-primary-sage scale-105 font-bold' 
                  : 'text-brand-on-surface-variant hover:bg-brand-low'
              }`}
            >
              <LayoutGrid className="w-5 h-5 text-inherit" />
              <span className="font-sans text-[10px] tracking-tight mt-1">Mi Panel</span>
            </button>

            <button 
              onClick={() => navigateTo('login')}
              className={`flex flex-col items-center justify-center px-4 py-1 rounded-2xl transition-all ${
                currentScreen === 'login' 
                  ? 'bg-primary-sage-fixed/40 text-primary-sage scale-105 font-bold' 
                  : 'text-brand-on-surface-variant hover:bg-brand-low'
              }`}
            >
              <User className="w-5 h-5 text-inherit" />
              <span className="font-sans text-[10px] tracking-tight mt-1">Perfil</span>
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}
