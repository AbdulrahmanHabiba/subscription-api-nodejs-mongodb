# 💳 SaaS Subscription Management API

A production-grade RESTful API engineered for handling complex subscription lifecycles, automated billing workflows, and advanced enterprise security. Built with **Node.js** and **MongoDB**.

![Project Preview](https://res.cloudinary.com/dnvlh7gm3/image/upload/v1768257752/subscription_Api_se6n9z.png)

## 🎯 Project Highlights

This system is designed to be the backbone of a SaaS platform, handling the critical logic that keeps a business running: getting paid and keeping users secure.

* **Automated Workflows:** Leverages **Upstash QStash** to trigger emailing workflows (e.g., payment reminders, renewals) autonomously.
* **Advanced Security:** Protected by **Arcjet** for bot detection, rate limiting, and SQL injection defense.
* **Robst Auth:** Full **JWT** implementation for stateless, secure authentication.
* **Scalable Database:** Data modeling with **Mongoose** ensuring strict schema validation and efficient queries.

## 🛠️ Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (Atlas)
* **ORM:** Mongoose
* **Security:** Arcjet, Helmet, CORS
* **Queue/Cron:** Upstash
* **Auth:** JSON Web Tokens (JWT), Bcrypt

## 🔌 API Endpoints (Preview)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/sign-up` | Register a new user |
| `POST` | `/api/auth/sign-in` | Authenticate user |
| `GET` | `/api/subscriptions` | Get all user subscriptions |
| `POST` | `/api/subscriptions` | Create a new subscription |
| `GET` | `/api/workflow/upcoming` | Check upcoming renewals (Automated) |

## 🚀 Getting Started

1. **Clone the repo:**

    ```bash
    git clone https://github.com/AbdulrahmanHabiba/subscription-api-nodejs-mongodb.git
    ```

2. **Install packages:**

    ```bash
    npm install
    ```

3. **Configure .env:**

    ```env
    PORT=5000
    MONGO_URI=your_mongo_uri
    JWT_SECRET=your_secret
    ARCJET_KEY=your_arcjet_key
    UPSTASH_REDIS_REST_URL=your_url
    ```

4. **Run Development Server:**

    ```bash
    npm run dev
    ```

---
*Built with ❤️ by Abdulrahman Habiba*
