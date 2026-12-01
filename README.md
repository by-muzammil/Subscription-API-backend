<div align="center">

# 💳 Subscription API Backend

**A production-style REST API for tracking user subscriptions, with JWT authentication, Arcjet security, and scheduled renewal reminder emails.**

<p>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/Arcjet-7C3AED?style=for-the-badge&logoColor=white" alt="Arcjet" />
  <img src="https://img.shields.io/badge/Upstash-00E9A3?style=for-the-badge&logo=upstash&logoColor=black" alt="Upstash" />
</p>

<p>
  <a href="#-features">Features</a> ·
  <a href="#-tech-stack">Tech Stack</a> ·
  <a href="#-project-structure">Structure</a> ·
  <a href="#-getting-started">Getting Started</a> ·
  <a href="#-api-reference">API</a> ·
  <a href="#-renewal-reminder-workflow">Reminders</a>
</p>

</div>

---

## 📖 Overview

This backend lets users sign up, sign in, and manage their recurring subscriptions (streaming, software, news, and more). When a subscription is created, an **Upstash Workflow** is triggered that emails the user **before each renewal**. Every request passes through **Arcjet** for attack protection, bot detection, and rate limiting.

## ✨ Features

- 🔐 **JWT authentication** (sign up, sign in, sign out) with protected routes
- 📦 **Subscription management:** create, read, update, cancel, and delete
- 🔔 **Upcoming renewals** endpoint for each user
- ⏰ **Automated reminder emails** at 7, 5, 2, and 1 days before renewal
- 🛡️ **Arcjet security:** shield against common attacks, bot blocking, and token-bucket rate limiting
- 🚨 Centralized error-handling middleware
- ✅ Schema validation with Mongoose (currency, frequency, category, status, dates)

## 🛠️ Tech Stack

| Area | Technologies |
| --- | --- |
| **Runtime and framework** | Node.js (ES modules), Express |
| **Database** | MongoDB with Mongoose |
| **Auth** | JSON Web Tokens, bcrypt, cookie-parser |
| **Security** | Arcjet (shield, bot detection, rate limiting) |
| **Scheduling** | Upstash Workflow and QStash |
| **Email** | Nodemailer (Gmail) with HTML templates |
| **Utilities** | Day.js, ESLint |

## 📁 Project Structure

```
Subscription-API-backend/
├── app.js                       # Express app entry point
├── config/                      # env, Arcjet, Upstash, Nodemailer
├── Controllers/                 # auth, user, subscription, workflow
├── DataBase/                    # MongoDB connection
├── Middlewares/                 # auth, Arcjet, error handling
├── Models/                      # User, Subscription
├── Routes/                      # auth, users, subscriptions, workflows
└── utils/                       # email templates and sender
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- A MongoDB database (local or MongoDB Atlas)
- An [Arcjet](https://arcjet.com/) site key
- An [Upstash](https://upstash.com/) QStash token
- A Gmail account with an [app password](https://support.google.com/accounts/answer/185833)

### 1. Clone and install
```bash
git clone https://github.com/by-muzammil/Subscription-API-backend.git
cd Subscription-API-backend
npm install
```

### 2. Configure environment variables

Create `.env.development.local` in the project root (the file name follows `NODE_ENV`):

```env
Port=3000
NODE_ENV=development
SERVER_URL=http://localhost:3000

DB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
JWT_EXPIRESIN=1d

Arcjet_Key=your_arcjet_key
Arcjet_ENV=development

QSTASH_URL=your_qstash_url
QSTASH_TOKEN=your_qstash_token

EMAIL_PASSWORD=your_gmail_app_password
```

> **Local testing tip:** QStash must be able to reach `SERVER_URL`, so expose your local server with a tunnel (for example ngrok) when testing reminders.

### 3. Run the server
```bash
npm run dev      # development with nodemon
# or: npm start
```

The API runs at **http://localhost:3000**.

## 📡 API Reference

Base URL: `http://localhost:3000/api/v1`. Protected routes require `Authorization: Bearer <token>`.

### Auth
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/auth/sign-up` | Register a new user |
| `POST` | `/auth/sign-in` | Sign in and receive a JWT |
| `POST` | `/auth/sign-out` | Sign out |

### Users
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/users` | List users |
| `GET` | `/users/:id` | Get a user 🔒 |
| `POST` | `/users` | Create a user |
| `PUT` | `/users/:id` | Update a user 🔒 |
| `DELETE` | `/users/:id` | Delete a user 🔒 |

### Subscriptions 🔒
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/subscriptions` | List all subscriptions |
| `POST` | `/subscriptions` | Create a subscription and schedule reminders |
| `GET` | `/subscriptions/:id` | Get one subscription |
| `PUT` | `/subscriptions/:id` | Update a subscription |
| `PUT` | `/subscriptions/:id/cancel` | Cancel a subscription |
| `DELETE` | `/subscriptions/:id` | Delete a subscription |
| `GET` | `/subscriptions/user/:id` | Get a user's subscriptions |
| `GET` | `/subscriptions/upcoming-renewals` | Get upcoming renewals |

### Workflows
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/workflows/subscription/reminder` | Called by Upstash Workflow to send reminders |

### Example: create a subscription

```http
POST /api/v1/subscriptions
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Netflix",
  "price": 15.99,
  "currency": "USD",
  "frequency": "monthly",
  "category": "entertainment",
  "payment": "Credit Card",
  "startDate": "2026-01-01"
}
```

## 🗄️ Data Models

**User:** `name`, `email`, `password` (hashed)

**Subscription**

| Field | Details |
| --- | --- |
| `name`, `price` | Required |
| `currency` | `USD`, `EUR`, `PKR` (default `USD`) |
| `frequency` | `daily`, `monthly`, `yearly` |
| `category` | `Sports`, `entertainment`, `news`, `technology`, `lifestyle`, `others` |
| `status` | `active`, `cancelled`, `expired` (default `active`) |
| `startDate`, `renewalDate` | Validated dates |
| `User` | Reference to the owning user |

## 🔔 Renewal Reminder Workflow

1. Creating a subscription triggers an **Upstash Workflow** via QStash.
2. The workflow loads the subscription and stops if it is not active or already past its renewal date.
3. It sleeps until each reminder date (**7, 5, 2, and 1 days** before renewal) and sends an HTML email to the user with the plan, price, renewal date, and payment method.

## 🛡️ Security

Every request goes through Arcjet with three rules in live mode:
- **Shield:** blocks common attacks such as SQL injection
- **Bot detection:** blocks bots except search engines
- **Rate limiting:** token bucket, 10 requests of capacity refilling 5 tokens every 10 seconds per IP

## 👤 Author

**Muzammil Hassan** · [LinkedIn](https://www.linkedin.com/in/muzammil-hassan-557196453/) · [muzammilhassan20012@gmail.com](mailto:muzammilhassan20012@gmail.com)
