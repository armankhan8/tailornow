# ✂ StitchNow

> **On-demand at-home tailoring service platform for India.**
> Book a certified tailor to visit your home, take measurements, stitch your custom garment, and deliver it to your doorstep.

---

## 📌 What is StitchNow?

StitchNow is a **two-sided marketplace mobile web app** that connects:

- 👤 **Customers** — people who want custom-stitched clothes delivered at home
- ✂ **Tailors** — skilled tailors who offer their services through the platform

Think of it as **"Urban Company for Tailoring"** — built for India, with phone OTP login, ₹ pricing, and a full booking-to-delivery workflow.

---

## 🚀 Live App

**URL:** https://stitch-home-pro.base44.app

Built and hosted on [Base44](https://base44.com) — an AI-powered no-code/low-code app platform.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 18 + Vite |
| **Styling** | Tailwind CSS |
| **UI Components** | shadcn/ui (Radix UI based) |
| **Routing** | React Router DOM v6 |
| **State / Data Fetching** | TanStack React Query |
| **Authentication** | Firebase Phone OTP (Firebase Auth v10) |
| **Database / Backend** | Base44 SDK (entities API) |
| **Icons** | Lucide React |
| **Animations** | Framer Motion |
| **Charts** | Recharts |
| **Maps** | React Leaflet |
| **Forms** | React Hook Form + Zod |
| **Build Tool** | Vite 6 |
| **Package Manager** | npm |

---

## 📁 Project Structure

```
codestitchnow/
├── src/
│   ├── api/
│   │   └── base44Client.js          # Base44 SDK client setup
│   ├── components/
│   │   ├── ui/                      # shadcn/ui components (button, card, input, etc.)
│   │   ├── home/                    # Customer home screen components
│   │   │   ├── HeroBanner.jsx       # Orange "Book a Tailor" hero card
│   │   │   ├── QuickActions.jsx     # 4 icon quick action buttons
│   │   │   ├── ServiceCards.jsx     # Horizontal service category cards
│   │   │   └── RecentOrders.jsx     # Recent orders list
│   │   ├── booking/                 # Booking flow components
│   │   │   ├── DateSelector.jsx     # Horizontal date chip selector
│   │   │   ├── TimeSlots.jsx        # Time slot grid
│   │   │   └── TailorList.jsx       # Nearby tailors list with ratings
│   │   ├── tailor/                  # Tailor-side components
│   │   │   ├── EarningsCard.jsx     # Monthly earnings summary
│   │   │   ├── QuickStats.jsx       # Stats grid (orders, ratings)
│   │   │   ├── RatingCard.jsx       # Rating breakdown bars
│   │   │   ├── TodayBookings.jsx    # Today's bookings list
│   │   │   ├── TailorMenu.jsx       # Tailor navigation menu
│   │   │   ├── TailorMenuNav.jsx    # Tailor profile nav links
│   │   │   └── EditTailorProfileModal.jsx  # Edit profile form
│   │   ├── profile/                 # Customer profile components
│   │   │   ├── LoyaltyCard.jsx      # Loyalty points display
│   │   │   ├── MeasurementsCard.jsx # Body measurements grid
│   │   │   ├── ProfileMenu.jsx      # Profile settings menu
│   │   │   ├── EditProfileModal.jsx # Edit customer profile
│   │   │   ├── EditMeasurementsModal.jsx   # Edit measurements
│   │   │   └── DeleteAccountModal.jsx      # Delete account confirm
│   │   ├── tracking/
│   │   │   └── OrderTimeline.jsx    # 6-step order progress timeline
│   │   ├── BottomNav.jsx            # Bottom navigation bar (customer & tailor variants)
│   │   ├── FirebaseAuthContext.jsx  # Firebase auth + profile management context
│   │   ├── firebase.jsx             # Firebase app initialization
│   │   └── UserNotRegisteredError.jsx  # Error screen for unregistered users
│   ├── hooks/
│   │   └── use-mobile.jsx           # Mobile viewport detection hook
│   ├── lib/
│   │   ├── AuthContext.jsx          # Base44 auth context (legacy/unused)
│   │   ├── app-params.js            # Base44 app parameters (appId, token, etc.)
│   │   ├── query-client.js          # TanStack Query client instance
│   │   ├── utils.js                 # Tailwind cn() utility
│   │   └── PageNotFound.jsx         # 404 page
│   ├── pages/
│   │   ├── Splash.jsx               # Loading splash screen
│   │   ├── Onboarding.jsx           # 3-slide onboarding flow
│   │   ├── AuthScreen.jsx           # Phone OTP login page
│   │   ├── RegisterScreen.jsx       # New user registration (customer & tailor)
│   │   ├── CustomerHome.jsx         # Customer dashboard / home
│   │   ├── BookTailor.jsx           # Book a tailor flow (date → time → tailor)
│   │   ├── OrderTracking.jsx        # Live order status tracking
│   │   ├── Collections.jsx          # Garment catalog with filters
│   │   ├── MyOrders.jsx             # Customer order history
│   │   ├── CustomerProfile.jsx      # Customer profile page
│   │   ├── SavedAddresses.jsx       # Manage saved addresses
│   │   ├── PaymentMethods.jsx       # Saved payment methods
│   │   ├── Notifications.jsx        # Notification center
│   │   ├── ReferAndEarn.jsx         # Referral program
│   │   ├── HelpSupport.jsx          # Help & support center
│   │   ├── TailorDashboard.jsx      # Tailor home dashboard
│   │   ├── TailorProfile.jsx        # Tailor profile page
│   │   ├── TailorBookings.jsx       # Tailor's upcoming bookings
│   │   ├── TailorOrders.jsx         # Tailor's active orders
│   │   ├── TailorEarnings.jsx       # Tailor earnings & payouts
│   │   ├── TailorAvailability.jsx   # Tailor availability calendar
│   │   └── TailorSubscription.jsx   # Tailor subscription plans
│   ├── utils/
│   │   └── index.ts                 # Shared utility functions
│   ├── App.jsx                      # Root component + all routes
│   ├── main.jsx                     # React entry point
│   ├── index.css                    # Global styles + Tailwind imports
│   └── pages.config.js              # Page route configuration
├── index.html                       # HTML entry point
├── package.json                     # Dependencies
├── vite.config.js                   # Vite configuration
├── tailwind.config.js               # Tailwind theme config
├── components.json                  # shadcn/ui config
├── jsconfig.json                    # JS path aliases (@/ → src/)
└── .gitignore
```

---

## 📱 All App Screens

### 👤 Customer Side

| Screen | Route | Description |
|---|---|---|
| Splash | `/Splash` | Loading screen with StitchNow logo and animation |
| Onboarding | `/Onboarding` | 3-slide intro: Book → Measure → Deliver |
| Login | `/AuthScreen` | Phone OTP login with Customer/Tailor toggle |
| Register | `/RegisterScreen` | New user signup with OTP verification |
| Home | `/CustomerHome` | Dashboard with hero banner, quick actions, services, recent orders |
| Book Tailor | `/BookTailor` | 3-step booking: select date → time slot → tailor |
| Order Tracking | `/OrderTracking` | 6-step live order timeline |
| Collections | `/Collections` | Full garment catalog with category filters and search |
| My Orders | `/MyOrders` | Order history list |
| Profile | `/CustomerProfile` | Profile, measurements, loyalty points |
| Addresses | `/SavedAddresses` | Add/manage delivery addresses |
| Payments | `/PaymentMethods` | Saved payment methods |
| Notifications | `/Notifications` | In-app notification center |
| Refer & Earn | `/ReferAndEarn` | Referral program with share links |
| Help | `/HelpSupport` | FAQ and support contact |

### ✂ Tailor Side

| Screen | Route | Description |
|---|---|---|
| Dashboard | `/TailorDashboard` | Earnings, availability toggle, today's bookings, stats |
| Bookings | `/TailorBookings` | Upcoming bookings calendar view |
| Orders | `/TailorOrders` | Active orders with status management |
| Earnings | `/TailorEarnings` | Monthly earnings breakdown and history |
| Availability | `/TailorAvailability` | Set available dates and time slots |
| Subscription | `/TailorSubscription` | Basic/Pro plan management |
| Profile | `/TailorProfile` | Tailor profile, specialties, ratings, edit |

---

## 🔐 Authentication Flow

StitchNow uses **Firebase Phone Authentication** — no password needed.

```
1. User opens app → Splash → Onboarding (first time only)
2. User lands on AuthScreen
3. Selects role: Customer OR Tailor
4. Enters 10-digit Indian mobile number (+91 auto-added)
5. Firebase sends OTP via SMS
6. User enters 6-digit OTP
7. OTP verified → Firebase creates/returns user session
8. App checks Base44 DB for existing profile:
   - Profile found → load dashboard
   - Profile not found → auto-create minimal profile → load dashboard
9. Role saved in sessionStorage as 'sn_role'
```

**New User Registration** (`/RegisterScreen`):
- Customer: Full name, phone, email → OTP verify → profile created in Base44
- Tailor: Full name, phone, email, experience, shop name, gender preference, Aadhaar upload → OTP verify → profile created with `status: 'pending'`

---

## 🗄 Database — Base44 Entities

The app uses **Base44's entity system** as its database (like a managed backend-as-a-service). All data operations go through `base44.entities.*`.

### Customer Entity
```js
{
  phone: String,          // 10-digit, used as unique identifier
  full_name: String,
  email: String,
  city: String,
  loyalty_points: Number, // default 0
  profile_photo: String,  // URL
}
```

### Tailor Entity
```js
{
  phone: String,          // 10-digit, used as unique identifier
  full_name: String,
  email: String,
  shop_name: String,
  shop_address: String,
  experience: Number,     // years
  specialties: String,    // comma-separated e.g. "Men's,Women's,Bridal"
  gender_preference: String, // 'Men', 'Women', 'Both'
  available: Boolean,     // online/offline toggle
  status: String,         // 'pending' | 'verified' | 'suspended'
  aadhaar_url: String,    // uploaded ID proof URL
}
```

### Booking Entity
```js
{
  customer_name: String,  // customer's full_name
  tailor_name: String,    // tailor's full_name
  date: String,           // selected booking date
  time: String,           // selected time slot
  address: String,        // delivery address
  garment: String,        // garment type
  status: String,         // 'upcoming' | 'in_progress' | 'delivered'
  total_price: Number,    // order amount in ₹
  created_date: String,
}
```

---

## 🎨 Design System

### Colors
| Usage | Color | Hex |
|---|---|---|
| Primary / Customer accent | Orange | `#FF6B35` |
| Tailor accent / Success | Green | `#1A936F` |
| Background | White | `#FFFFFF` |
| Card borders | Light gray | `#E5E7EB` |
| Muted text | Gray | `#9CA3AF` |
| Dark text | Near black | `#111827` |

### Design Principles
- **Mobile-first** — designed for 375px–430px screens
- **White backgrounds** everywhere — clean, minimal
- **Rounded corners** — 16px–24px on all cards
- **Soft shadows** — `shadow-sm` for card depth
- **Bottom navigation** — fixed, always visible
  - Customer: Home, Explore, Book, Orders, Profile (orange active)
  - Tailor: Home, Bookings, Orders, Earnings, Profile (green active)

### Typography
- Headings: Bold 700–800 weight
- Body: Regular 400
- Labels: Medium 500–600
- All prices in **₹ (Indian Rupee)**

---

## 📦 Collections / Service Categories

The app offers **35+ garment types** across 6 categories:

| Category | Items | Price Range |
|---|---|---|
| 👔 Men's | Kurta, Sherwani, Formal Suit, Casual Shirt, Trousers, Nehru Jacket, Pathani | ₹499 – ₹4,999 |
| 👘 Women's | Salwar Kameez, Saree Blouse, Lehenga Blouse, Kurti, Anarkali, Palazzo, Western | ₹399 – ₹1,899 |
| 💍 Wedding | Bridal Lehenga, Groom Sherwani, Sangeet, Mehendi, Dulhan outfits | ₹1,299 – ₹12,999 |
| 👶 Kids | School Uniform, Ethnic, Frock, Casual | ₹349 – ₹699 |
| 🏢 Corporate | Office, Hotel, School, Security, Bulk uniforms | ₹499 – ₹1,499 |
| ✂ Alterations | Fitting, Hemming, Zipper, Sleeve, Size changes | ₹99 – ₹299 |

---

## ⚙️ Local Setup & Development

### Prerequisites
- Node.js 18+
- npm
- Base44 account (for appId and credentials)
- Firebase project (for Phone OTP)

### Install & Run
```bash
# Clone the repo
git clone <your-repo-url>
cd codestitchnow

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Fill in your Base44 and Firebase credentials in .env

# Start development server
npm run dev
# App runs at http://localhost:5173
```

### Build for Production
```bash
npm run build
# Output in /dist folder
```

### Environment Variables
```env
VITE_BASE44_APP_ID=your_base44_app_id
VITE_BASE44_FUNCTIONS_VERSION=prod
VITE_BASE44_APP_BASE_URL=https://your-app.base44.app
```

> ⚠️ Firebase config is currently hardcoded in `src/components/firebase.jsx`.
> Move it to `.env` before sharing or open-sourcing the code.

---

## 🔄 Key User Flows

### Customer Booking Flow
```
CustomerHome → BookTailor
  → Step 1: Select Date (horizontal date chips)
  → Step 2: Select Time Slot (3-column grid)
  → Step 3: Select Tailor (nearby list with ratings)
  → Confirm address
  → Click "Confirm Booking"
  → Navigate to OrderTracking
```

### Order Tracking Flow
```
OrderTracking page loads
  → Fetches most recent booking from Base44
    (filtered by customer_name)
  → Displays 6-step timeline:
    1. Booking Confirmed
    2. Measurements Taken
    3. Stitching In Progress  ← current (pulsing orange dot)
    4. Quality Check
    5. Out for Delivery
    6. Delivered
```

### Tailor Dashboard Flow
```
TailorDashboard loads
  → Reads tailorProfile from FirebaseAuthContext
  → Sets availability toggle from tailorProfile.available
  → Loads bookings: base44.entities.Booking.filter({ tailor_name })
  → Calculates stats: completed orders, total earnings, active bookings
  → Toggle availability → updates base44.entities.Tailor
```

---

## ⚠️ Known Issues & Planned Fixes

| Issue | Priority | Details |
|---|---|---|
| Booking not saved to DB | 🔴 Critical | `BookTailor.jsx` navigates to tracking without calling `base44.entities.Booking.create()` |
| Filter by name not ID | 🔴 Critical | Orders and bookings filter by `customer_name`/`tailor_name` string instead of `id` — breaks if two users have same name |
| Address hardcoded | 🟡 Medium | Delivery address in `BookTailor.jsx` is a static string, not loaded from `SavedAddresses` |
| Firebase config exposed | 🟡 Medium | Firebase credentials are hardcoded in `firebase.jsx` — should be in `.env` |
| Stripe imported but unused | 🟢 Low | `@stripe/react-stripe-js` is installed but Razorpay should be used for India |
| Heavy unused packages | 🟢 Low | `three`, `react-quill`, `html2canvas`, `jspdf` are installed but not used — increases bundle size |

---

## 🗺 Roadmap

### Phase 1 — Fix Core (Immediate)
- [ ] Save booking to Base44 DB on confirm
- [ ] Switch all filters from name → ID based
- [ ] Dynamic address from SavedAddresses
- [ ] Move Firebase config to `.env`

### Phase 2 — Complete Features
- [ ] Razorpay payment integration
- [ ] Real tailor list from DB (with geo-filtering)
- [ ] Real-time order status updates
- [ ] Push notification system
- [ ] Tailor rating & review after delivery

### Phase 3 — Scale
- [ ] Admin dashboard for ops team
- [ ] Analytics and revenue reports
- [ ] Multi-city expansion support
- [ ] Native mobile app (Flutter or React Native)
- [ ] AR virtual try-on (Phase 3+)

---

## 👥 User Roles

| Role | Access | Login |
|---|---|---|
| **Customer** | Book tailors, track orders, manage profile & addresses | Phone OTP → `/CustomerHome` |
| **Tailor** | View bookings, manage orders, toggle availability, track earnings | Phone OTP → `/TailorDashboard` |

> Admin role is not implemented yet in this version.

---

## 📞 Support & Contact

For questions about this app, contact the StitchNow team through the **Help & Support** section inside the app (`/HelpSupport`).

---

## 📄 License

Private & Confidential — StitchNow © 2025. All rights reserved.

---

*Built with ❤️ for India — making custom tailoring accessible to every home.*