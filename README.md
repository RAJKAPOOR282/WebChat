# CodeChat

CodeChat is a production-ready private room chat application built with React, Vite, Tailwind CSS, and Firebase.

## Features

- User registration and login
- Email verification and forgot password
- Private rooms with unique room codes
- Real-time chat with Firestore listeners
- Profile updates with profile image upload
- Dark mode and light mode
- Protected routes and persistent sessions
- Room management with owner controls
- Message search, typing indicator, and online presence

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a Firebase project and configure Authentication, Firestore, and Storage.
3. Add environment variables in a `.env` file.
4. Start the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

Create a `.env` file in the project root with the following values:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## Firebase Setup

1. Go to the Firebase console and create a new project.
2. Enable Email/Password authentication in Authentication > Sign-in method.
3. Create a Firestore database in production or test mode.
4. Create a Storage bucket.
5. Copy Firebase config values into `.env`.

## Deployment

Use Firebase Hosting or a static host. For Firebase Hosting:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```
