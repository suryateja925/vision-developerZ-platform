# Firebase Authentication Implementation Guide

## Quick Start - Copy & Paste Code Examples

### Example 1: Protect Any Page with Auth Check
```javascript
// In any HTML page's <script type="module">
import { onAuthChange, fetchUserData } from '../js/firebase.js';

let currentUser = null;

onAuthChange(async (user) => {
    if (!user) {
        console.error('Not logged in. Redirecting to login...');
        window.location.href = 'login.html';
        return;
    }
    
    currentUser = user;
    console.log('✅ User authenticated:', user.email);
    
    // Initialize page here
    initPage(user);
});

async function initPage(user) {
    const userData = await fetchUserData(user.uid);
    console.log('User data:', userData);
    // Use userData to populate page
}
```

---

### Example 2: Load User-Specific Courses
```javascript
import { onAuthChange, fetchUserData } from '../js/firebase.js';

onAuthChange(async (user) => {
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    const userData = await fetchUserData(user.uid);
    
    // Access user's enrolled courses
    const enrolledCourses = userData?.enrolledCourses || [];
    console.log('User enrolled in', enrolledCourses.length, 'courses');
    
    // Render courses
    const coursesContainer = document.getElementById('coursesList');
    coursesContainer.innerHTML = enrolledCourses
        .map(course => `
            <div class="course-card">
                <h3>${course.title}</h3>
                <p>Progress: ${course.progress}%</p>
            </div>
        `).join('');
});
```

---

### Example 3: Display Current User Info
```javascript
import { getCurrentUser } from '../js/firebase.js';

const user = getCurrentUser();
if (user) {
    document.getElementById('userName').textContent = user.displayName || user.email;
    document.getElementById('userEmail').textContent = user.email;
    document.getElementById('userAvatar').textContent = user.displayName?.[0] || '?';
}
```

---

### Example 4: Custom Data Fetching from Firestore
```javascript
import { db } from '../js/firebase.js';
import { collection, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

async function fetchUserCourses(userId) {
    try {
        const q = query(
            collection(db, 'courses'),
            where('enrolledUsers', 'array-contains', userId)
        );
        const snapshot = await getDocs(q);
        const courses = snapshot.docs.map(doc => doc.data());
        console.log('Found courses:', courses);
        return courses;
    } catch (error) {
        console.error('Error fetching courses:', error);
        return [];
    }
}
```

---

## Common Patterns

### Pattern 1: Protected Page Template
```html
<!DOCTYPE html>
<html>
<head>
    <title>Protected Page</title>
</head>
<body>
    <div id="content" style="display:none;">
        <!-- Your page content here -->
    </div>
    <div id="loading">Loading...</div>

    <script type="module">
        import { onAuthChange, fetchUserData } from '../js/firebase.js';

        onAuthChange(async (user) => {
            if (!user) {
                window.location.href = 'login.html';
                return;
            }

            const userData = await fetchUserData(user.uid);
            
            // Hide loading, show content
            document.getElementById('loading').style.display = 'none';
            document.getElementById('content').style.display = 'block';
            
            // Initialize with user data
            initPage(user, userData);
        });

        async function initPage(user, userData) {
            // Page initialization logic here
        }
    </script>
</body>
</html>
```

---

### Pattern 2: With Error Handling
```javascript
import { onAuthChange, fetchUserData } from '../js/firebase.js';

onAuthChange(async (user) => {
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    try {
        const userData = await fetchUserData(user.uid);
        
        if (!userData) {
            console.warn('No user profile found. Using defaults.');
            // Use default data
            initPage(user, getDefaultUserData());
            return;
        }

        initPage(user, userData);
    } catch (error) {
        console.error('Failed to load user data:', error);
        // Show error message to user
        showErrorToast('Failed to load your data. Please refresh.');
    }
});

function showErrorToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = 'position:fixed;top:24px;right:24px;background:#ff6b6b;color:white;padding:16px;border-radius:8px;z-index:9999;';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}

function getDefaultUserData() {
    return {
        stats: { coursesEnrolled: 0, hoursLearned: 0, skillsUnlocked: 0, currentStreak: 0 },
        skills: [],
        leaderboard: []
    };
}
```

---

### Pattern 3: Real-Time Updates
```javascript
import { onAuthChange, db } from '../js/firebase.js';
import { doc, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

onAuthChange((user) => {
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Listen to real-time updates
    const userDocRef = doc(db, 'users', user.uid);
    
    onSnapshot(userDocRef, (docSnapshot) => {
        if (docSnapshot.exists()) {
            const userData = docSnapshot.data();
            console.log('📡 Real-time update:', userData);
            updateUI(userData);
        }
    });
});

function updateUI(userData) {
    // Update page whenever Firestore data changes
    document.getElementById('stats').innerHTML = JSON.stringify(userData.stats);
}
```

