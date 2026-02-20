// ================================================
// 🔥 FIRESTORE SCHEMA SETUP SCRIPT
// Run this in browser console after login
// ================================================

import { db } from './js/firebase.js';
import { getCurrentUser } from './js/firebase.js';
import { setDoc, doc, collection } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

async function setupFirestoreSchema() {
    console.clear();
    console.log('🚀 Starting Firestore Schema Setup...\n');

    // ===== STEP 1: Check Authentication =====
    const user = getCurrentUser();
    if (!user) {
        console.error('❌ ERROR: Not logged in!');
        console.log('Please login first, then run this script again.');
        return;
    }

    console.log('✅ STEP 1: Authentication Check');
    console.log('   User UID:', user.uid);
    console.log('   Email:', user.email);
    console.log('   Display Name:', user.displayName || 'Not set\n');

    // ===== STEP 2: Create User Document =====
    console.log('⏳ STEP 2: Creating user document...');
    try {
        const userRef = doc(db, 'users', user.uid);
        await setDoc(userRef, {
            email: user.email,
            displayName: user.displayName || user.email.split('@')[0],
            avatar: (user.displayName || user.email)[0].toUpperCase(),
            createdAt: new Date().toISOString(),
            stats: {
                coursesEnrolled: 8,
                hoursLearned: 142,
                skillsUnlocked: 23,
                currentStreak: 7
            },
            skills: [
                {
                    name: 'JavaScript',
                    pct: 85,
                    color: 'var(--purple)'
                },
                {
                    name: 'Python',
                    pct: 72,
                    color: 'var(--cyan)'
                },
                {
                    name: 'React.js',
                    pct: 68,
                    color: 'var(--pink)'
                },
                {
                    name: 'SQL',
                    pct: 55,
                    color: 'var(--green)'
                }
            ],
            leaderboard: [
                {
                    name: 'Priya Sharma',
                    pts: 6200,
                    rank: 1,
                    avatar: 'PS',
                    bg: '#6C63FF'
                },
                {
                    name: user.displayName || user.email.split('@')[0],
                    pts: 4850,
                    rank: 2,
                    avatar: (user.displayName || user.email)[0].toUpperCase(),
                    bg: '#00D4FF'
                },
                {
                    name: 'Rahul Dev',
                    pts: 4100,
                    rank: 3,
                    avatar: 'RD',
                    bg: '#FF6B9D'
                },
                {
                    name: 'Sneha M.',
                    pts: 3800,
                    rank: 4,
                    avatar: 'SM',
                    bg: '#00E5A0'
                },
                {
                    name: 'Arun K.',
                    pts: 3200,
                    rank: 5,
                    avatar: 'AK',
                    bg: '#FF9F43'
                }
            ],
            preferences: {
                theme: 'dark',
                notifications: true,
                language: 'en'
            }
        }, { merge: true });

        console.log('✅ STEP 2: User document created');
        console.log('   Path: /users/' + user.uid + '\n');
    } catch (error) {
        console.error('❌ STEP 2 FAILED:', error.message);
        if (error.code === 'permission-denied') {
            console.error('   → Check Firestore Security Rules');
            console.error('   → User must have write access to /users/{uid}');
        }
        return;
    }

    // ===== STEP 3: Create User Progress Document =====
    console.log('⏳ STEP 3: Creating user progress document...');
    try {
        const progressRef = doc(db, 'userProgress', user.uid);
        await setDoc(progressRef, {
            courses: {
                'nodejs-masterclass': {
                    progress: 45,
                    lessonsCompleted: 11,
                    enrolledAt: new Date().toISOString(),
                    lastAccessedAt: new Date().toISOString()
                },
                'react-advanced': {
                    progress: 62,
                    lessonsCompleted: 15,
                    enrolledAt: new Date().toISOString(),
                    lastAccessedAt: new Date().toISOString()
                },
                'python-basics': {
                    progress: 88,
                    lessonsCompleted: 22,
                    enrolledAt: new Date().toISOString(),
                    lastAccessedAt: new Date().toISOString()
                }
            },
            skills: {
                'javascript': {
                    level: 4,
                    proficiency: 85,
                    certifications: ['JavaScript Basics', 'Advanced ES6']
                },
                'python': {
                    level: 3,
                    proficiency: 72,
                    certifications: ['Python Fundamentals']
                },
                'react.js': {
                    level: 3,
                    proficiency: 68,
                    certifications: []
                },
                'sql': {
                    level: 2,
                    proficiency: 55,
                    certifications: []
                }
            },
            achievements: [
                {
                    id: 'streak-master',
                    name: 'Streak Master',
                    earnedAt: new Date().toISOString(),
                    badge: '🏆'
                },
                {
                    id: 'skill-unlocked',
                    name: 'Advanced React Hooks',
                    earnedAt: new Date().toISOString(),
                    badge: '⚡'
                }
            ]
        }, { merge: true });

        console.log('✅ STEP 3: User progress document created');
        console.log('   Path: /userProgress/' + user.uid + '\n');
    } catch (error) {
        console.error('❌ STEP 3 FAILED:', error.message);
        return;
    }

    // ===== STEP 4: Summary =====
    console.log('═══════════════════════════════════════');
    console.log('✅ FIRESTORE SCHEMA SETUP COMPLETE!');
    console.log('═══════════════════════════════════════\n');

    console.log('📊 Documents Created:');
    console.log('   📄 /users/' + user.uid);
    console.log('   📄 /userProgress/' + user.uid);

    console.log('\n🔐 Security Rules Required:');
    console.log(`   match /users/{uid} {`);
    console.log(`     allow read, write: if request.auth.uid == uid;`);
    console.log(`   }`);

    console.log('\n📋 Next Steps:');
    console.log('   1. Go to Firebase Console → Firestore → Rules');
    console.log('   2. Add the security rules above');
    console.log('   3. Refresh dashboard → should show YOUR data');
    console.log('   4. Check console for ✅ messages\n');

    console.log('📍 Verify in Firebase Console:');
    console.log('   1. Go to Firestore Database');
    console.log('   2. Click "users" collection');
    console.log('   3. Find document: ' + user.uid);
    console.log('   4. Verify these fields exist:');
    console.log('      ✓ email');
    console.log('      ✓ displayName');
    console.log('      ✓ stats (with 4 sub-fields)');
    console.log('      ✓ skills (array)');
    console.log('      ✓ preferences');
}

// ===== RUN THE SETUP =====
console.log('%c🔥 Firestore Schema Setup Script Loaded', 'color: #FF9F43; font-size: 16px; font-weight: bold;');
console.log('%cRun this command to set up your schema:', 'color: #6C63FF; font-weight: bold;');
console.log('%csetupFirestoreSchema()', 'color: #00D4FF; font-weight: bold; font-size: 14px; font-family: monospace; background: rgba(0,212,255,0.1); padding: 8px;');

// Make function globally available
window.setupFirestoreSchema = setupFirestoreSchema;