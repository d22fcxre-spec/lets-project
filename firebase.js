
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCi6Fp0_tRP25XM7s0zHf-hGzcZ5l6caTo",
  authDomain: "lets-project-e5b45.firebaseapp.com",
  projectId: "lets-project-e5b45",
  storageBucket: "lets-project-e5b45.firebasestorage.app",
  messagingSenderId: "653363726568",
  appId: "1:653363726568:web:c2911e90685739d1eb615d",
  measurementId: "G-DPZ64M1GLB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
