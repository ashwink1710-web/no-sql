# 🚀 How to Start the System

## ⚠️ 404 Error Fix

**The 404 error means the backend server is NOT running!**

---

## Step-by-Step Startup

### Step 1: Start Backend Server

**Open Terminal/PowerShell and run:**
```bash
cd "d:\no sql\library-explorer-system\backend"
npm run dev
```

**Expected Output:**
```
> library-explorer-backend@1.0.0 dev
> nodemon server.js

[nodemon] 3.0.1
[nodemon] watching: *.*
[nodemon] to restart at any time, type `rs`
[nodemon] clean exit - waiting for changes before restart
Backend running on http://localhost:4000
✅ MongoDB connected
```

**Important**: Leave this terminal open and running!

---

### Step 2: Start Frontend Server

**Open a NEW Terminal/PowerShell and run:**
```bash
cd "d:\no sql\library-explorer-system\frontend"
npm run dev
```

**Expected Output:**
```
> library-explorer-frontend@1.0.0 dev
> vite

VITE v5.0.0  ready in 123 ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

**Important**: Leave this terminal open too!

---

### Step 3: Access Application

**Open Browser and visit:**
```
http://localhost:3000
```

**You should see the Library Explorer home page!**

---

## ✅ Verification Checklist

### Terminal 1 (Backend) Should Show:
- ✅ `Backend running on http://localhost:4000`
- ✅ `✅ MongoDB connected` or `Connected to MongoDB`
- ✅ No red error messages

### Terminal 2 (Frontend) Should Show:
- ✅ `ready in XXX ms`
- ✅ `Local:   http://localhost:3000/`
- ✅ No red error messages

### Browser Should Show:
- ✅ Library Explorer logo
- ✅ "Welcome to Library Explorer" text
- ✅ Book listing
- ✅ No errors in console (F12)

---

## 🧪 Test Payment After Starting Servers

### 1. Login as User
```
Email: user@example.com
Password: userpass
```

### 2. Click Any Book → "Borrow Book"

### 3. You Should See:
- ✅ Modal opens with payment options
- ✅ Fee shows: ₹199 + ₹79 = ₹278
- ✅ Card details form
- ✅ No 404 error!

### 4. Click "Borrow & Pay ₹278"

### 5. You Should See:
- ✅ "✓ Borrowed Successfully!" message
- ✅ Modal closes
- ✅ Book marked as unavailable

---

## 🔧 Troubleshooting

### Problem: 404 Error on Payment
**Solution**: Backend server not running
```bash
cd backend
npm run dev
```

### Problem: "Cannot find module"
**Solution**: Missing dependencies
```bash
cd backend
npm install
cd ../frontend
npm install
```

### Problem: "MongoDB connection failed"
**Solution**: MongoDB not running locally
- Windows: Start MongoDB service
- Or use MongoDB Atlas (cloud)

### Problem: "Port 4000 already in use"
**Solution**: Kill the process using port 4000
```bash
netstat -ano | findstr :4000
taskkill /PID <PID> /F
```

### Problem: "Port 3000 already in use"
**Solution**: Kill the process using port 3000
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

## 📝 Important Notes

### ✅ DO
- ✅ Keep BOTH terminals open while using the app
- ✅ Start backend BEFORE frontend
- ✅ Use fresh browser tabs if something doesn't load
- ✅ Check browser console (F12) for errors
- ✅ Check terminal output for error messages

### ❌ DON'T
- ❌ Close the backend terminal - app will break
- ❌ Close the frontend terminal - app will break
- ❌ Use wrong URLs (must be http://localhost:3000)
- ❌ Use old API URLs (must be http://localhost:4000/api)

---

## 🚀 Quick Start Commands

### All-in-One (if you have terminal split)

**Terminal 1 - Backend:**
```bash
cd "d:\no sql\library-explorer-system\backend" && npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd "d:\no sql\library-explorer-system\frontend" && npm run dev
```

**Browser:**
```
http://localhost:3000
```

---

## ✨ Once Started

### You Can:
- ✅ Browse books
- ✅ Login as user/admin
- ✅ Borrow books with payment
- ✅ View payment history (admin)
- ✅ View borrowing history (admin)
- ✅ Withdraw from wallet (admin)

### All Features Work:
- ✅ No 404 errors
- ✅ Payments process successfully
- ✅ History updates automatically
- ✅ Admin dashboard fully functional
- ✅ Wallet balance updates in real-time

---

## 🎯 Common URLs

| Feature | URL |
|---------|-----|
| **Home** | http://localhost:3000 |
| **Login** | http://localhost:3000/login |
| **Register** | http://localhost:3000/register |
| **Book Details** | http://localhost:3000/books/[id] |
| **Admin Dashboard** | http://localhost:3000/admin |
| **Payment History** | http://localhost:3000/admin/payments |
| **Borrowing History** | http://localhost:3000/admin/borrowing |
| **Backend API** | http://localhost:4000/api |

---

## 📊 System Health Check

### Backend Health
```
Open browser: http://localhost:4000
Expected: Cannot GET /
(This means server is running, but route doesn't exist - that's OK!)
```

### Frontend Health
```
Open browser: http://localhost:3000
Expected: See Library Explorer home page
```

### Payment Endpoint Check
```
See browser console (F12):
Should see successful API calls to:
- http://localhost:4000/api/payments/process
```

---

## 🎉 Everything Ready!

Once both servers are running:
- ✅ System fully operational
- ✅ All features working
- ✅ No 404 errors
- ✅ Payment system active
- ✅ Admin dashboards functional
- ✅ Ready to use!

---

## Need Help?

1. **Check backend terminal** - Any error messages?
2. **Check frontend terminal** - Any error messages?
3. **Check browser console** (F12) - Any errors?
4. **Restart both servers** - Kill terminals and start fresh
5. **Check ports** - Are 3000 and 4000 free?
6. **Check MongoDB** - Is it running?

---

**🚀 You're all set! Start the servers now!**
