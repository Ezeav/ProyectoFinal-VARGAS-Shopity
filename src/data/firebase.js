import { initializeApp } from "firebase/app";
import {
  collection,
  doc,
  getDocs,
  query,
  where,
  getDoc,
  addDoc,
  getFirestore,
} from "firebase/firestore";
import productos from "./productos.js";

const firebaseConfig = {
  apiKey: "AIzaSyAoEkVdJ-zMUHmJ_n07rpAdhUw6wLshBfY",
  authDomain: "mycloothingpage.firebaseapp.com",
  projectId: "mycloothingpage",
  storageBucket: "mycloothingpage.firebasestorage.app",
  messagingSenderId: "698687647201",
  appId: "1:698687647201:web:b9a634bb9bc8aa44f5b6a0",
  measurementId: "G-QEX0J1WLQ9",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export async function getProducts() {
  const producRef = collection(db, "productos");
  const productsSnapshot = await getDocs(producRef);
  const documents = productsSnapshot.docs;
  const dataDocs = documents.map((item) => {
    return { id: item.id, ...item.data() };
  });

  return dataDocs;
}

export async function getProductByID(itemId) {
  const docRef = doc(db, "productos", itemId);
  const docSnapshot = await getDoc(docRef);
  const docData = docSnapshot.data();
  docData.id = docSnapshot.id;
  return docData;
}

export async function getProductByCategory(itemCategoria) {
  const producRef = collection(db, "productos");
  const queryCategory = query(
    producRef,
    where("categoria", "==", itemCategoria)
  );
  const productsSnapshot = await getDocs(queryCategory);
  const documents = productsSnapshot.docs;
  const dataDocs = documents.map((item) => {
    return { id: item.id, ...item.data() };
  });

  return dataDocs;
}

export async function createOrder(orderData) {
  const ordersRef = collection(db, "orders");
  const newDoc = await addDoc(ordersRef, orderData);
  return newDoc;
}

export async function exportProductsData() {
  const productsRef = collection(db, "productos");
  for (let item of productos) {
    delete item.id;
    addDoc(productsRef, item);
    const docCreated = await addDoc(productsRef, item);
  }
}

export default app;
