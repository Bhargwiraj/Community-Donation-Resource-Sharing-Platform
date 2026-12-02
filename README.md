# Community Donation & Resource Sharing Platform (DonateConnect)

A full-stack, production-style MERN web application connecting community members to donate, discover, and request unused but useful items (books, clothes, stationery, household items, electronics, toys, and other resources). The platform promotes a circular economy, eliminates waste, and directly assists neighbors in need.

---

## 🚀 Key Features

### 1. Multi-Role System & Authentication
- **Secure JWT Authentication**: Passwords hashed with `bcryptjs`.
- **Donor Role**: Add, edit, and delete item listings, review incoming donation requests, accept/reject requests, and mark donations as completed upon physical handover.
- **Receiver Role**: Browse available items, search by title/keywords, filter by category/location/condition, send donation requests with personal messages and reasons, track status, and cancel pending requests.
- **Admin Role**: Platform-wide dashboard with live statistics, user management, item moderation, and request monitoring.

### 2. Complete Donation Workflow
1. **Browse**: Receivers discover items with real MongoDB-powered search and multi-facet filtering.
2. **Request**: Receivers submit a request explaining their reason and needs.
3. **Review**: Donor receives request notification with requester's location.
4. **Accept / Reject**:
   - Accepting changes request status to `Accepted`, sets item availability to `Reserved`, and automatically declines other conflicting requests for that item.
   - Requester and donor contact details become visible for coordination.
5. **Completion**: Once the physical handover happens, the donor marks the donation `Completed`, permanently setting the item status to `Donated`.

### 3. Modern, Responsive UI/UX
- **Theme**: Fresh community green (`#198754`) and crisp white design with light grey backgrounds (`#f8f9fa`).
- **Framework**: React 19 + Bootstrap 5 + React Icons + React Toastify.
- **Zero Vite Starter remnants**: Custom responsive Navbar, Hero Section, Category Cards, Impact Counters, How It Works, Why Choose Us, and Footer.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React.js, React Router DOM v7, Bootstrap 5, Axios, React Icons, React Toastify |
| **Backend** | Node.js, Express.js, Multer, Express Validator, CORS, Dotenv |
| **Database** | MongoDB, Mongoose ORM |
| **Security** | JWT (JSON Web Tokens), Bcryptjs password hashing, Role-Based Access Control |

---

## 📂 Project Structure

```
community-donation-platform/
├── server/
│   ├── config/
│   │   └── db.js                 # Database connection & memory fallback
│   ├── controllers/
│   │   ├── adminController.js    # Admin stats & management
│   │   ├── authController.js     # User registration & login
│   │   ├── contactController.js  # Contact inquiry submission
│   │   ├── itemController.js     # CRUD & search/filter for items
│   │   ├── requestController.js  # 5-step donation request lifecycle
│   │   └── userController.js     # User profile management
│   ├── middleware/
│   │   ├── auth.js               # protect & authorize middlewares
│   │   ├── errorHandler.js       # Global error handler
│   │   └── upload.js             # Multer image upload configuration
│   ├── models/
│   │   ├── Contact.js            # Inquiries schema
│   │   ├── DonationRequest.js    # Request lifecycle schema
│   │   ├── Item.js               # Donation item schema with indexes
│   │   └── User.js               # User accounts schema
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── itemRoutes.js
│   │   ├── requestRoutes.js
│   │   └── userRoutes.js
│   ├── uploads/                  # Uploaded item images directory
│   ├── seed.js                   # Pre-seeded accounts and items
│   └── server.js                 # Express server entry point
│
└── client/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── ConfirmModal.jsx   # Reusable confirmation dialogs
    │   │   ├── DashboardStats.jsx # Metric counter cards
    │   │   ├── Footer.jsx         # Site footer
    │   │   ├── ItemCard.jsx       # Donation listing card
    │   │   ├── LoadingSpinner.jsx # Accessible loader
    │   │   ├── Navbar.jsx         # Responsive navigation & role menus
    │   │   ├── Pagination.jsx     # Dynamic pagination controls
    │   │   └── ProtectedRoute.jsx # Role-based route guard
    │   ├── context/
    │   │   └── AuthContext.jsx    # Global authentication state
    │   ├── pages/
    │   │   ├── admin/             # Admin dashboard & management
    │   │   ├── donor/             # Donor dashboard & item CRUD
    │   │   ├── public/            # Home, About, Browse, Details, Login, Register, Contact
    │   │   └── receiver/          # Receiver dashboard & request tracking
    │   ├── services/
    │   │   └── api.js             # Centralized Axios API client
    │   ├── App.jsx                # Router configuration
    │   ├── index.css              # Custom styling & variables
    │   └── main.jsx               # React entry point
    ├── index.html
    └── package.json
```

