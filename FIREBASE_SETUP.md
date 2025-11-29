# Firebase Setup Instructions

## ✅ Completed Configuration Updates

The following files have been updated to fix Firebase integration issues:

1. ✅ `frontend/src/firebase.js` - Updated to use Vite environment variables
2. ✅ `firebase.json` - Fixed hosting path to point to `frontend/dist`
3. ✅ `firestore.rules` - Created security rules for Firestore
4. ✅ `firestore.indexes.json` - Created index configuration
5. ✅ `frontend/src/services/callSignsService.js` - Enhanced error handling
6. ✅ `README.md` - Updated with comprehensive setup instructions

## 🔧 Action Required: Configure Your Environment

### Step 1: Get Your Firebase Credentials

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Open your project: **breakpoints-1153f**
3. Click the gear icon ⚙️ > **Project settings**
4. Scroll down to "Your apps" section
5. If you haven't added a web app yet:
   - Click "Add app" > Web icon (</>)
   - Register the app with a nickname
6. Copy the Firebase config object

### Step 2: Create Your .env File

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Create a `.env` file by copying the template:
   ```bash
   cp .env.template .env
   ```
   
   **Or manually create** `frontend/.env` with these contents:
   
   ```env
   VITE_API_KEY=your-actual-api-key-here
   VITE_AUTH_DOMAIN=breakpoints-1153f.firebaseapp.com
   VITE_PROJECT_ID=breakpoints-1153f
   VITE_STORAGE_BUCKET=breakpoints-1153f.appspot.com
   VITE_MESSAGING_SENDER_ID=your-actual-sender-id
   VITE_APP_ID=your-actual-app-id
   VITE_MEASUREMENT_ID=your-actual-measurement-id
   ```

3. Replace the placeholder values with your actual Firebase credentials from Step 1

### Step 3: Enable Firestore Database

1. In Firebase Console, go to **Firestore Database**
2. Click **Create database**
3. Select **Start in production mode** (we'll deploy custom rules next)
4. Choose your preferred location (e.g., `us-central1`)
5. Click **Enable**

### Step 4: Deploy Firestore Rules and Indexes

From your project root directory:

```bash
# Deploy both rules and indexes
firebase deploy --only firestore

# Or deploy separately:
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
```

**Note:** The current rules allow public read/write access for development. See "Security Considerations" below.

### Step 5: Test Your Application

1. Install dependencies (if not already done):
   ```bash
   npm run install:all
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000)

4. Try adding a CallSign to verify Firebase connection

5. Check the browser console - you should see Firebase config logs (in dev mode only)

## 🛡️ Security Considerations

### Current Setup (Development)

The default `firestore.rules` allows public read/write access:

```javascript
allow read: if true;
allow write: if true;
```

⚠️ **This is NOT secure for production!**

### Recommended Production Setup

1. **Enable Firebase Authentication:**
   - Go to Firebase Console > Authentication
   - Enable Email/Password or other providers
   
2. **Update Firestore Rules:**
   
   Edit `firestore.rules`:
   ```javascript
   rules_version = '2';
   
   service cloud.firestore {
     match /databases/{database}/documents {
       match /CallSigns/{document=**} {
         // Require authentication for all operations
         allow read, write: if request.auth != null;
         
         // Optional: Add data validation
         allow create, update: if request.auth != null 
           && request.resource.data.keys().hasAll(['CallSign', 'FirstName', 'LastName'])
           && request.resource.data.CallSign is string
           && request.resource.data.FirstName is string
           && request.resource.data.LastName is string;
       }
     }
   }
   ```

3. **Add Authentication to Frontend:**
   - Install Firebase Auth in your React components
   - Add login/signup forms
   - Protect routes requiring authentication

4. **Deploy Updated Rules:**
   ```bash
   firebase deploy --only firestore:rules
   ```

## 🚀 Deployment to Firebase Hosting

1. **Build the frontend:**
   ```bash
   npm run build:frontend
   ```

2. **Deploy to Firebase Hosting:**
   ```bash
   firebase deploy --only hosting
   ```

3. **Deploy everything (Hosting + Firestore):**
   ```bash
   firebase deploy
   ```

Your app will be available at: `https://breakpoints-1153f.web.app`

## 🔍 Troubleshooting

### "Firebase: Error (auth/configuration-not-found)"
- Ensure you've created the `.env` file in the `frontend` directory
- Verify all VITE_ variables are set correctly
- Restart the dev server after creating/modifying `.env`

### "Missing or insufficient permissions"
- Deploy Firestore rules: `firebase deploy --only firestore:rules`
- Check rules in Firebase Console > Firestore Database > Rules tab

### "The query requires an index"
- Deploy indexes: `firebase deploy --only firestore:indexes`
- Or create indexes via the link shown in the browser console error

### Console shows "undefined" for environment variables
- Ensure you're using `VITE_` prefix (not `REACT_APP_`)
- Restart Vite dev server after adding `.env` file
- Check `.env` file is in the `frontend` directory

### Build works but hosted site shows Firebase welcome page
- Ensure `firebase.json` points to `frontend/dist`
- Run `npm run build:frontend` before deploying
- Check that `frontend/dist/index.html` exists

## 📝 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_KEY` | Firebase API key | `AIzaSyC...` |
| `VITE_AUTH_DOMAIN` | Firebase auth domain | `yourproject.firebaseapp.com` |
| `VITE_PROJECT_ID` | Firebase project ID | `yourproject` |
| `VITE_STORAGE_BUCKET` | Cloud Storage bucket | `yourproject.appspot.com` |
| `VITE_MESSAGING_SENDER_ID` | FCM sender ID | `123456789` |
| `VITE_APP_ID` | Firebase app ID | `1:123...:web:abc...` |
| `VITE_MEASUREMENT_ID` | Google Analytics ID | `G-ABC123DEF` |

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Vite Environment Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Firebase Authentication](https://firebase.google.com/docs/auth/web/start)

## ✅ Verification Checklist

- [ ] Firebase project exists (breakpoints-1153f)
- [ ] Firestore Database is enabled
- [ ] `frontend/.env` file created with actual credentials
- [ ] Firestore rules deployed
- [ ] Firestore indexes deployed
- [ ] Dev server starts without errors
- [ ] Can add/edit/delete CallSigns in the UI
- [ ] No console errors related to Firebase