---

## Implementation Checklist

- [ ] Import `onAuthChange` and `fetchUserData` in page script
- [ ] Call `onAuthChange()` on page load
- [ ] Redirect to login if no user
- [ ] Fetch user data via `fetchUserData(user.uid)`
- [ ] Use user data instead of hardcoded values
- [ ] Add try-catch for error handling
- [ ] Include fallback/default data
- [ ] Add console logging for debugging
- [ ] Test authentication flow
- [ ] Test page refresh persistence
- [ ] Test unauthorized access handling

---

## Debugging Checklist

**If dashboard shows demo data instead of user data:**
1. Open DevTools Console (F12)
2. Check for "✅ AUTH STATE: User logged in" message
3. Check for "📡 Fetching user data..." message
4. Check for Firestore errors in console
5. Open Firebase Console → Firestore → Users collection
6. Verify document exists for user's UID
7. Verify document schema matches expected format

**If user is redirected to login:**
1. Check if you're actually logged in (check Firebase console)
2. Check for "❌ AUTH STATE: No user logged in" message
3. Try logging in again
4. Check browser's localStorage for Firebase tokens
5. Open DevTools → Application → Local Storage

**If data doesn't persist after refresh:**
1. This should work automatically with `onAuthStateChanged()`
2. Check browser cookies/localStorage aren't being cleared
3. Check Firebase Auth persistence settings
4. Try using incognito/private mode
5. Check Firebase project settings

---

## Code Review Checklist

When updating other pages, ensure:

- [ ] Page uses `type="module"` in script tag
- [ ] Auth check is first thing on page load
- [ ] No demo data loads before auth check
- [ ] User UID is used for Firestore queries
- [ ] Error handling for missing Firestore data
- [ ] Console logs for debugging
- [ ] Graceful fallback to defaults
- [ ] Mobile responsive
- [ ] No hardcoded user names/data

---

## Performance Tips

1. **Cache user data in memory**
   ```javascript
   let cachedUserData = null;
   
   async function getUserData(uid) {
       if (cachedUserData && cachedUserData.uid === uid) {
           return cachedUserData;
       }
       cachedUserData = await fetchUserData(uid);
       return cachedUserData;
   }
   ```

2. **Avoid multiple Firestore queries**
   - Fetch all needed data in one document
   - Use subcollections sparingly

3. **Lazy load non-critical data**
   ```javascript
   // Load immediately
   const stats = userData.stats;
   
   // Load later
   setTimeout(() => {
       const recommendations = userData.recommendations;
   }, 1000);
   ```

4. **Use onSnapshot for real-time but not on every page**
   ```javascript
   // Good for dashboard
   onSnapshot(userDocRef, updateDashboard);
   
   // Not for static pages - use getDoc instead
   const doc = await getDoc(userDocRef);
   ```

---

## Security Best Practices

1. **Never expose UID in URLs** (unless unavoidable)
   ```javascript
   // ❌ BAD
   window.location.href = `profile.html?uid=${user.uid}`;
   
   // ✅ GOOD
   window.location.href = `profile.html`;
   // Then fetch logged-in user's UID from getCurrentUser()
   ```

2. **Always check authentication before accessing data**
   ```javascript
   // ❌ BAD
   const userData = await fetchUserData(urlParams.uid); // User could pass any UID

   // ✅ GOOD
   if (user.uid !== urlParams.uid && !isAdmin) {
       console.error('Unauthorized');
       return;
   }
   ```

3. **Set up Firestore Rules**
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{uid} {
         allow read: if request.auth.uid == uid;
         allow write: if request.auth.uid == uid;
       }
     }
   }
   ```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot read property of undefined" | Add `onAuthChange` check before accessing user properties |
| Dashboard shows "Alex" for all users | Change from hardcoded name to `user.displayName` |
| Data doesn't update after page refresh | Ensure `onAuthStateChanged()` is called on every page load |
| Firestore returns null | Verify user document exists in Firestore for that UID |
| 403 Permission Denied errors | Update Firestore security rules to allow authenticated reads |
| Console logs not showing | Ensure `type="module"` in script tag and imports are correct |

---

**Last Updated:** February 20, 2026  
**Version:** 1.0  
**Status:** ✅ Production Ready
