# 🆘 Troubleshooting & FAQ

## Common Problems & Solutions

### ❌ Problem: "Dashboard redirects me to login"

**Cause**: You're not authenticated.

**Solutions**:
1. Log in at `/pages/login.html` first
2. Use valid email and password
3. Check Firebase Auth is enabled in Console:
   - Firebase Console → Authentication → Sign-in method
   - Email/Password should be **Enabled**

```javascript
// Debug: Check if you're logged in
import { getCurrentUser } from './js/firebase.js';
const user = getCurrentUser();
console.log(user); // Should show user object, not null
```

---

### ❌ Problem: "Console shows 'Permission denied' error"

**Cause**: Firestore Security Rules aren't set up.

**Fix**:
1. Go to **Firebase Console** → **Firestore Database** → **Rules**
2. Replace with:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read: if request.auth.uid == uid;
      allow write: if request.auth.uid == uid;
    }
    match /userProgress/{uid} {
      allow read: if request.auth.uid == uid;
      allow write: if request.auth.uid == uid;
    }
  }
}
```
3. Click **Publish**
4. Refresh page

---

### ❌ Problem: "Console says 'No user document found'"

**Cause**: Firestore document not created.

**Fix**:
1. Check Firestore Console:
   - Is there a `users` collection? If not, create it
   - Does it have a document with your UID? If not, create it

2. Your UID can be found:
```javascript
import { getCurrentUser } from './js/firebase.js';
const user = getCurrentUser();
console.log('My UID:', user.uid);
```

3. Create document manually:
   - Firebase Console → Firestore → Collections
   - Click **+ Start Collection**
   - Name: `users`
   - Document ID: Paste your UID
   - Click **Save**
   - Click **+ Add Field**
   - Add fields: `email`, `displayName`, `stats`, etc.

---

### ❌ Problem: "Dashboard shows 'Alex' instead of my name"

**Cause 1**: Document missing `displayName` field

**Fix**:
1. Go to Firebase → `users` collection → Your document
2. Click **Edit**
3. Click **+ Add Field**
4. Field: `displayName`
5. Value: Your actual name
6. Save

**Cause 2**: `displayName` not set on Firebase Auth user

**Fix**:
```javascript
import { updateProfile } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { getCurrentUser } from './js/firebase.js';

