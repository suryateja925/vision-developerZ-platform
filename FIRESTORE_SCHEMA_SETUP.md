# 🔥 Firestore Schema Setup Guide

## Complete Database Structure

Your Firestore database should be organized like this:

```
┌─ users/
│  └─ {uid}/                          # User's unique Firebase UID
│     ├─ email: string                # user@example.com
│     ├─ displayName: string          # John Doe
│     ├─ avatar: string               # First letter or URL
│     ├─ createdAt: timestamp         # Account creation date
│     ├─ stats/                       # Nested object
│     │  ├─ coursesEnrolled: number   # 8
│     │  ├─ hoursLearned: number      # 142
│     │  ├─ skillsUnlocked: number    # 23
│     │  └─ currentStreak: number     # 7
│     ├─ skills: array                # [JavaScript, Python, React.js, SQL]
│     └─ preferences/                 # Nested object
│        ├─ theme: string             # 'dark' | 'light'
│        ├─ notifications: boolean    # true
│        └─ language: string          # 'en'
│
├─ courses/
│  └─ {courseId}/
│     ├─ title: string                # Node.js Masterclass
│     ├─ description: string
│     ├─ instructor: string           # Instructor UID
│     ├─ enrolledUsers: array         # [uid1, uid2, uid3]
│     ├─ lessons: number              # 24
│     ├─ difficulty: string           # 'beginner' | 'intermediate' | 'advanced'
│     ├─ category: string             # Web Development, Python, etc
│     └─ createdAt: timestamp
│
└─ userProgress/
   └─ {uid}/
      ├─ courses: map
      │  └─ {courseId}: object
      │     ├─ progress: number       # 0-100
      │     ├─ lessonsCompleted: number
      │     ├─ enrolledAt: timestamp
      │     └─ lastAccessedAt: timestamp
      ├─ skills: map
      │  └─ {skillName}: object
      │     ├─ level: number          # 1-5
      │     ├─ proficiency: number    # 0-100
      │     └─ certifications: array
      └─ achievements: array
         └─ {achievementId}: object
            ├─ name: string
            ├─ earnedAt: timestamp
            └─ badge: string
```

---

## Step 1: Create Sample User Document

### Via Firebase Console:
1. Go to **Firebase Console** → **Firestore Database**
2. Click **Start Collection** → Name: `users`
3. First Document ID: Use your Firebase UID (get from Auth tab)
4. Add these fields:

```json
{
  "email": "john@example.com",
  "displayName": "John Doe",
  "avatar": "J",
  "createdAt": "2026-02-15T10:30:00Z",
  "stats": {
    "coursesEnrolled": 8,
    "hoursLearned": 142,
    "skillsUnlocked": 23,
    "currentStreak": 7
  },
  "skills": [
    {
      "name": "JavaScript",
      "pct": 85,
      "color": "var(--purple)"
    },
    {
      "name": "Python",
      "pct": 72,
      "color": "var(--cyan)"
    },
    {
      "name": "React.js",
      "pct": 68,
      "color": "var(--pink)"
    },
    {
      "name": "SQL",
      "pct": 55,
      "color": "var(--green)"
    }
  ],
  "leaderboard": [
    {
      "name": "Priya Sharma",
      "pts": 6200,
      "rank": 1,
      "avatar": "PS",
      "bg": "#6C63FF"
    },
    {
      "name": "John Doe",
      "pts": 4850,
      "rank": 2,
      "avatar": "JD",
      "bg": "#00D4FF"
    }
  ],
  "preferences": {
    "theme": "dark",
    "notifications": true,
    "language": "en"
  }
}
```

