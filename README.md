# Nala Pet Store

E-commerce construido con React, Vite, React Router, Firebase Authentication y Cloud Firestore para la entrega final de React de Coderhouse.

La aplicación permite:

- Ver productos obtenidos desde Cloud Firestore.
- Filtrar por las categorías `alimento`, `juguetes` y `cuidado`.
- Ver el detalle de cada producto y seleccionar cantidades sin superar el stock.
- Agregar, eliminar y vaciar productos del carrito mediante `CartContext`.
- Registrarse, iniciar sesión, mantener la sesión al recargar y cerrar sesión.
- Entrar al checkout con renderizado condicional según exista o no un usuario autenticado.
- Crear una orden en la colección `orders`, mostrar su ID y vaciar el carrito solo después de guardarla.
- Recargar rutas internas en Vercel gracias a `vercel.json`.

## 1. Crear el proyecto de Firebase

1. Entra a Firebase Console y crea un proyecto, por ejemplo `nala-pet-store`.
2. En **Authentication > Sign-in method**, habilita **Email/Password**.
3. En **Firestore Database**, crea la base de datos. Para cargar los productos con el script, inicia temporalmente en modo de prueba.
4. En **Configuración del proyecto > Tus apps**, agrega una app web.
5. Copia los valores de `firebaseConfig`.

## 2. Configurar variables locales

Copia `.env.example` como `.env.local` y completa:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

No subas `.env.local` a GitHub. Ya está incluido en `.gitignore`.

## 3. Instalar, cargar productos y probar

```bash
npm install
npm run seed
npm run dev
```

`npm run seed` crea o actualiza nueve documentos en la colección `products`. Puedes ejecutarlo otra vez sin duplicarlos porque cada producto usa un ID fijo.

Después de cargar los productos, copia el contenido de `firestore.rules` en **Firestore Database > Reglas** y publícalo. Esas reglas dejan leer productos, impiden modificarlos desde la app y solo permiten crear órdenes asociadas al usuario autenticado.

Recorrido local que debes probar:

1. Catálogo general.
2. Una categoría.
3. Detalle y cantidad máxima según stock.
4. Agregar al carrito.
5. Checkout sin sesión: debe pedir iniciar sesión sin perder el carrito.
6. Registro o inicio de sesión.
7. Checkout con sesión: debe mostrar el formulario de entrega.
8. Confirmar compra: debe mostrar el ID y vaciar el carrito.
9. Recargar la página: la sesión debe mantenerse.
10. Cerrar sesión.

Antes de desplegar:

```bash
npm run build
```

## 4. Subir a GitHub

Crea un repositorio vacío, por ejemplo `nala-pet-store`, y desde esta carpeta ejecuta:

```bash
git init
git add .
git commit -m "Entrega final e-commerce React"
git branch -M main
git remote add origin https://github.com/Lira14677/nala-pet-store.git
git push -u origin main
```

Verifica en GitHub que **no** aparezca `.env.local`.

## 5. Desplegar en Vercel

1. Entra a Vercel e importa el repositorio de GitHub.
2. Framework: **Vite**.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Antes de desplegar, agrega en **Environment Variables** las mismas seis variables `VITE_FIREBASE_*` de `.env.local`.
6. Despliega y copia la URL pública, por ejemplo `https://nala-pet-store.vercel.app`.

Si agregas o cambias variables después del primer despliegue, vuelve a desplegar desde **Deployments > Redeploy**.

## 6. Autorizar el dominio en Firebase

En Firebase Console ve a **Authentication > Settings > Authorized domains** y agrega el dominio de Vercel sin `https://`, por ejemplo:

```text
nala-pet-store.vercel.app
```

## 7. Verificación final en producción

Desde la URL pública, no desde localhost, comprueba:

- [ ] La página inicial carga sin pantalla en blanco.
- [ ] Los productos vienen de Firestore.
- [ ] Las tres categorías filtran correctamente.
- [ ] El detalle abre desde `/item/:id` y sobrevive una recarga.
- [ ] No puedes seleccionar más que el stock disponible.
- [ ] El carrito calcula cantidades y total.
- [ ] Puedes eliminar un producto y vaciar el carrito.
- [ ] Registro, inicio de sesión, persistencia y cierre de sesión funcionan.
- [ ] Checkout sin sesión muestra el login y conserva el carrito.
- [ ] Checkout con sesión muestra el formulario de entrega.
- [ ] La compra crea un documento en `orders` y muestra su ID.
- [ ] El carrito se vacía solo después de crear la orden.
- [ ] `/cart`, `/checkout` y una ruta de detalle funcionan al recargar.
- [ ] La interfaz se ve bien en móvil.
- [ ] La consola del navegador no muestra errores durante el recorrido normal.

Entrega únicamente la URL pública de Vercel en Coderhouse.

## Estructura principal

```text
src/
  components/   Navbar, CartWidget, ItemListContainer, Item, ItemCount
  context/      AuthContext y CartContext
  pages/        Detalle, carrito, autenticación, checkout y 404
  services/     Consultas a productos y creación de órdenes
  firebase.js   Configuración desde variables de entorno
scripts/
  seed-products.mjs
```

## Cómo explicarlo

- `ItemListContainer` consulta Firestore y maneja carga, error y lista vacía.
- `ItemDetailContainer` obtiene un documento por ID y controla el stock disponible restando lo que ya está en el carrito.
- `CartContext` centraliza productos, cantidades y totales; también persiste el carrito en `localStorage`.
- `AuthContext` escucha `onAuthStateChanged`, por eso la sesión se mantiene al recargar.
- `CheckoutPage` usa renderizado condicional: sin usuario muestra login; con usuario muestra el formulario.
- `createOrder` guarda usuario, comprador, productos, cantidades, precios, total y fecha con `serverTimestamp()`.
- `vercel.json` reescribe las rutas internas a `index.html`, para que React Router funcione al recargar en producción.
