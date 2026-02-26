# 🍛 The Second Wife — Restaurant Admin Dashboard

## ⚡ Tech Stack
- **React 18** + **Vite 5** (port 5173 by default)
- **Tailwind CSS v3**
- **React Router v6**
- **React Icons v5** (only `react-icons/md` used)
- **Axios** (pre-configured for backend)

---

## 📁 Folder Structure

```
restaurant-vite/
├── index.html
├── vite.config.js          ← API proxy config here
├── tailwind.config.js
├── postcss.config.js
├── .env.example            ← Copy to .env and set your API URL
│
└── src/
    ├── main.jsx
    ├── App.jsx             ← All routes defined here
    ├── index.css
    │
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.jsx  ← Main wrapper with sidebar
    │   │   └── Sidebar.jsx ← Collapsible sidebar
    │   │
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Menu.jsx        (Category + FoodItems)
    │   │   ├── Blogs.jsx
    │   │   ├── Gallery.jsx
    │   │   └── OtherPages.jsx  (Bookings, Catering, Orders,
    │   │                        Customers, SubUsers, Payment,
    │   │                        GenerateQR, MyProfile)
    │   └── ui/
    │       └── index.jsx   ← All reusable components
    │
    └── services/
        ├── api.js          ← Axios instance with interceptors
        ├── index.js        ← All API service functions
        └── mockData.js     ← Temporary mock data
```

---

## 🚀 Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Create env file
cp .env.example .env

# 3. Start dev server
npm run dev
# → http://localhost:5173
```

---

## 🔌 Backend Integration Guide

### Step 1 — Set your API URL
In `.env` file:
```
VITE_API_URL=http://localhost:8000/api
```

### Step 2 — Uncomment service calls in each page
For example in `Dashboard.jsx`:
```js
// BEFORE (mock):
setStats(mockDashboard.stats)

// AFTER (real API):
const data = await dashboardService.getStats()
setStats(data)
```

### Step 3 — API endpoints expected
| Page | Method | Endpoint |
|------|--------|----------|
| Dashboard stats | GET | `/api/dashboard/stats` |
| Dashboard feedback | GET | `/api/dashboard/feedback` |
| Categories | GET/POST/PUT/DELETE | `/api/menu/categories` |
| Food Items | GET/POST/PUT/DELETE | `/api/menu/food-items` |
| Bookings | GET/POST/PUT/DELETE | `/api/bookings` |
| Catering | GET/POST/PUT | `/api/catering` |
| Orders | GET/PATCH | `/api/orders` |
| Customers | GET/DELETE | `/api/customers` |
| Sub Users | GET/POST/PUT/DELETE | `/api/sub-users` |
| Payments | GET | `/api/payments` |
| Blogs | GET/POST/PUT/DELETE | `/api/blogs` |
| Gallery | GET/POST/DELETE | `/api/gallery` |
| Auth | POST/GET/PUT | `/api/auth/*` |

### Step 4 — Auth token
Token automatically attaches to every request via `src/services/api.js` interceptor.
Save token on login:
```js
localStorage.setItem('token', response.token)
```