### Via Web Admin SDK:
```javascript
import { getFirestore, collection, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const db = getFirestore();
const userId = "USER_UID_HERE"; // Get from Firebase Auth

await setDoc(doc(db, "users", userId), {
  email: "john@example.com",
  displayName: "John Doe",
  avatar: "J",
  createdAt: new Date(),
  stats: {
    coursesEnrolled: 8,
    hoursLearned: 142,
    skillsUnlocked: 23,
    currentStreak: 7
  },
  skills: [
    {
      name: "JavaScript",
      pct: 85,
      color: "var(--purple)"
    },
    {
      name: "Python",
      pct: 72,
      "color": "var(--cyan)"
    },
    {
      name: "React.js",
      pct: 68,
      "color": "var(--pink)"
    },
    {
      name: "SQL",
      pct: 55,
      "color": "var(--green)"
    }
  ],
  leaderboard: [
    {
      name: "Priya Sharma",
      pts: 6200,
      rank: 1,
      avatar: "PS",
      bg: "#6C63FF"
    },
    {
      name: "John Doe",
      pts: 4850,
      rank: 2,
      avatar: "JD",
      bg: "#00D4FF"
    }
  ],
  preferences: {
    theme: "dark",
    notifications: true,
    language: "en"
  }
});

console.log("✅ User document created!");
```

---

## Step 2: Set Up Firestore Security Rules

**CRITICAL**: Your current rules probably allow anyone to access any data. We need to secure them!

### ❌ UNSAFE Rules (Default):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### ✅ SECURE Rules:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // ===== USERS COLLECTION =====
    match /users/{uid} {
      // Only user can read their own document
      allow read: if request.auth.uid == uid;
      
      // Only user can write to their own document
      allow write: if request.auth.uid == uid;
      
      // Allow new user creation during signup
      allow create: if request.auth.uid == uid;
    }
    
    // ===== COURSES COLLECTION (PUBLIC READ) =====
    match /courses/{courseId} {
      // Anyone can read courses
      allow read: if request.auth != null;
      
      // Only admins can write
      allow write: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // ===== USER PROGRESS COLLECTION =====
    match /userProgress/{uid} {
      // Only user can read their progress
      allow read: if request.auth.uid == uid;
      
      // Only user can write to their progress
      allow write: if request.auth.uid == uid;
    }
    
    // ===== COMMUNITY POSTS =====
    match /communityPosts/{postId} {
      // Anyone can read posts
      allow read: if request.auth != null;
      
      // Only author can write their posts
      allow write: if request.auth.uid == resource.data.authorId;
      
      // Anyone can create posts
      allow create: if request.auth != null;
    }
  }
}
```

---

## Step 3: How to Deploy Rules

### Via Firebase Console:
1. Go to **Firestore Database** → **Rules** tab
2. Copy the **SECURE Rules** above
3. Click **Publish**

### Via Firebase CLI:
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Deploy rules
firebase deploy --only firestore:rules
```

---

## Step 4: Create Initial User Data on Signup

Update [pages/login.html](pages/login.html) signup handler to create user document:

```javascript
// ── Email/Password SIGNUP (UPDATED) ─────────────────────────────────
const signupBtn = document.getElementById('signupBtn');
signupBtn.addEventListener('click', async () => {
    const first = document.getElementById('signupFirst').value.trim();
    const last = document.getElementById('signupLast').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    
    if (!first || !email || !password) { 
        toast('📝 Please fill in all required fields.'); 
        return; 
    }
    if (password.length < 6) { 
        toast('🔒 Password must be at least 6 characters.'); 
        return; 
    }
    
    setLoading(signupBtn, true, 'Create Account →');
    
    try {
        // Create Firebase Auth user
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        const user = cred.user;
        
        // Update profile
        await updateProfile(user, { 
            displayName: `${first} ${last}`.trim() 
        });
        
        // Create user document in Firestore
        import { db } from '../js/firebase.js';
        import { setDoc, doc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
        
        await setDoc(doc(db, 'users', user.uid), {
            email: email,
            displayName: `${first} ${last}`.trim(),
            avatar: first[0].toUpperCase(),
            createdAt: new Date(),
            stats: {
                coursesEnrolled: 0,
                hoursLearned: 0,
                skillsUnlocked: 0,
                currentStreak: 0
            },
            skills: [],
            leaderboard: [],
            preferences: {
                theme: 'dark',
                notifications: true,
                language: 'en'
            }
        });
        
        console.log('✅ User account and profile created');
        toast('🎉 Account created! Redirecting...', 'success');
        setTimeout(() => window.location.href = 'dashboard.html', 900);
        
    } catch (e) {
        if (e.code === 'auth/email-already-in-use') {
            toast('📮 This email is already registered. Try logging in.');
        } else {
            toast(friendlyError(e.code));
        }
        setLoading(signupBtn, false, 'Create Account →');
    }
});
```

