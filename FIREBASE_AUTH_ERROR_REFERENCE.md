# 🚨 Firebase Auth Error Quick Reference
**Quick diagnosis & fixes for 15+ Firebase auth errors**

---

## 🔴 Error Reference Table

### **Login Errors**

| Error Code | Message | Cause | Fix |
|------------|---------|-------|-----|
| `auth/user-not-found` | 🔍 No account found with this email. | Email doesn't exist in Firebase | Sign up new account |
| `auth/wrong-password` | 🔑 Incorrect password. Try again. | Wrong password for email | Reset password or check spelling |
| `auth/invalid-credential` | 🔑 Invalid email or password. | Email/password combo wrong | Check both email and password |
| `auth/invalid-email` | 📧 Please enter a valid email address. | Email format invalid | Enter valid email (user@example.com) |
| `auth/user-disabled` | 🚫 Account disabled. | Admin disabled this account | Contact support |

### **Signup Errors**

| Error Code | Cause | Fix |
|------------|-------|-----|
| `auth/email-already-in-use` | Email already registered | Use different email or login |
| `auth/weak-password` | Password < 6 characters | Use 6+ character password |
| `auth/invalid-email` | Email format wrong | Use valid email format |
| `auth/operation-not-allowed` | Email/Password not enabled in Firebase | Enable in Firebase Console > Auth > Sign-in method |

### **OAuth Errors**

| Error Code | Cause | Fix |
|------------|-------|-----|
| `auth/popup-closed-by-user` | User closed OAuth popup | Not an error - user cancelled |
| `auth/cancelled-popup-request` | Popup cancelled | User closed signin window |
| `auth/operation-not-allowed` | OAuth not enabled in Firebase | Enable Google/GitHub in Firebase Console |
| `auth/account-exists-with-different-credential` | Email exists but via different method | Login with original method |

### **System Errors**

| Error Code | Cause | Fix |
|------------|-------|-----|
| `auth/internal-error` | Firebase internal error | 1. Check authorized domains 2. Check network 3. Refresh page |
| `auth/network-request-failed` | Network unreachable | Check internet connection |
| `auth/too-many-requests` | Rate limited (too many attempts) | Wait 15 minutes, try again |
| `auth/unauthorized-domain` | Domain not authorized in Firebase | Add domain to Firebase Console > Auth > Authorized domains |
| `auth/cors-not-allowed` | Cross-origin request blocked | Same as unauthorized-domain |

---

## 🔍 Quick Diagnosis

### **Symptom: "Internal Error" on Login**
```
1. Check browser console (F12 > Console)
2. Look for exact error code: auth/XXX
3. If using deployed domain:
   → Go Firebase Console > Authentication > Settings
   → Scroll to "Authorized domains"
   → Check if YOUR domain is listed
   → If not, click "Add domain" and paste your domain
4. Try login again
```

### **Symptom: "User Not Found"**
```
1. Verify email was typed correctly
2. Check Firebase Console > Authentication > Users
3. Look for the email in list
4. If not there:
   → User needs to sign up first
   → OR using wrong Firebase project
5. Ask user to sign up if new
```

### **Symptom: "Wrong Password"**
```
1. Check CAPS LOCK not on
2. Verify password was typed correctly (no autocorrect issues)
3. If sure password is correct but still fails:
   → Ask user to use "Forgot Password" to reset
4. Check password meets minimum (6 characters)
```

### **Symptom: Sessions Lost on Refresh**
```
1. Check Firebase initialization includes:
   setPersistence(auth, browserLocalPersistence)

2. Check browser allows localStorage:
   → Press F12 > Application > Storage
   → Check "Local Storage" is not blocked
   → Check "Cookies" are enabled

3. If using private browsing:
   → Switch to normal window (private blocks localStorage)

4. Clear browser cache:
   → F12 > Application > Clear all
   → Try login again
```

### **Symptom: Popup Doesn't Open for Google/GitHub**
```
1. Check popup blocker:
   → Click address bar (top of browser)
   → Look for popup blocker icon/message
   → Click it > "Allow popups for..."

2. Check OAuth enabled in Firebase:
   → Firebase Console > Authentication > Sign-in method
   → Google: toggle should be ON (blue)
   → GitHub: toggle should be ON (blue)

3. For GitHub specifically:
   → Firebase Console > GitHub > Configure
   → Copy Client ID & Secret to github.com settings
   → Add credentials to Firebase

4. Check domain authorized:
   → Firebase Console > Auth > Settings
   → Add domain to "Authorized domains"
```

