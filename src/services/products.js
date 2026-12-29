import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { requireFirebase } from '../firebase';

export async function getProducts(categoryId) {
  const { db } = requireFirebase();
  const productsRef = collection(db, 'products');
  const productsQuery = categoryId
    ? query(productsRef, where('category', '==', categoryId))
    : productsRef;
  const snapshot = await getDocs(productsQuery);
  return snapshot.docs.map((productDoc) => ({ id: productDoc.id, ...productDoc.data() }));
}

export async function getProduct(id) {
  const { db } = requireFirebase();
  const snapshot = await getDoc(doc(db, 'products', id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
}
