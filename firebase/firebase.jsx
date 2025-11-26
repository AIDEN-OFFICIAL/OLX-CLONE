// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC4ArlHI4o9XWsshdg7xnOOl66N4uGToRE",
  authDomain: "olx-clone-86ea1.firebaseapp.com",
  projectId: "olx-clone-86ea1",
  storageBucket: "olx-clone-86ea1.firebasestorage.app",
  messagingSenderId: "65264108223",
  appId: "1:65264108223:web:b9a8defa0389136301fc0a"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider()
const db = getFirestore(app);
export { auth, googleProvider, db};