---

## Step 5: Test Data Creation

Run this in browser **Console** after login to create test data:

```javascript
// ===== CREATE TEST USER DATA =====
import { db } from './js/firebase.js';
import { setDoc, doc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { getCurrentUser } from './js/firebase.js';

const user = getCurrentUser();
if (!user) {
    console.error('Not logged in');
} else {
    await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        displayName: user.displayName || 'Test User',
        avatar: (user.displayName || 'T')[0].toUpperCase(),
        createdAt: new Date(),
        stats: {
            coursesEnrolled: 12,
            hoursLearned: 256,
            skillsUnlocked: 18,
            currentStreak: 9
        },
        skills: [
            { name: 'JavaScript', pct: 92, color: 'var(--purple)' },
            { name: 'Python', pct: 87, color: 'var(--cyan)' },
            { name: 'React.js', pct: 78, color: 'var(--pink)' },
            { name: 'SQL', pct: 65, color: 'var(--green)' }
        ],
        leaderboard: [
            { name: 'You', pts: 5200, rank: 2, avatar: 'YO', bg: '#00D4FF' }
        ],
        preferences: {
            theme: 'dark',
            notifications: true,
            language: 'en'
        }
    });
    console.log('✅ Test data created for:', user.email);
}
```

---

## Step 6: Verify in Firebase Console

1. Go to **Firebase Console** → **Firestore Database**
2. Click on `users` collection
3. Click on document with your UID
4. Verify all fields are present:
   - ✅ email
   - ✅ displayName
   - ✅ stats (with all 4 fields)
   - ✅ skills (array)
   - ✅ preferences

---

## Testing Checklist

- [ ] Created `users` collection in Firestore
- [ ] Added security rules
- [ ] Created sample user document with your UID
- [ ] Logged in and dashboard shows YOUR name (not "Alex")
- [ ] Dashboard shows YOUR stats from Firestore
- [ ] Navigating to login when not logged in works
- [ ] Page refresh maintains authentication
- [ ] Console shows all green ✅ messages

---

## Troubleshooting

### Game Plan if Things Break:

| Issue | Solution |
|-------|----------|
| "users collection doesn't exist" | Create it in Firebase Console or via code |
| "Permission denied" errors | Check Firestore Rules - they should allow reads for authenticated users |
| Dashboard still shows "Alex" | Your document might be missing - check Firestore console |
| No data loads | Verify document ID exactly matches your Firebase UID |
| Signup fails | Make sure Firestore Rules allow `create` on `users` collection |
| Stats show 0 | Firestore document exists but `stats` field missing - update it |

---

## Quick Reference: Firestore UID Location

**Where to find your UID:**
1. Firebase Console → **Authentication**
2. Click on your user email
3. Copy **User UID** from right panel
4. Use this as document ID in `users/{uid}`

**In Code:**
```javascript
import { getCurrentUser } from './js/firebase.js';
const user = getCurrentUser();
console.log('My UID:', user.uid);
```

---

## Summary

✅ **Schema Created**: Complete data structure defined  
✅ **Security Rules**: Firestore Rules implemented  
✅ **Sample Data**: Test document structure provided  
✅ **Signup Integration**: User document creation on signup  
✅ **Testing**: Verification checklist included  

**Next:** Run through the checklist and test everything works!

---

**Last Updated:** February 20, 2026  
**Status:** 🟢 Ready for Implementation
