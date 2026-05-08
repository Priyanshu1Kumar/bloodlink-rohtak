# BloodLink Rohtak

A specialized life-saving blood donation platform connecting donors and medical centers in **Rohtak, Haryana**.

## Features

- **Dynamic Dashboard**: Personalized greetings and impact tracking for Rohtak donors.
- **Urgent Requests**: Real-time listing of blood shortages from verified regional hospitals.
- **Smart Map**: Interactive 3D Tactical Grid and Live Google Maps view of Rohtak's medical network.
- **AI Alerts**: GenAI-powered urgent shortage notification generator for administrators.
- **Seamless Booking**: Secure appointment scheduling with automated verification.

## How to Push to GitHub

1. Create a new repository on [GitHub](https://github.com/new).
2. Open your terminal in this project's root folder.
3. Run the following commands:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Rohtak Life-Saving Network"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

## Deployment to Firebase App Hosting

1. Push your code to GitHub (see above).
2. Go to the [Firebase Console](https://console.firebase.google.com/).
3. Navigate to **App Hosting** and click **Get Started**.
4. Connect your GitHub repository and follow the setup wizard.
5. Firebase will automatically detect Next.js and deploy your application to a global URL.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Database**: Firebase Firestore
- **Auth**: Firebase Authentication
- **AI**: Genkit with Google Gemini
- **Styling**: Tailwind CSS & ShadCN UI
