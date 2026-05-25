import { Product, LogisticService, Bid } from './types';

export const OPPORTUNITIES: Product[] = [
  {
    id: 'opp1',
    title: 'Papa Blanca Lavada',
    category: 'Tubérculos',
    location: 'Cartago',
    distance: 15,
    volume: 'Mínimo 500 kg',
    price: 450,
    unit: 'kg',
    tag: 'Oferta',
    description: 'Cosecha reciente, ideal para procesamiento industrial o venta minorista. Excelente calidad.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpaaFQCKLWNhF8yu-xwAH54MRSBIaSIoNpvQUlclyI1A8B1opdFmNX9QQscQ7D1bJe0MZma2QXa1g2EUyEdmB0gc5-GkEiCGF7ET3QG5dgZU0lsW01tPYNL4MZNE6FT_qfylgFkZjngc8tAD05EBIyUJacTvd4phPG7HjxCkBqtaovzQacyCkH8TZ4D1JGZ_HWNFbibt7tQrUg9yACHKSPy3a5Aar5YnokKZbsjXXlLbYTkT6ZJFAQ9W4j4ZYgHfSo1n_51L9q5Gc',
    verified: true
  },
  {
    id: 'opp2',
    title: 'Zanahoria Primera',
    category: 'Vegetales',
    location: 'Oreamuno',
    distance: 22,
    volume: 'Mínimo 300 kg',
    price: 320,
    unit: 'kg',
    tag: 'Stock Limitado',
    description: 'Zanahoria fresca, limpia y clasificada por tamaño. Excelente para supermercados e intermediarios.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1pYUAGSBrVWhM98GAXJwMp8fsXIwnzj-3w8n2Zbhx1PGsfrF-24LvwzdR1fvJxx4ZVp1A0DaIHV4YloYryqzVBWtwdbSUF5VQhVkkglK0kEp42M3NLbs7vbvTFAwQwhB_YzLb5znYUcJkcUOremoDCypx40b4WBesZ-Nog8UTOEN1YYpj6MALN_PsohVZ6GMhiEqAlBZJy9qJt1AIVidyQo00ri5zjMRdNBo9WMHJBNKSQ9ThT_4rWp3eQ0YWEejw7gAJMt78Y9Y',
    verified: false
  },
  {
    id: 'opp3',
    title: 'Brócoli Premium',
    category: 'Vegetales',
    location: 'Tierra Blanca',
    distance: 30,
    volume: 'Por unidad',
    price: 600,
    unit: 'unidad',
    tag: 'Calidad Exportación',
    description: 'Cabezas de brócoli compactas y verde intenso. Cosechadas a mano bajo los más altos estándares.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBB1idKUENdEE02D79-6Im0K7QdT0YdbG3QTQZYQejlTRahRtoalMosVYQRbq3asAOK5gU5JJ3IeDc5RTh5hm3hrgx5zHwpyCPSl8wsw8vbU_6Bp5CIIX4Qq1NCPa3_rrACdYW3AJFZZb-fB0DIwrkE68xb0ohH3zOfA0EvcujkUof0yrUmDq5URzCFBA6aURTbwdtSON7by53MXRJkI0kO9z-k5Yf9yphVXYJWBYd-6uzL1TYhr9IwfK-Q-7sOGAYVEjMcq0lF-hI',
    verified: true
  }
];

