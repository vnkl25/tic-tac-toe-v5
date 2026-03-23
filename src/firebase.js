import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator  } from "firebase/firestore";
import { getStorage, connectStorageEmulator } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCfWhUAltr--vR1bZ5YP9rWGEUx-Vafb40",
  authDomain: "tic-tac-toe-v5-d24e6.firebaseapp.com",
  projectId: "tic-tac-toe-v5-d24e6",
  storageBucket: "tic-tac-toe-v5-d24e6.firebasestorage.app",
  messagingSenderId: "817647667747",
  appId: "1:817647667747:web:c7c0f86ba0c1b69a3eff96"
};

const app = initializeApp(firebaseConfig);

// Auth 
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Firestore
const db = getFirestore(app);

// Storage
const storage = getStorage(app);

// Only connect to emulators when running locally
if (window.location.hostname === "localhost") {
  connectAuthEmulator(auth, "http://localhost:9099");
  connectFirestoreEmulator(db, "localhost", 8080);
  connectStorageEmulator(storage, "localhost", 9199);
}

export { auth, provider };
export  { db };
export { storage };
