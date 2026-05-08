# 🚀 BloodLink Rohtak: GitHub Push Instructions

Follow these exact steps in your terminal to host your code on GitHub:

1. **Create a new repo** on [GitHub](https://github.com/new) (e.g., `bloodlink-rohtak`).
2. **Open the Terminal** in this project's root folder.
3. **Run these commands**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Rohtak Life-Saving Network"
   git branch -M main
   # IMPORTANT: Replace the URL below with YOUR actual GitHub repository URL
   # You can find this URL by clicking the green "Code" button on your GitHub repo page
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

## 🛠 Troubleshooting: "Repository not found"
If you see the error `fatal: repository ... not found`, it's because the remote URL is still using placeholders. Fix it with these commands:

1. **Copy your actual URL** from GitHub (e.g., `https://github.com/amit/bloodlink-rohtak.git`).
2. **Run this in the terminal**:
   ```bash
   git remote set-url origin PASTE_YOUR_COPIED_URL_HERE
   git push -u origin main
   ```

## 🌐 Deployment to Firebase
Once your code is on GitHub:
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Navigate to **App Hosting** and click **Get Started**.
3. Connect your GitHub repository.
4. Firebase will automatically deploy your Next.js app to a live global URL.

## ✨ Features
- **Dynamic Dashboard**: Personalized greetings for Rohtak donors.
- **Urgent Requests**: Real-time listing of blood shortages from regional hospitals.
- **Dual Map View**: Switch between **Live Google Maps** and a **3D Tactical Grid**.
- **AI Alert Dispatcher**: GenAI-powered urgent shortage notification generator.
- **Smart Appointments**: Secure scheduling for Rohtak donors.

## 🛠 Tech Stack
- **Framework**: Next.js 15
- **Database**: Firebase Firestore
- **Auth**: Firebase Authentication
- **AI**: Genkit with Google Gemini
- **Styling**: Tailwind CSS & ShadCN UI
