import { initializeApp } from 'firebase/app';
import { doc, getFirestore, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

if (Object.values(firebaseConfig).some((value) => !value)) {
  throw new Error('Completa .env.local antes de ejecutar npm run seed.');
}

const products = [
  {
    id: 'croquetas-salmon',
    name: 'Croquetas premium de salmón',
    description: 'Alimento seco balanceado con salmón, omega 3 y vitaminas para perros adultos.',
    category: 'alimento',
    price: 649,
    stock: 18,
    image: '/products/croquetas-salmon.svg',
  },
  {
    id: 'alimento-humedo-pollo',
    name: 'Alimento húmedo de pollo',
    description: 'Receta húmeda con pollo y verduras, ideal para complementar la dieta diaria.',
    category: 'alimento',
    price: 89,
    stock: 42,
    image: '/products/alimento-humedo-pollo.svg',
  },
  {
    id: 'premios-horneados',
    name: 'Premios horneados naturales',
    description: 'Galletas crujientes horneadas con avena y manzana para recompensar a tu mascota.',
    category: 'alimento',
    price: 149,
    stock: 30,
    image: '/products/premios-horneados.svg',
  },
  {
    id: 'pelota-interactiva',
    name: 'Pelota interactiva resistente',
    description: 'Pelota de goma duradera que rebota de forma impredecible y estimula el juego.',
    category: 'juguetes',
    price: 199,
    stock: 25,
    image: '/products/pelota-interactiva.svg',
  },
  {
    id: 'peluche-suave',
    name: 'Peluche suave para compañía',
    description: 'Peluche ligero con sonido interno, pensado para abrazar, cargar y jugar.',
    category: 'juguetes',
    price: 249,
    stock: 16,
    image: '/products/peluche-suave.svg',
  },
  {
    id: 'cuerda-dental',
    name: 'Cuerda dental trenzada',
    description: 'Juguete de cuerda que ayuda a limpiar los dientes mientras tu perro juega.',
    category: 'juguetes',
    price: 129,
    stock: 34,
    image: '/products/cuerda-dental.svg',
  },
  {
    id: 'shampoo-piel-sensible',
    name: 'Shampoo para piel sensible',
    description: 'Limpieza suave con avena y aloe vera, sin fragancias agresivas.',
    category: 'cuidado',
    price: 219,
    stock: 22,
    image: '/products/shampoo-piel-sensible.svg',
  },
  {
    id: 'cepillo-desenredante',
    name: 'Cepillo desenredante',
    description: 'Cerdas flexibles para retirar pelo suelto y mantener el pelaje brillante.',
    category: 'cuidado',
    price: 179,
    stock: 20,
    image: '/products/cepillo-desenredante.svg',
  },
  {
    id: 'toallitas-hipoalergenicas',
    name: 'Toallitas hipoalergénicas',
    description: 'Paquete de 80 toallitas para limpiar patas y pelaje entre baños.',
    category: 'cuidado',
    price: 119,
    stock: 38,
    image: '/products/toallitas-hipoalergenicas.svg',
  },
];

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

for (const { id, ...product } of products) {
  await setDoc(doc(db, 'products', id), product, { merge: true });
  console.log(`Producto listo: ${product.name}`);
}

console.log(`Se cargaron ${products.length} productos en Firestore.`);
process.exit(0);