export const CATALOG: Product[] = [
  {
    id: 'cat1',
    title: 'Zanahoria Primera Calidad',
    category: 'Vegetales',
    location: 'Cartago',
    distance: 12,
    volume: '50 quintales',
    price: 18000,
    unit: 'qq',
    tag: 'En campo',
    description: 'Zanahoria fresca cosechada al momento del pedido. Ideal para mercados mayoristas.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChBZKYiwLBRKS6y0IL8Myv_gnj9h6MsEWI_pSLq7WjWZcLB7dZs3VpVjcffmJcDfwyk2W990HB1JUICm22QhHppwB4IaSV1szsMswVHQaL-YWe-9by-zY-gDOebqnRgwNR_4tBs4CsGt5WIB8XT_3riZs9iHb5FQ2FMo44HJuEeaRT53wj3xSBw4bubTmYzVJNKvH8jQ_EgOshCgywuyV-5bYI45R5FF8J0UWI4cXezTS3Jjjfd_UQK424YOsit6tbq1Kq6Nz71ag',
    verified: true
  },
  {
    id: 'cat2',
    title: 'Papa Blanca (Lavada)',
    category: 'Tubérculos',
    location: 'Zarcero',
    distance: 45,
    volume: '120 quintales',
    price: 22500,
    unit: 'qq',
    tag: 'En almacén',
    description: 'Papa de altura de primera calidad, lista para cargar en centro de acopio.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6Kjz2FqQBcBY7D1WY_yg9hEp-8Gc7WJ0ftm9MNwYuzib2ab4XPcJOkekFS-RjJVhte9njeSusQZsvvuXTEDpb7MGx0v35TAW3Lfg1d2w_0r2ttprxRdhAS5vbzsqvlTuFbokV4X-uLkuw7WffZhz7x-PW_tn_iLp6q7pFKb4Mqm6gNCBBipCa576M71xCSBXe-yM9CphdnyD7xv344iuSJ75riGCXhtA7nBdGyxbKXr975nPZC3zxPQkSG0UERuJ0SdCnDQdl050',
    verified: true
  },
  {
    id: 'cat3',
    title: 'Tomate Chonto',
    category: 'Vegetales',
    location: 'Alajuela',
    distance: 28,
    volume: '30 cajas (20kg)',
    price: 12000,
    unit: 'caja',
    tag: 'Descuento',
    description: 'Tomates rojos firmes y de buen tamaño, empacados en cajas plásticas higiénicas.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPSBuNSI4Cj-tCWWhqmXvvzxc9zEXBZIAki6Xb4eg2BHIav1nJBev1wH4pb7ArufhjmAjFf_7begFjJtP3scYGlUYo3_mvK5Z9PtX3q2zsCuzCXG4aLoyxvHBhSQ98EZhNN3D3TbE7mZJXUT9vUeepDqu5tjDB--JW8_VzXrUSJoj26yMzBzrjeadDx1fXtY-qNDUHGXCoCtx8efUyM5pj8gh1x9Qc8qgBzgfkgwP6gR5GE17ajvVRN-yuPZ4Zws1ON8XqC67Shmw',
    verified: false
  }
];

export const LOGISTIC_SERVICE_PROVIDERS: LogisticService[] = [
  {
    id: 'log1',
    provider: 'Transportes Gómez',
    capacity: '1.5 Toneladas',
    route: 'Cartago - GAM',
    baseRate: 15000,
    rating: 4.9,
    verified: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDA6c50yhQvcSh299WkxWU00pj00FGhNqoDwc5YofCByaGHCrRlZMHdVwS4fcwDFmryabgQexpEvODliAg4Xn5vdejejIb06tO1fHiliXmlByaMbYnETxiRqgiCxH_JHUS7Uge25gOn7pWrNQFuEYQR4Eg-MnCulxHxbvPeX5y_yf55YLyWy66m9_1dzBiV9ttcblB7flLmeUDHpY9M2iJn0urb-nRRPEVu-0YDYoOLpudmUA-k0mG9NCMeRqyWCH7hFpoNpjug6MY'
  },
  {
    id: 'log2',
    provider: 'Logística AgroSur',
    capacity: '3 Toneladas',
    route: 'Nacional',
    baseRate: 18000,
    rating: 4.7,
    verified: false,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9Vhn8abmrjOs50bZ3VgTisb_nGxYZDbn5Tn4WMnNbvfb_wx5mTGYt1P0z1OB2EEUWfLhDn7eqWcEAsR1AcQnGrcmqK-NfibKxTSyi9nbpYmJ5JPG0HDtjvMmC5DHfCMpvs-q5-I3VeUGhyG_SF8I3BmYCl0ofD5BRZjk6kRonekfpqsOgXXQEijBWrJ9E6qX0Z-NOuCva6PN6N0gu4YLhqGjlfDBTkJL7lY_MRRgB-gkkQRiVdQIBp993WxFOMnefo2bnotJUhG4'
  },
  {
    id: 'log3',
    provider: 'Rutas Verdes Express',
    capacity: '800 kg',
    route: 'Cartago - San José Centro',
    baseRate: 12000,
    rating: 5.0,
    verified: true,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9OQSVdYZg4RMbn7fAqmcInrORH0Qvp7cZs321GYh2NCNlTrDqINdIFF_fVBFG_WWnOm2RjFsja6V0s8LOxRqaDfTyWnc3wFKwKY3ItxNlrIwYbV2d8eQbTcPIZTwT-d15U_-W_ejyj1cJxAhOLU0p9He-_QISIW_6hzzU_tazLgAvlkdIO0NCXqofBA1YYtAL1-ThuhHUgFPonPyFjLqoichIc1fGAOfdsobkkx7MxIeF9-1YP1HjeP6mBKLE3iBpwLTW5L_ruyY'
  }
];

export const INITIAL_BIDS: Bid[] = [
  { id: 'b1', buyer: 'Buyer ****84', time: 'Hace un momento', amount: 2850000 },
  { id: 'b2', buyer: 'Buyer ****21', time: 'Hace 2 minutos', amount: 2840000 },
  { id: 'b3', buyer: 'Buyer ****99', time: 'Hace 15 minutos', amount: 2800000 }
];
