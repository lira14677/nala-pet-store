import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { requireFirebase } from '../firebase';

export async function createOrder({ user, buyer, cart, total }) {
  const { db } = requireFirebase();
  const order = {
    userId: user.uid,
    userEmail: user.email,
    buyer,
    items: cart.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      subtotal: item.price * item.quantity,
    })),
    total,
    status: 'created',
    createdAt: serverTimestamp(),
  };
  const reference = await addDoc(collection(db, 'orders'), order);
  return reference.id;
}
