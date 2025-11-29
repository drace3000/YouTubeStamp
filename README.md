# YouTubeStamp

A React + Node.js application for managing YouTube timestamps with Firebase Firestore integration.

## Project Structure

```
YoutubeStamp/
├── frontend/          # React frontend application (Vite)
├── backend/           # Node.js backend API (Express)
├── firebase.json      # Firebase hosting configuration
├── firestore.rules    # Firestore security rules
└── firestore.indexes.json  # Firestore indexes
```

## Technologies

- **Frontend**: React 18, Vite 7
- **Backend**: Node.js, Express
- **Database**: Firebase Firestore
- **Hosting**: Firebase Hosting

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Firebase account and project

### Firebase Setup

1. **Create a Firebase project** at [Firebase Console](https://console.firebase.google.com/)
   - Use project ID: `breakpoints-1153f` (or update `.firebaserc` if different)

2. **Enable Firestore Database**
   - Go to Firestore Database in Firebase Console
   - Create database in production mode
   - Deploy security rules (see Deployment section)

3. **Get Firebase Configuration**
   - Go to Project Settings > General
   - Scroll to "Your apps" section
   - Copy your Firebase config values

4. **Configure Environment Variables**
   ```bash
   cd frontend
   cp .env.template .env
   ```
   
   Edit `frontend/.env` and replace with your actual Firebase credentials:
   ```env
   VITE_API_KEY=your-actual-api-key
   VITE_AUTH_DOMAIN=your-project-id.firebaseapp.com
   VITE_PROJECT_ID=your-project-id
   VITE_STORAGE_BUCKET=your-project-id.appspot.com
   VITE_MESSAGING_SENDER_ID=your-messaging-sender-id
   VITE_APP_ID=your-app-id
   VITE_MEASUREMENT_ID=your-measurement-id
   ```

### Installation

Install all dependencies:

```bash
npm run install:all
```

Or install individually:

```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

### Development

Run both frontend and backend in development mode:

```bash
npm run dev
```

Or run them separately:

```bash
# Frontend only (http://localhost:3000)
npm run dev:frontend

# Backend only (http://localhost:5000)
npm run dev:backend
```

### Building

Build both frontend and backend:

```bash
npm run build
```

The frontend build will be output to `frontend/dist/`.

## Firebase Deployment

### Deploy Firestore Rules and Indexes

```bash
firebase deploy --only firestore
```

### Deploy to Firebase Hosting

1. Build the frontend:
   ```bash
   npm run build:frontend
   ```

2. Deploy to Firebase Hosting:
   ```bash
   firebase deploy --only hosting
   ```

3. Or deploy everything:
   ```bash
   firebase deploy
   ```

## Features

- ✅ Create, Read, Update, Delete (CRUD) operations for CallSigns
- ✅ Real-time data sync with Firebase Firestore
- ✅ Responsive UI with modern React hooks
- ✅ Form validation and error handling
- ✅ Loading states and user feedback

## Security Notes

⚠️ **IMPORTANT**: The default Firestore rules allow public read/write access for development purposes. 

For production:
1. Enable Firebase Authentication
2. Update `firestore.rules` to require authentication:
   ```
   allow read, write: if request.auth != null;
   ```
3. Implement authentication in your frontend

## Troubleshooting

### Firebase not connecting
- Verify all environment variables are set correctly in `frontend/.env`
- Check browser console for Firebase initialization errors
- Ensure Firebase project exists and Firestore is enabled

### Build fails
- Clear node_modules and reinstall: `rm -rf node_modules && npm run install:all`
- Check Node.js version: `node -v` (should be v18+)

### Firestore permission denied
- Deploy Firestore rules: `firebase deploy --only firestore:rules`
- Check rules in Firebase Console