const user = getCurrentUser();
await updateProfile(user, {
    displayName: "Your Full Name"
});
console.log('✅ Display name updated');
```

---

### ❌ Problem: "Stats show 0 instead of real numbers"

**Cause**: Missing `stats` nested object in document.

**Fix**:
1. Go to Firebase → `users` → Your document
2. Click **Edit**
3. Click **+ Add Field**
4. Field Name: `stats`
5. Type: **Map** (not String!)
6. Click **Add Field** inside stats:
   - `coursesEnrolled`: 8
   - `hoursLearned`: 142
   - `skillsUnlocked`: 23
   - `currentStreak`: 7
7. Save

OR use code:
```javascript
import { db } from './js/firebase.js';
import { getCurrentUser } from './js/firebase.js';
import { updateDoc, doc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

const user = getCurrentUser();
await updateDoc(doc(db, 'users', user.uid), {
    stats: {
        coursesEnrolled: 8,
        hoursLearned: 142,
        skillsUnlocked: 23,
        currentStreak: 7
    }
});
console.log('✅ Stats updated');
```

---

### ❌ Problem: "Skills section is empty"

**Cause**: Missing `skills` array in document.

**Fix**:
```javascript
import { db } from './js/firebase.js';
import { getCurrentUser } from './js/firebase.js';
import { updateDoc, doc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

const user = getCurrentUser();
await updateDoc(doc(db, 'users', user.uid), {
    skills: [
        { name: 'JavaScript', pct: 85, color: 'var(--purple)' },
        { name: 'Python', pct: 72, color: 'var(--cyan)' },
        { name: 'React.js', pct: 68, color: 'var(--pink)' },
        { name: 'SQL', pct: 55, color: 'var(--green)' }
    ]
});
console.log('✅ Skills updated');
```

---

### ❌ Problem: "I log out and still access dashboard"

**Cause**: Your page doesn't check authentication.

**Check**:
1. Is your page using `onAuthChange()`?
2. Does it redirect to login if no user?

**Fix**: Ensure page has this at the top:
```javascript
import { onAuthChange } from './js/firebase.js';

onAuthChange((user) => {
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    // Page initialization here
});
```

---

### ❌ Problem: "Page refresh logs me out"

**Cause**: `onAuthStateChanged()` not set up.

**Check**: This should be in [js/firebase.js](js/firebase.js):
```javascript
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

export function onAuthChange(callback) {
    return onAuthStateChanged(auth, (user) => {
        callback(user);
    });
}
```

---

### ❌ Problem: "Can't create new account"

**Cause**: Email already exists OR password too short.

**Check**:
1. Email must be unique
2. Password minimum 6 characters
3. Firebase Auth enabled in Console

**Fix**:
1. Firebase Console → Authentication → Providers
2. Email/Password → **Enabled**

---

### ❌ Problem: "Console shows '[object Object]' for user data"

**Cause**: User data exists but dashboard doesn't know how to display it.

**Fix**: Check that user data has correct structure. Should look like:

```javascript
{
    email: "user@example.com",
    displayName: "John Doe",
    stats: {
        coursesEnrolled: 8,
        hoursLearned: 142,
        skillsUnlocked: 23,
        currentStreak: 7
    },
    skills: [...],
    preferences: {...}
}
```

---

## FAQ

### Q: Where do I find my Firebase Project ID?
**A**: Firebase Console → Project Settings → General tab → Copy "Project ID"

### Q: How do I know if someone is admin?
**A**: Add a `role` field to their user document:
```javascript
// Add to user document
{
    role: "admin" // or "user"
}
```

### Q: Can I test with multiple accounts?
**A**: Yes! Create multiple accounts and log in as each one. Each sees only their own data.

### Q: How do I reset a user's stats?
**A**: Update the document:
```javascript
import { db } from './js/firebase.js';
import { updateDoc, doc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

await updateDoc(doc(db, 'users', 'USER_UID'), {
    stats: {
        coursesEnrolled: 0,
        hoursLearned: 0,
        skillsUnlocked: 0,
        currentStreak: 0
    }
});
```

### Q: Who can see my data?
**A**: Only you (and admin with backd access). Firestore Rules prevent others from reading.

### Q: Can I delete my account?
**A**: You'd need to delete from both:
1. Firebase Auth (delete user)
2. Firestore (delete your document in `users`)

### Q: How do I logout?
**A**: Run in console:
```javascript
import { auth } from './js/firebase.js';
import { signOut } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';

await signOut(auth);
window.location.href = 'login.html';
```

### Q: Can I change my name?
**A**: Yes, via both:
1. Firebase Auth (updateProfile)
2. Firestore (update document)

```javascript
import { updateProfile } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js';
import { updateDoc, doc } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';
import { getCurrentUser } from './js/firebase.js';
import { db } from './js/firebase.js';

const user = getCurrentUser();
const newName = "New Name";

// Update Auth
await updateProfile(user, { displayName: newName });

// Update Firestore
await updateDoc(doc(db, 'users', user.uid), {
    displayName: newName
});

console.log('✅ Name updated');
```

---

## Debug Mode

Enable debug mode to see all auth events:

```javascript
// In browser console
import { onAuthChange, fetchUserData } from './js/firebase.js';

// This will log everything
onAuthChange(async (user) => {
    console.log('🔍 DEBUG: Auth state changed');
    console.log('User:', user);
    
    if (user) {
        const data = await fetchUserData(user.uid);
        console.log('User data:', data);
    }
});
```

---

## Still Stuck?

Check these in order:

1. **Is authentication working?**
   ```javascript
   import { getCurrentUser } from './js/firebase.js';
   console.log(getCurrentUser()); // Should show user object
   ```

2. **Is Firestore set up?**
   - Go to Firebase Console → Firestore Database
   - See `users` collection?
   - See your UID as document?

3. **Are Rules correct?**
   - Firebase Console → Firestore → Rules tab
   - Check `match /users/{uid}` block exists?

4. **Does user data exist?**
   - Click your document in `users` collection
   - Do you see these fields?
     - ✓ email
     - ✓ displayName  
     - ✓ stats
     - ✓ skills
     - ✓ preferences

5. **Check browser console**
   - F12 → Console tab
   - Any red errors?
   - Search for "permission denied" or "not found"

---

## Getting Help

When asking for help, include:

1. The console error message (copy-paste entire error)
2. Your Firestore document structure (screenshot)
3. Your Firestore Rules (copy-paste)
4. What you were trying to do

Example:
```
"I tried to log in, but got:
FirebaseError: Missing or insufficient permissions.
My Firestore Rules allow all. 
I can see the user document in Firestore with UID: abc123"
```

---

**Last Updated**: February 20, 2026  
**Version**: 1.0  
**Status**: 🟢 Production Ready
