// =====================================================
//  Vision DeveloperZ — Firebase Initialization
//  Using CDN module imports (no bundler needed)
//  ⚠️ IMPORTANT: Initialize only ONCE - do not call initializeApp() twice
// =====================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";
import { 
    getAuth, 
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    updateProfile,
    sendPasswordResetEmail,
    signInWithPopup,
    GoogleAuthProvider,
    GithubAuthProvider,
    setPersistence,
    browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

console.log('📦 Loading Firebase modules...');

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

// ——— Verify Firebase Config ———
console.log('🔧 Firebase Config:');
console.log('   API Key:', firebaseConfig.apiKey ? '✅ Present' : '❌ Missing');
console.log('   Auth Domain:', firebaseConfig.authDomain);
console.log('   Project ID:', firebaseConfig.projectId);
console.log('   App ID:', firebaseConfig.appId);

// ——— Initialize core Firebase app (ONLY ONCE) ———
let app;
try {
    app = initializeApp(firebaseConfig);
    console.log('✅ Firebase App Initialized Successfully');
} catch (error) {
    if (error.code === 'app/duplicate-app') {
        console.warn('⚠️ Firebase already initialized (duplicate app prevented)');
        app = initializeApp(firebaseConfig, { name: 'secondary' });
    } else {
        console.error('❌ Firebase Initialization Error:', error.code, error.message);
    }
}

// ——— Initialize services ———
let analytics, auth, db;
try {
    analytics = getAnalytics(app);
    auth = getAuth(app);
    db = getFirestore(app);
    
    // Set persistence to LOCAL (survives browser restart)
    setPersistence(auth, browserLocalPersistence).catch(error => {
        console.warn('⚠️ Persistence setting failed:', error.code);
    });
    
    console.log('✅ Firebase Services Initialized:');
    console.log('   - Analytics');
    console.log('   - Authentication');
    console.log('   - Firestore Database');
} catch (error) {
    console.error('❌ Service Initialization Error:', error.message);
}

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

// ——— EMAIL/PASSWORD LOGIN ———
/**
 * Sign in with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} Credential with user object
 */
export async function loginWithEmail(email, password) {
    console.log('🔐 Attempting login for:', email);
    try {
        // Validate inputs
        if (!email || !password) {
            throw new Error('Email and password are required');
        }
        
        console.log('   Auth instance:', auth ? '✅ Initialized' : '❌ Not initialized');
        console.log('   Email format:', email.includes('@') ? '✅ Valid' : '❌ Invalid');
        
        // Sign in
        const credential = await signInWithEmailAndPassword(auth, email, password);
        console.log('✅ LOGIN SUCCESS:', credential.user.email);
        console.log('   UID:', credential.user.uid);
        console.log('   Email verified:', credential.user.emailVerified);
        return credential;
    } catch (error) {
        console.error('❌ LOGIN ERROR:', error.code, '—', error.message);
        throw error;
    }
}

// ——— EMAIL/PASSWORD SIGNUP ———
/**
 * Sign up with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {string} displayName - User's display name
 * @returns {Promise<Object>} Credential with user object
 */
export async function signupWithEmail(email, password, displayName) {
    console.log('📝 Attempting signup for:', email);
    try {
        // Validate inputs
        if (!email || !password || !displayName) {
            throw new Error('Email, password, and display name are required');
        }
        if (password.length < 6) {
            throw new Error('Password must be at least 6 characters');
        }
        
        console.log('   Auth instance:', auth ? '✅ Initialized' : '❌ Not initialized');
        
        // Create user account
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        console.log('✅ ACCOUNT CREATED:', credential.user.email);
        
        // Update profile with display name
        await updateProfile(credential.user, { displayName: displayName });
        console.log('✅ PROFILE UPDATED:', displayName);
        
        return credential;
    } catch (error) {
        console.error('❌ SIGNUP ERROR:', error.code, '—', error.message);
        throw error;
    }
}

// ——— GOOGLE SIGN-IN ———
/**
 * Sign in with Google OAuth
 * @returns {Promise<Object>} Credential with user object
 */
export async function loginWithGoogle() {
    console.log('🔵 Attempting Google sign-in...');
    try {
        const provider = new GoogleAuthProvider();
        const credential = await signInWithPopup(auth, provider);
        console.log('✅ GOOGLE SIGN-IN SUCCESS:', credential.user.email);
        console.log('   Provider:', credential.providerId);
        return credential;
    } catch (error) {
        if (error.code === 'auth/popup-closed-by-user') {
            console.log('ℹ️ Google popup closed by user');
        } else {
            console.error('❌ GOOGLE SIGN-IN ERROR:', error.code, '—', error.message);
        }
        throw error;
    }
}

// ——— GITHUB SIGN-IN ———
/**
 * Sign in with GitHub OAuth
 * @returns {Promise<Object>} Credential with user object
 */
export async function loginWithGithub() {
    console.log('⚫ Attempting GitHub sign-in...');
    try {
        const provider = new GithubAuthProvider();
        const credential = await signInWithPopup(auth, provider);
        console.log('✅ GITHUB SIGN-IN SUCCESS:', credential.user.email);
        console.log('   Provider:', credential.providerId);
        return credential;
    } catch (error) {
        if (error.code === 'auth/popup-closed-by-user') {
            console.log('ℹ️ GitHub popup closed by user');
        } else {
            console.error('❌ GITHUB SIGN-IN ERROR:', error.code, '—', error.message);
        }
        throw error;
    }
}

// ——— PASSWORD RESET ———
/**
 * Send password reset email
 * @param {string} email - User email
 * @returns {Promise<void>}
 */
export async function resetPassword(email) {
    console.log('📧 Sending password reset email to:', email);
    try {
        await sendPasswordResetEmail(auth, email);
        console.log('✅ PASSWORD RESET EMAIL SENT');
        return true;
    } catch (error) {
        console.error('❌ PASSWORD RESET ERROR:', error.code, '—', error.message);
        throw error;
    }
}

// ——— Exports ———
export { app, analytics, auth, db };

