// =====================================================
//  Vision DeveloperZ — Firebase Initialization
//  Using CDN module imports (no bundler needed)
// =====================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// ——— Firebase project config ———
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
const analytics = getAnalytics(app);    // Google Analytics
const auth = getAuth(app);               // Authentication
const db = getFirestore(app);            // Firestore database

// ——— Authentication State Listener ———
/**
 * Listen for authentication state changes
 * @param {Function} callback - Called with (user, isLoading)
 * Returns user object if authenticated, null if no session
 */
export function onAuthChange(callback) {
    console.log('🔐 Setting up auth state listener...');
    return onAuthStateChanged(auth, (user) => {
        if (user) {
            console.log('✅ AUTH STATE: User logged in');
            console.log('   UID: ' + user.uid);
            console.log('   Email: ' + user.email);
            console.log('   Display Name: ' + (user.displayName || 'Not set'));
        } else {
            console.log('❌ AUTH STATE: No user logged in');
        }
        callback(user);
    });
}

// ——— Fetch User Data from Firestore ———
/**
 * Fetch user-specific data from Firestore
 * @param {string} uid - User's unique ID
 * @returns {Promise} User document data
 */
export async function fetchUserData(uid) {
    if (!uid) {
        console.error('❌ FETCH ERROR: No UID provided');
        return null;
    }
    
    try {
        console.log(`📡 Fetching user data for UID: ${uid}`);
        const userDocRef = doc(db, "users", uid);
        const userSnapshot = await getDoc(userDocRef);
        
        if (userSnapshot.exists()) {
            const userData = userSnapshot.data();
            console.log('✅ USER DATA LOADED:', userData);
            return userData;
        } else {
            console.warn('⚠️ No user document found in Firestore for UID:', uid);
            return null;
        }
    } catch (error) {
        console.error('❌ ERROR fetching user data:', error.code, error.message);
        return null;
    }
}

// ——— Get current authenticated user ———
/**
 * Get the currently authenticated user
 * @returns {Object|null} Firebase user object or null
 */
export function getCurrentUser() {
    const user = auth.currentUser;
    if (user) {
        console.log('📋 Current user:', user.email, '(UID:', user.uid + ')');
    } else {
        console.log('❌ No current user');
    }
    return user;
}

// ——— Exports ———
export { app, analytics, auth, db };

