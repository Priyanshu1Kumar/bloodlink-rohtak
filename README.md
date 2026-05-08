
# 🚀 BloodLink Rohtak: GitHub Push Instructions

Follow these exact steps in your terminal to host your code on GitHub:

1. **Open the Terminal** in this project's root folder.
2. **Run these commands**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Rohtak Life-Saving Network"
   git branch -M main
   git remote add origin https://github.com/Priyanshu1Kumar/bloodlink-rohtak.git
   ```

3. **If you get a "git pull" recommendation**, run this:
   ```bash
   git pull origin main --rebase
   ```

4. **Final Push**:
   ```bash
   git push -u origin main
   ```

## 🛠 Troubleshooting: "Repository not found"
If you see the error `fatal: repository ... not found`, fix it with this command:
```bash
git remote set-url origin https://github.com/Priyanshu1Kumar/bloodlink-rohtak.git
git push -u origin main
```

## 🌐 Deployment to Firebase
Once your code is on GitHub:
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Navigate to **App Hosting** and click **Get Started**.
3. Connect your GitHub repository `Priyanshu1Kumar/bloodlink-rohtak`.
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