---

## 🛠️ Common Fixes

### **Fix #1: Add Authorized Domain**
```
1. Go to https://console.firebase.google.com
2. Select your project
3. Click "Authentication" (left menu)
4. Click "Settings" tab (top right)
5. Scroll down to "Authorized domains"
6. Click "Add domain"
7. Paste your domain:
   - localhost:3000 (local dev)
   - myapp.com (production)
   - myapp.netlify.app (if Netlify)
8. Click "Save"
9. Refresh your app
10. Try login again
```

### **Fix #2: Enable Email/Password Auth**
```
1. Go to Firebase Console > Authentication
2. Click "Sign-in method" tab
3. Find "Email/Password"
4. Click it
5. Toggle "Enable" to ON (blue)
6. Click "Save"
```

### **Fix #3: Enable Google OAuth**
```
1. Go to Firebase Console > Authentication > Sign-in method
2. Find "Google"
3. Click it
4. Toggle "Enable" to ON (blue)
5. Select email from dropdown
6. Click "Save"
```

### **Fix #4: Enable GitHub OAuth**
```
1. Go to firebase Console > Authentication > Sign-in method
2. Find "GitHub"
3. Click it
4. Go to github.com/settings/developers/oauth-apps
5. Create new app (or get existing credentials)
6. Copy Client ID to Firebase
7. Copy Client Secret to Firebase
8. Paste OAuth redirect URI from Firebase back to GitHub
9. Click "Save" in Firebase
```

### **Fix #5: Enable Browser localStorage**
```
Firefox private mode:
1. about:config (in address bar)
2. Search: privacy.trackingprotection
3. Toggle OFF

Chrome:
1. Settings > Privacy > Cookies and other data
2. Ensure cookies enabled

Safari:
1. Preferences > Privacy > Block all cookies
2. Check if set to Block, change to Allow
```

---

## 🧪 Debug Commands

Copy-paste into browser console (F12) to test:

### **Test 1: Check Auth Module**
```javascript
console.log('Firebase auth loaded:', typeof firebase !== 'undefined');
```

### **Test 2: Check If User Logged In**
```javascript
console.log('Current user:', firebase.auth().currentUser);
```

### **Test 3: Check localStorage**
```javascript
console.log('localStorage working:', localStorage.getItem('test') === null);
localStorage.setItem('test', 'value');
console.log('localStorage test:', localStorage.getItem('test'));
```

### **Test 4: Simulate Login (if Firebase module imported)**
```javascript
// After importing firebase module (customize values):
await loginWithEmail('test@example.com', 'password123');
```

### **Test 5: Check Network Requests**
```
1. Press F12
2. Click "Network" tab
3. Try to login
4. Look for requests to:
   - securetoken.googleapis.com
   - identitytoolkit.googleapis.com
5. Right-click > "Copy > Copy as cURL"
6. Paste in terminal to see request details
```

---

## 🎯 Priority Fix Order

**If auth is completely broken:**

1. ⏫ **Check authorized domains** (80% of issues)
   - Firebase Console > Auth > Settings > Authorized domains

2. ⏫ **Check email/password enabled** (10% of issues)
   - Firebase Console > Auth > Sign-in method > Email/Password (ON?)

3. ⏫ **Check network requests** (5% of issues)
   - Browser DevTools > Network tab > check for errors

4. ⏫ **Check browser storage** (3% of issues)
   - DevTools > Application > Check localStorage/cookies enabled

5. ⏫ **Check Firebase project** (2% of issues)
   - Are you using correct project? Check URL in Firebase Console

---

## 📋 Checklist for Each Error Type

### **If you see `auth/internal-error`:**
- [ ] Domain in authorized list?
- [ ] Email/password enabled?
- [ ] Can you see network requests?
- [ ] Is localStorage enabled?
- [ ] Try different network (WiFi vs mobile)?
- [ ] Try different browser?
- [ ] Check Firebase status page?

