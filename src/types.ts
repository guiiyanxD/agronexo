export type Screen =
  | 'splash'
  | 'login'
  | 'dashboard-comprador'
  | 'dashboard-productor'
  | 'marketplace-catalogo'
  | 'subasta-puja'
  | 'resumen-compra'
  | 'match-logistico'
  | 'nuevo-anuncio'
  | 'crear-oferta';

export interface Product {
  id: string;
  title: string;
  category: 'Vegetales' | 'Frutas' | 'Granos' | 'Tubérculos';
  location: string;
  distance: number;
  volume: string;
  price: number;
  unit: string;
  image: string;
  tag?: string;
  description: string;
  verified?: boolean;
}

export interface Bid {
  id: string;
  buyer: string;
  time: string;
  amount: number;
}

export interface LogisticService {
  id: string;
  provider: string;
  capacity: string;
  route: string;
  baseRate: number;
  rating: number;
  verified?: boolean;
  image: string;
}

export interface UserState {
  fullName: string;
  email: string;
  role: 'productor' | 'comprador';
  isLoggedIn: boolean;
}
