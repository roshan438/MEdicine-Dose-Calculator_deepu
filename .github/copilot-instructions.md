# Medicine Dose Calculator - Setup Instructions

## ✅ Project Setup Complete

Your **Medicine Dose Calculator** React application has been successfully created with Firebase integration!

### 📋 Project Structure
```
src/
├── components/
│   ├── AdminPanel/          # Admin interface for managing medicines
│   │   ├── AdminPanel.jsx
│   │   ├── MedicineForm.jsx   (Add/Edit medicines)
│   │   ├── MedicineList.jsx   (View all medicines)
│   │   └── *.css
│   ├── Calculator/          # Public dose calculator
│   │   ├── Calculator.jsx
│   │   ├── DoseCalculator.jsx
│   │   └── *.css
│   └── Auth/                # Login authentication
│       ├── LoginPage.jsx
│       └── LoginPage.css
├── services/
│   ├── firebaseConfig.js    # Firebase configuration
│   └── firebaseService.js   # Firebase database operations
├── App.jsx                  # Main app component
└── main.jsx                 # Entry point
```

### 🚀 Quick Start

#### 1. **Configure Firebase**
- Go to [Firebase Console](https://console.firebase.google.com/)
- Create a new project or use an existing one
- Enable Firestore Database (create in test mode initially)
- Enable Email/Password Authentication
- Copy your Firebase config
- Create `.env` file in project root and add your credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

#### 2. **Start Development Server**
```bash
npm run dev
```
The app will open at http://localhost:3000

#### 3. **Create Admin Account**
- In Firebase Console, go to Authentication → Users
- Add a new user (email: admin@hospital.com, password: any password)
- Use these credentials to login to the admin panel

#### 4. **Add Medicines (Admin Only)**
- Login with admin credentials
- Click "Admin Panel"
- Add medicines with:
  - Name
  - Available strengths (500mg, 1000mg, etc.)
  - Age-based dosages
  - Frequency
  - Max daily dose
  - Warnings and notes

### 📱 Features

**Admin Interface:**
- ✏️ Add new medicines
- 🔄 Edit existing medicines
- 🗑️ Delete medicines
- 📊 View all medicines in database

**Public Calculator:**
- 🔍 Search and select medicines
- 📝 Enter patient age or weight
- 🧮 Auto-calculate appropriate dose
- ⚠️ Display warnings and notes

### 🔐 Authentication
- Firebase Email/Password Auth
- Admin login required for medicine management
- Public access for dose calculator (no login needed)

### 📦 Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### 🛢️ Database Schema (Firestore)

**Collection: medicines**
```javascript
{
  id: "string",           // Auto-generated
  name: "string",         // Medicine name
  frequency: "string",    // e.g., "Every 4-6 hours"
  maxDailyDose: "string", // e.g., "3000"
  maxDailyDoseUnit: "string", // e.g., "mg"
  warnings: "string",     // Safety warnings
  notes: "string",        // Additional notes
  dosageStrengths: [      // Available strengths
    {
      strength: "string",     // e.g., "500"
      unit: "string",         // e.g., "mg"
      dosageAmount: "string", // e.g., "1-2"
      dosageUnit: "string"    // e.g., "tablets"
    }
  ],
  ageGroups: [           // Age-based dosages
    {
      minAge: "number",      // e.g., 0
      maxAge: "number",      // e.g., 12
      dosage: "string",      // e.g., "10-15"
      unit: "string"         // e.g., "mg/kg"
    }
  ],
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

### 🌐 Deployment Options
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop `dist` folder
- **Firebase Hosting**: `firebase deploy`

### 🆘 Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- --port 3001
```

**Firebase connection issues?**
- Verify your `.env` file has correct credentials
- Check Firebase project settings
- Ensure Firestore is in "test mode" or rules allow read/write

**Medicines not showing?**
- Login to Firebase Console
- Check Firestore > Collections > medicines
- Verify documents have correct structure

### 📝 Next Steps
1. Configure Firebase credentials in `.env`
2. Create admin user in Firebase Console
3. Run `npm run dev`
4. Login and add medicines
5. Test the calculator interface
6. Deploy when ready!

### 📚 Resources
- [React Documentation](https://react.dev)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Vite Documentation](https://vitejs.dev)

---
**Happy coding! 🎉**
