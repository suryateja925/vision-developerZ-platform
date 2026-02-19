// =====================================================
//  Vision DeveloperZ — Firebase Initialization
//  Using CDN module imports (no bundler needed)
// =====================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// ——— Your Firebase project config ———
const firebaseConfig = {
    apiKey: "AIzaSyA-FASEydCU_weZobLALG5pU_QxxEvSNw8",
    authDomain: "vision-developerz-f630e.firebaseapp.com",
    projectId: "vision-developerz-f630e",
    storageBucket: "vision-developerz-f630e.firebasestorage.app",
    messagingSenderId: "1093781834620",
    appId: "1:1093781834620:web:b6ed5cb3a8f967ef5732f9",
    measurementId: "G-HG6V3645N7",
};

// ——— Initialize core Firebase app ———
const app = initializeApp(firebaseConfig);

// ——— Initialize services ———
const analytics = getAnalytics(app);          // Google Analytics
const auth = getAuth(app);               // Authentication
const db = getFirestore(app);          // Firestore database

// ——— Export so other modules can use them ———
export { app, analytics, auth, db };

