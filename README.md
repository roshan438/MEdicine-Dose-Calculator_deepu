# Medicine Dose Calculator

A React-based application for calculating medicine doses with a hospital-specific admin interface and public calculator.

## Features

- **Admin Panel**: Manage medicines (add, edit, delete)
- **Weight-Based Calculation**: Automatic dose calculation using mg/kg formula
- **Public Calculator**: Calculate doses without authentication
- **Firebase Integration**: Cloud database and authentication
- **Real-time Sync**: Updated medicine data across all users

## Tech Stack

- React 18
- Vite
- Firebase (Firestore & Auth)
- CSS3

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase project account

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with Firebase credentials:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

4. Start development server:
```bash
npm run dev
```
Opens at http://localhost:3000

5. Build for production:
```bash
npm run build
```

## How It Works

### Admin Setup
1. Login with admin credentials
2. Go to Admin Panel
3. Click "Add New Medicine"
4. Enter medicine details including weight-based formula
5. Medicine is saved to Firestore

### Public Calculator
1. User selects medicine from list
2. Enters patient weight in kg
3. Selects available strength
4. System calculates:
   - Total dose in mg based on kg × formula
   - Converts to number of tablets/units based on selected strength
5. Displays recommended dose with frequency and warnings

## Example 1: Per-Dose Formula - Paracetamol

### Step 1: Medicine Basics
- **Name**: Paracetamol
- **Frequency**: Every 4-6 hours
- **Max Daily Dose**: 3000 mg

### Step 2: Available Strengths
Add multiple strength options:
- 500 mg tablets
- 250 mg syrup (per 5ml)
- 100 mg/ml solution

### Step 3: Weight-Based Dosage Formula
Set the calculation formula:
- **Dosage**: 15-20 (mg per kg)
- **Unit**: mg/kg (per dose)
- **Age Range**: 0-18 years

### Step 4: Example Calculation
When a **60 kg patient** comes in:
1. Formula: 15-20 mg/kg (per-dose)
2. Total dose: 60 × 15-20 = **900-1200 mg** per dose
3. If 500mg tablets selected: 900-1200 ÷ 500 = **1.8-2.4 tablets** → Give **2 tablets**
4. Frequency: Every 4-6 hours
5. Max daily: 3000 mg

---

## Example 2: Daily Dosage Formula - Ampicillin

For medicines like Ampicillin where dosage is given as **daily total** that needs to be divided by frequency:

### Step 1: Medicine Basics
- **Name**: Ampicillin
- **Frequency**: Every 6 hours (= 4 times daily)
- **Max Daily Dose**: 250 mg

### Step 2: Available Strengths
- 250 mg capsules
- 500 mg capsules
- 125 mg/5ml suspension

### Step 3: Weight-Based Dosage Formula
- **Dosage**: 50-75 (daily total)
- **Unit**: mg/kg/day (daily total - automatically divides by frequency)
- **Age Range**: 0-18 years

### Step 4: Example Calculation
For a **30 kg child**:
1. Formula: 50-75 mg/kg/day
2. Total daily dose: 30 × 50-75 = **1500-2250 mg** per day
3. Frequency: Every 6 hours = 4 times daily
4. Per-dose: 1500-2250 ÷ 4 = **375-562.5 mg** per dose
5. If 250mg capsules selected: 375-562.5 ÷ 250 = **1.5-2.25** → Give **2 capsules** per dose
6. Final instruction: **Give 2 capsules every 6 hours** (8 capsules per day)

---

## Key Differences

| Aspect | Per-Dose (mg/kg) | Daily Total (mg/kg/day) |
|--------|-----------------|------------------------|
| Formula Type | `mg/kg` | `mg/kg/day` |
| What it Means | Direct per-dose amount | Total for entire day |
| Frequency Used | No | Yes - divides by dose count |
| Example | Paracetamol 15-20 mg/kg | Ampicillin 50-75 mg/kg/day |
| Use Case | Common antibiotics, analgesics | Some antibiotics needing divided doses |


## Project Structure

```
src/
├── components/
│   ├── AdminPanel/
│   │   ├── MedicineForm.jsx       (Add/Edit medicines)
│   │   ├── MedicineList.jsx       (View all medicines)
│   │   └── AdminPanel.jsx
│   ├── Calculator/
│   │   ├── DoseCalculator.jsx     (Dose calculation logic)
│   │   └── Calculator.jsx         (Medicine selector)
│   └── Auth/
│       └── LoginPage.jsx           (Firebase auth)
├── services/
│   ├── firebaseConfig.js          (Firebase setup)
│   └── firebaseService.js         (Database operations)
├── App.jsx
├── main.jsx
└── App.css
```

## Database Schema (Firestore)

**Collection: medicines**
```javascript
{
  id: "auto-generated",
  name: "Paracetamol",
  frequency: "Every 4-6 hours",
  maxDailyDose: "3000",
  maxDailyDoseUnit: "mg",
  warnings: "Not suitable for patients with liver issues",
  notes: "Can be taken with or without food",
  
  // Different strengths available
  dosageStrengths: [
    {
      strength: "500",
      unit: "mg",
      dosageAmount: "1-2",
      dosageUnit: "tablets"
    },
    {
      strength: "250",
      unit: "mg",
      dosageAmount: "5-10",
      dosageUnit: "ml"
    }
  ],
  
  // Weight-based formula for automatic calculation
  ageGroups: [
    {
      minAge: 0,
      maxAge: 18,
      dosage: "15-20",        // dose amount range
      unit: "mg/kg"           // or "mg/kg/day" for daily totals
    }
  ],
  
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

### Unit Types in ageGroups

| Unit | Meaning | Example | Auto-Division |
|------|---------|---------|----------------|
| `mg/kg` | Dose amount per kg (per dose) | 15-20 mg/kg | No - direct dose |
| `mg/kg/day` | Total daily amount per kg | 50-75 mg/kg/day | Yes - divided by frequency |
| `mg/kg/dose` | Same as mg/kg (per dose) | 15-20 mg/kg/dose | No - direct dose |

When **frequency is "Every 6 hours"**:
- `mg/kg` → Uses as-is (15-20 mg per dose)
- `mg/kg/day` → Divides by 4 (every 6 hrs = 4 times/day): 12.5-18.75 mg per dose

## Configuration

### Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firestore Database (start in test mode)
4. Enable Email/Password Authentication
5. Copy credentials to `.env` file

### Create Admin User
In Firebase Console:
1. Go to Authentication → Users
2. Click "Add User"
3. Enter email and password
4. Use these credentials to login

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Troubleshooting

**Dose calculation not working?**
- Ensure weight-based dosage has unit "mg/kg"
- Check medicine has dosage strengths configured
- Verify ageGroups min/max age includes patient age

**Firebase connection issues?**
- Verify `.env` credentials are correct
- Check Firestore is enabled in Firebase Console
- Ensure database rules allow read/write in test mode

**Medicine changes not appearing?**
- App uses real-time listeners
- Refresh browser if needed
- Check Firebase Console for data

## License

MIT

