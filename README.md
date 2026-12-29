# Panchangam Reminder

## Build the APK (use a computer)
1. Create a PRIVATE GitHub repository.
2. Unzip this project and upload its contents, including the .github folder.
   If .github is skipped: Add file > Create new file > name it .github/workflows/apk.yml and paste its contents.
3. Open Actions > Build APK > latest run. Download "panchang-apk", unzip, install the APK on your phone.

## Firebase (optional, for login)
1. console.firebase.google.com > new project (free Spark plan) > add a Web app.
2. Copy the config into www/config.js:  window.FIREBASE_CONFIG = { apiKey: "...", authDomain: "...", projectId: "...", appId: "..." };
3. Authentication > Sign-in method > enable Email/Password.
4. Firestore Database > Create > Rules:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}

5. After creating your own account: Authentication > Settings > User actions > turn off account creation.

## Google sign-in
1. Firebase > Project settings > Add app > Android, package name in.vishnu.panchang.
2. Add the SHA-1 and SHA-256 from SHA.txt.
3. Authentication > Sign-in method > enable Google.
4. Download google-services.json AFTER steps 2 and 3, and upload it beside package.json.

## Updating
All builds use debug.keystore, so new versions install over the old one. Keep the repository private.
