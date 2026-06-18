# Kidrove - AI & Robotics Summer Workshop 2026

A modern, high-performance landing page for the **Kidrove AI & Robotics Summer Workshop 2026**. This project is built using Next.js 16 (App Router), Tailwind CSS v4, and MongoDB.

---

## 🚀 Features

*   **Modular Architecture**: Clean separation of layout components under `src/components/` (Hero, WorkshopDetails, LearningOutcomes, FAQ, RegistrationForm, Footer, and Icons).
*   **Custom Micro-Animations**: Native scroll reveal animation wrapper (`Reveal.js`) utilizing the Browser `IntersectionObserver` API.
*   **Next.js API Routes**: Dedicated `POST /api/enquiry` Route Handler that validates name, email, and phone inputs.
*   **MongoDB Persistence**: Seamless database integration to store submitted student applications securely.

---

## 🛠️ Tech Stack

*   **Framework**: [Next.js](https://nextjs.org/) (App Router & Route Handlers)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Database**: [MongoDB](https://www.mongodb.com/) (Node.js official MongoDB Driver)

---

## 💻 Local Setup & Development

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18+) and [MongoDB](https://www.mongodb.com/try/download/community) installed locally, or a remote MongoDB Atlas database ready.

### 2. Clone and Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory and add your MongoDB connection URI:
```env
MONGODB_URI=mongodb://localhost:27017/kiddrove
```
*For remote databases (e.g. MongoDB Atlas), provide the direct shard-list connection string to avoid DNS timeouts:*
```env
MONGODB_URI=mongodb://<username>:<password>@shard-00-00.mongodb.net:27017,shard-00-01.mongodb.net:27017,shard-00-02.mongodb.net:27017/kiddrove?ssl=true&replicaSet=atlas-shard-0&authSource=admin
```

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 5. Build for Production
```bash
npm run build
```

---

## 🌐 Deployment to Vercel

To host this project live on Vercel:

1. **Deploy Repository**: Link your GitHub repository to your Vercel Account.
2. **Add Environment Variables**: Under the project settings in Vercel, navigate to **Environment Variables** and add:
   * **Key**: `MONGODB_URI`
   * **Value**: Your MongoDB Atlas connection string.
3. **Whitelist Vercel IP in MongoDB Atlas**: 
   * Navigate to MongoDB Atlas -> **Network Access**.
   * Add a new entry allowing access from anywhere (`0.0.0.0/0`) because Vercel uses dynamic outbound IP addresses.
4. **Trigger Deployment**: Run a fresh deploy or push your code to trigger Vercel's automatic pipeline.
