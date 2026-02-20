# ⚡ Quick Firestore Setup - 5 Minutes

## 🎯 Quick Start Guide

### Step 1: Get Your Firebase UID (2 min)

1. Log in to your app at `login.html`
2. Open **DevTools** (F12) → **Console**
3. Run this:
```javascript
import { getCurrentUser } from './js/firebase.js';
const user = getCurrentUser();
console.log('Your UID:', user.uid);
```
4. **Copy your UID** - you'll need it!

---

### Step 2: Create Firestore Document (1 min)

**Option A: Via Firebase Console (Easiest)**

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Click **Firestore Database** (left menu)
4. Click **Start Collection**
5. Name: `users`
6. First Document ID: **Paste your UID from Step 1**
7. Add fields:
   | Field Name | Type | Value |
   |------------|------|-------|
   | email | string | your@email.com |
   | displayName | string | Your Full Name |

8. Click **Save**

**Option B: Via JavaScript Console**

Run this in console (after logging in):
```javascript
import { db } from './js/firebase.js';
import { getCurrentUser } from './js/firebase.js';
import { setDoc, doc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

const user = getCurrentUser();
await setDoc(doc(db, 'users', user.uid), {
    email: user.email,
    displayName: user.displayName || 'Test User',
    avatar: (user.displayName || 'T')[0].toUpperCase(),
    stats: {
        coursesEnrolled: 8,
        hoursLearned: 142,
        skillsUnlocked: 23,
        currentStreak: 7
    },
    skills: [
        { name: 'JavaScript', pct: 85, color: 'var(--purple)' },
        { name: 'Python', pct: 72, color: 'var(--cyan)' },
        { name: 'React.js', pct: 68, color: 'var(--pink)' },
        { name: 'SQL', pct: 55, color: 'var(--green)' }
    ],
    preferences: {
        theme: 'dark',
        notifications: true,
        language: 'en'
    }
});
console.log('✅ User document created!');
```

---

### Step 3: Set Firestore Rules (1 min)

⚠️ **IMPORTANT**: Without these rules, data won't load!

1. Go to **Firebase Console** → **Firestore Database**
2. Click **Rules** tab (next to Data)
3. Delete everything
4. Paste this:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users collection - only user can read/write their data
    match /users/{uid} {
      allow read: if request.auth.uid == uid;
      allow write: if request.auth.uid == uid;
    }
    
    // User progress - only user can read/write their progress
    match /userProgress/{uid} {
      allow read: if request.auth.uid == uid;
      allow write: if request.auth.uid == uid;
    }
    
    // Public courses - anyone authenticated can read
    match /courses/{courseId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
  }
}
```

5. Click **Publish**

---

### Step 4: Test It Works (1 min)

1. **Refresh dashboard**: Press F5
2. Open **Console**: F12
3. Look for these messages:
   ```
   ✅ AUTH STATE: User logged in
   UID: abc123...
   Email: your@email.com
   
   📡 Fetching user data for UID: abc123...
   ✅ USER DATA LOADED: {...}
   
   👋 Greeting set for: YourName
   ```

4. **Check if greeting changed** from "Alex" to YOUR name ✅

---

## ✅ Verification Checklist

- [ ] Created `users` collection in Firestore
- [ ] Created document with your UID
- [ ] Set Firestore Rules
- [ ] Console shows "✅ USER DATA LOADED"
- [ ] Dashboard greeting shows YOUR name
- [ ] Dashboard stats are YOUR stats (not demo data)
- [ ] Page refresh works (still logged in)

---

## 🔴 If It Doesn't Work

### "Dashboard redirects to login"
- ❌ You're not logged in
- ✅ Log in first at `/pages/login.html`

### "Console shows 'No user document found'"
- ❌ Firestore document not created
- ✅ Go to Firebase Console → Firestore
- ✅ Check `users` collection has your UID as document ID

### "Permission denied errors"
- ❌ Firestore Rules are wrong
- ✅ Go to Firestore Rules tab
- ✅ Replace with the rules provided above
- ✅ Click Publish

### "Still shows demo data (Alex)"
- ❌ Document missing `stats` and `skills` fields
- ✅ Go to Firebase → Collection `users` → Your document
- ✅ Add missing fields from Step 2

### "Stats show 0 values"
- ❌ Fields exist but are empty
- ✅ Click Edit document
- ✅ Fill in actual values

---

## 📱 Complete Sample Document

Copy this entire thing into Firestore if unsure:

```json
{
  "email": "your@email.com",
  "displayName": "Your Name",
  "avatar": "Y",
  "createdAt": "2026-02-20T10:00:00Z",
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
      "name": "Your Name",
      "pts": 4850,
      "rank": 2,
      "avatar": "YN",
      "bg": "#00D4FF"
    },
    {
      "name": "Rahul Dev",
      "pts": 4100,
      "rank": 3,
      "avatar": "RD",
      "bg": "#FF6B9D"
    },
    {
      "name": "Sneha M.",
      "pts": 3800,
      "rank": 4,
      "avatar": "SM",
      "bg": "#00E5A0"
    },
    {
      "name": "Arun K.",
      "pts": 3200,
      "rank": 5,
      "avatar": "AK",
      "bg": "#FF9F43"
    }
  ],
  "preferences": {
    "theme": "dark",
    "notifications": true,
    "language": "en"
  }
}
```

---

## 🎯 What Happens Next

After setup is complete:

✅ **Login** → Your UID is detected  
✅ **Navigate to Dashboard** → Your UID-specific data loads  
✅ **Greeting shows YOUR name** (not "Alex")  
✅ **Stats show YOUR numbers** (not demo data)  
✅ **Refresh page** → Still works (auth persists)  
✅ **Logout** → Can't access dashboard anymore  

---

## 🚀 Time Estimate

| Task | Time |
|------|------|
| Get UID | 1 min |
| Create Firestore doc | 1 min |
| Set Security Rules | 1 min |
| Test | 1 min |
| **Total** | **4 mins** |

---

**Status**: 🟢 Ready to Set Up!  
**Questions?** Check [FIRESTORE_SCHEMA_SETUP.md](FIRESTORE_SCHEMA_SETUP.md)