### **If you see `auth/unauthorized-domain`:**
- [ ] Go to Firebase Console
- [ ] Click Authentication > Settings
- [ ] Scroll to "Authorized domains"
- [ ] Click "Add domain"
- [ ] Add your current domain
- [ ] Refresh page
- [ ] Try again

### **If you see `auth/user-not-found`:**
- [ ] Email spelled correctly?
- [ ] Is account in Firebase Console > Users?
- [ ] Try signing up with email?
- [ ] Using correct Firebase project?

### **If you see `auth/wrong-password`:**
- [ ] CAPS LOCK off?
- [ ] Try Forgot Password?
- [ ] Password 6+ characters?
- [ ] No autocorrect errors?

### **If you see `auth/weak-password`:**
- [ ] Use 6+ character password?
- [ ] Try: password123 (6 chars + number)?
- [ ] Try: MyP@ss (6+ with special char)?

### **If popup doesn't open (Google/GitHub):**
- [ ] Popup blocked? (Check address bar)
- [ ] OAuth enabled in Firebase?
- [ ] Domain authorized?
- [ ] Private browsing? (disable)
- [ ] Try different browser?

---

## 🚨 Emergency Troubleshooting

**Everything is broken, nothing works:**

1. **Clear everything:**
   ```
   browser DevTools > Application > Clear all
   Refresh page
   ```

2. **Check Firebase project:**
   ```
   Firebase Console URL:
   https://console.firebase.google.com/project/YOUR_PROJECT/auth
   
   Is YOUR_PROJECT correct?
   Should be: vision-developerz-f630e
   ```

3. **Check config values:**
   ```
   js/firebase.js > firebaseConfig object
   Does projectId match Firebase Console?
   ```

4. **Check network:**
   ```
   Try: https://identitytoolkit.googleapis.com (should reach)
   If can't reach: network/firewall issue
   ```

5. **Try incognito/private mode:**
   ```
   Open in new incognito window
   If works in incognito: cache/extension issue in normal mode
   ```

6. **Check browser console:**
   ```
   F12 > Console tab
   Look for RED error messages (not yellow warnings)
   Copy error message
   Post to GitHub issues with context
   ```

---

## 💡 Pro Tips

**Tip 1: Save error screenshots**
```
When error happens:
1. Press F12 > Console
2. Right-click > Save as...
3. Attach when posting issues
```

**Tip 2: Check multiple domains**
```
If localhost works but deployed fails:
→ Authorized domains missing your deployed domain
→ Add both:
   - localhost:3000
   - yourdomain.com
   - www.yourdomain.com
```

**Tip 3: Test with test account**
```
Create test account in Firebase Console:
1. Go to Authentication > Users
2. Create user button (top right)
3. Enter test@example.com / password123
4. Use this for testing instead of creating accounts
```

**Tip 4: Monitor with console logs**
```
Your code should have:
console.log('🔐 Login attempt:', email);
console.log('✅ Login success:', user.email);
console.error('❌ Login failed:', error.code);

Check these logs first when debugging
```

---

## 📞 Getting Help

**When asking for help, provide:**

1. Exact error code: `auth/XXX-YYY`
2. What you were doing when it happened
3. Browser console screenshot (F12 > Console)
4. Current URL you're testing on
5. Have you added domain to authorized list? (Yes/No)
6. Minimal code example showing the error

**Sharing code:**
```javascript
// Don't include actual credentials
❌ apiKey: "AIzaSyA-..."
✅ apiKey: "[REDACTED]"

❌ authDomain: "vision-developerz-f630e.firebaseapp.com"
✅ authDomain: "[project].firebaseapp.com"
```

---

## ✅ All Fixed / Next Steps

- [ ] Read [FIREBASE_AUTH_DEBUG_GUIDE.md](FIREBASE_AUTH_DEBUG_GUIDE.md) for detailed guide
- [ ] Check [FIREBASE_AUTH_FIX_REPORT.md](FIREBASE_AUTH_FIX_REPORT.md) for what was fixed
- [ ] Add your domain to Firebase authorized list
- [ ] Test login with test account
- [ ] Monitor console for ✅ or ❌ messages
- [ ] Deploy and retest

---

**Last Updated:** February 20, 2026  
**Firebase SDK:** v10.8.0  
**Confidence:** 95%+
