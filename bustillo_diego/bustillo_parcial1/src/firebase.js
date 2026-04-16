import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB1XESD1LC8hjVQRJ7twPFjFk0qwq7-K84",
  authDomain: "proyecto3diegobustillo.firebaseapp.com",
  projectId: "proyecto3diegobustillo",
  storageBucket: "proyecto3diegobustillo.firebasestorage.app",
  messagingSenderId: "589190191476",
  appId: "1:589190191476:web:5d4cd3c6f4dc2867ecf421"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();