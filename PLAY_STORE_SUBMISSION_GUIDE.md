# 🚀 Google Play Store Submission Guide for Storyland

This guide contains everything you need to package, configure, and publish **Storyland** to the Google Play Store, with full compliance under Google Play's **Families Policy (Ages 4–10)**.

---

## 📋 1. Quick Technical Readiness Checklist

All code requirements have been pre-configured in the repository:
- [x] **App ID**: `com.storyland.app` (in `apps/mobile/app.json`)
- [x] **Version**: `1.0.0` with `versionCode: 1`
- [x] **Permissions**: Explicitly empty `permissions: []` with `AD_ID` blocked (COPPA compliance)
- [x] **Persistence**: `@react-native-async-storage/async-storage` saves reading progress and chosen age across launches
- [x] **Parental Gate**: In-app math challenge protects outbound links
- [x] **Privacy Policy**: Ready in `apps/web/src/app/privacy/page.tsx` (or for `shahid.co.in/privacy`)
- [x] **Build Profile**: `eas.json` configured for Android release App Bundle (`.aab`)

---

## 🛠️ 2. Build the Release Bundle (`.aab`)

Google Play requires the **Android App Bundle (.aab)** format, built with release signing.

### Step 2.1: Install and Log In to EAS CLI
Open a terminal (Git Bash or PowerShell) and run:
```bash
npm install -g eas-cli
eas login
```
*(If you do not have an Expo account, create one free at [expo.dev](https://expo.dev)).*

### Step 2.2: Trigger the Production Build
Navigate to the mobile directory and trigger EAS Build:
```bash
cd "c:\Users\user\Desktop\Children stories\apps\mobile"
eas build -p android --profile production
```

* When asked: `Generate a new Android Keystore?`
  👉 **Select `YES`** (Expo will safely generate and store your release signing key in the cloud).
* When the build finishes, EAS will provide a direct download link for your production `.aab` file.

---

## 📝 3. Google Play Console Store Listing Copy

Copy and paste these exact texts into Google Play Console (**Store presence > Main store listing**):

### App Name (Max 30 characters)
```text
Storyland: Children's Stories
```

### Short Description (Max 80 characters)
```text
Beautiful illustrated moral stories and bedtime fables for children ages 4 to 10.
```

### Full Description (Max 4000 characters)
```text
Welcome to Storyland — where classic tales inspire young hearts and curious minds!

Storyland is a beautifully illustrated, distraction-free digital storybook created specifically for children aged 4 to 10. Designed with a warm claymorphism aesthetic, Storyland lets children read at their own pace or listen to gentle voice narration.

🌟 WHY PARENTS & CHILDREN LOVE STORYLAND:

• 10 CLASSIC MORAL FABLES: Includes timeless favorites such as The Honest Woodcutter, The Tortoise and the Hare, The Lion and the Mouse, The Thirsty Crow, The Boy Who Cried Wolf, and more.
• ON-DEVICE VOICE NARRATION: Turn any story into an audiobook with natural, synchronized page-by-page narration.
• 100% KID-SAFE & PRIVATE: Zero ads, zero tracking, zero personal data collection, and no in-app purchases.
• WORKS FULLY OFFLINE: Perfect for bedtime, car rides, flights, and quiet time — no internet connection required once downloaded.
• GENTLE PROGRESS & CELEBRATIONS: Children earn celebratory stars and track completed fables to encourage positive reading habits.
• AGE-ADAPTED EXPERIENCE: Stories categorized for ages 4–5, 6–7, and 8–10.

📖 CORE STORIES INCLUDED:
1. The Honest Woodcutter (Honesty)
2. The Thirsty Crow (Cleverness)
3. The Tortoise and the Hare (Perseverance)
4. The Lion and the Mouse (Kindness)
5. The Boy Who Cried Wolf (Trust & Truth)
6. The Ant and the Grasshopper (Preparation)
7. The Fox and the Grapes (Contentment)
8. The Wolf in Sheep's Clothing (Wisdom)
9. The Golden Goose (Patience & Gratitude)
10. The Bundle of Sticks (Unity & Family)

Give your child the gift of wonder, wisdom, and the joy of reading with Storyland!
```

---

## 🎨 4. Store Graphic Assets

In **Store presence > Main store listing**, upload the following graphics:

| Asset | Requirement | Source File / Status |
| :--- | :--- | :--- |
| **App Icon** | 512 x 512 PNG, max 1MB | Ready: `apps/mobile/assets/android-icon-foreground.png` or `assets/icon.png` |
| **Feature Graphic** | 1024 x 500 PNG/JPEG, no alpha | Needs a 1024x500 banner with the Storyland logo and cover art |
| **Phone Screenshots** | Min 2, Max 8 (16:9 or 9:16) | Capture screenshots of Onboarding, Home, Story Detail, and Reader |
| **Tablet Screenshots** | 7-inch & 10-inch screenshots | Recommended for tablet eligibility |

---

## 🛡️ 5. App Content & Policy Declarations (Crucial for Kids Apps)

Under Google Play Console > **Policy and programs > App content**, complete each questionnaire with these answers:

### 1. Privacy Policy
* **URL**: Supply your hosted link (e.g. `https://shahid.co.in/privacy`).

### 2. Ads
* Question: *Does your app contain ads?*
* Answer: **No, my app does not contain ads.**

### 3. App Access
* Answer: **All functionality is available without special access restrictions** (no login credentials needed).

### 4. Content Rating (IARC Questionnaire)
* Category: **Consumer / Entertainment / Educational**
* Violence, Bad Language, Sensitive Topics: Answer **NO** to all questions.
* Expected result: **PEGI 3 / ESRB Everyone (E)**.

### 5. Target Audience and Content (Families Policy)
* **Target Age Groups**: Check **4–5**, **6–7**, and **8–10**.
* Question: *Could your app unintentionally appeal to children?* -> **Yes (It is directly intended for children).**
* Question: *Neutral age screen?* -> The app lets children or parents select their age band on first launch.
* Under the Families Policy commitment, ensure you check that your app adheres to all Family Policy requirements.

### 6. Data Safety
* Question: *Does your app collect or share any user data?*
* Answer: **No** (Storyland does not collect or share any user data).
* Question: *Is all of the user data collected by your app encrypted in transit?* -> Not applicable (No data collected).
* Security practices: Confirm that the app does not collect personal identifiers.

### 7. Advertising ID (AAID)
* Question: *Does your app use Advertising ID?*
* Answer: **No** (The AD_ID permission is blocked in our configuration).

---

## 🚀 6. Submitting the Release

1. Go to **Release > Production** (or **Testing > Closed testing** if you want to test with 12 testers first).
2. Click **Create new release**.
3. Upload the `.aab` file generated by EAS.
4. Set Release Name: `1.0.0 (1)`.
5. Enter Release Notes:
   ```text
   Initial release of Storyland featuring 10 illustrated moral fables, on-device voice narration, and an ad-free offline storybook experience for children.
   ```
6. Click **Next** > **Save and Review**.
7. Click **Start rollout to Production**!