---

## 🏃 Quick Start Guide

### 1. Prerequisites
- **Node.js** v18+ installed on your system.
- Optional: Local **MongoDB** running on `mongodb://127.0.0.1:27017` (If MongoDB is not running locally, the server automatically connects to an embedded in-memory MongoDB server for instant plug-and-play development!).

---

### 2. Running the Backend Server

```bash
# Navigate to the server folder
cd server

# Install dependencies (if not already installed)
npm install

# Create .env from template (edit JWT_SECRET / MONGODB_URI as needed)
cp .env.example .env

# Run database seeder (Optional, automatically runs on first startup)
npm run seed

# Start the Express API server
npm start
```
The server will start on: **`http://localhost:5000`**

---

### 3. Running the Frontend Client

In a separate terminal:
```bash
# Navigate to the client folder
cd client

# Install dependencies (if not already installed)
npm install

# Start the Vite development server
npm run dev
```
Open your browser at: **`http://localhost:5173`** (or the port indicated in the terminal).

---

## 👥 Pre-Configured Test Accounts

The platform comes pre-seeded with accounts and 15 categorized donation items:

| Role | Email | Password | Description |
|---|---|---|---|
| **Admin** | `admin@donation.com` | `admin123` | Platform oversight & moderation |
| **Donor 1** | `rahul@test.com` | `password123` | Delhi donor with books, clothes, electronics |
| **Donor 2** | `priya@test.com` | `password123` | Mumbai donor with microwave, toys, books |
| **Donor 3** | `amit@test.com` | `password123` | Bangalore donor with react book, clothes, toys |
| **Receiver 1**| `sneha@test.com` | `password123` | Delhi receiver |
| **Receiver 2**| `ravi@test.com` | `password123` | Mumbai receiver |
| **Receiver 3**| `meera@test.com` | `password123` | Bangalore receiver |

> **Tip**: The Login page includes convenient **1-Click Demo Buttons** to fill credentials instantly for testing.

---

## 📡 REST API Documentation

### Authentication
- `POST /api/auth/register` - Create a new user account (donor or receiver)
- `POST /api/auth/login` - Authenticate user & return JWT
- `GET /api/auth/me` - Get current authenticated user

### Items (Donation Listings)
- `GET /api/items` - Search and filter available items (query: `search`, `category`, `city`, `condition`, `page`, `limit`)
- `GET /api/items/:id` - Get single item details with donor information
- `POST /api/items` - Create a new donation listing (with Multer image upload) [Donor only]
- `PUT /api/items/:id` - Update an item listing [Donor / Admin]
- `DELETE /api/items/:id` - Delete an item listing [Donor / Admin]
- `GET /api/items/my-items` - Get all items listed by the logged-in donor

### Donation Requests
- `POST /api/requests` - Submit a donation request for an available item [Receiver only]
- `GET /api/requests/my-requests` - Get all requests made by the receiver
- `GET /api/requests/received` - Get all requests received for the donor's items
- `GET /api/requests/:id` - Get specific request details
- `PUT /api/requests/:id/accept` - Accept request & reserve item [Donor only]
- `PUT /api/requests/:id/reject` - Decline request [Donor only]
- `PUT /api/requests/:id/cancel` - Cancel a pending request [Receiver only]
- `PUT /api/requests/:id/complete` - Mark item as handed over / completed [Donor only]

### Admin Management
- `GET /api/admin/dashboard` - Platform statistics and metrics
- `GET /api/admin/users` - View all registered users
- `DELETE /api/admin/users/:id` - Remove inappropriate user account
- `GET /api/admin/items` - View all donation items
- `DELETE /api/admin/items/:id` - Remove inappropriate listing
- `GET /api/admin/requests` - View all platform requests

### Contact
- `POST /api/contact` - Submit public feedback / inquiries
