# 🚀 How to Run the Library Explorer System

## Quick Start (Recommended)

### Option 1: Run Batch File (Windows - Easiest)

1. Open File Explorer
2. Navigate to: `d:\no sql\library-explorer-system\`
3. Double-click **`START_SERVERS.bat`**
4. Two windows will open:
   - Backend Server (Terminal 1)
   - Frontend Server (Terminal 2)
5. Wait for both to start, then open browser

### Option 2: Run Manually

#### Step 1: Start Backend Server
```bash
cd "d:\no sql\library-explorer-system\backend"
node server.js
```

Expected output:
```
Backend running on http://localhost:4000
MongoDB connected
```

#### Step 2: Open New Terminal & Start Frontend
```bash
cd "d:\no sql\library-explorer-system\frontend"
npm run dev
```

Expected output:
```
VITE v4.x.x ready in XXX ms

➜  Local:   http://localhost:3000/
```

---

## Access the Application

### 🌐 Open in Browser

| Component | URL |
|-----------|-----|
| **Frontend** | http://localhost:3000 |
| **Backend API** | http://localhost:4000/api |

---

## Test Accounts

### User Account
```
Email: user@example.com
Password: userpass
Initial Balance: ₹1000
```

### Admin Account
```
Email: admin@example.com
Password: adminpass
Role: Admin
```

---

## 🧪 Test the System

### Test 1: User Borrows a Book (with Wallet Deduction)

1. **Login** as `user@example.com`
2. **Browse Books** - See library
3. **Click "Borrow Book"** on any book
4. **BorrowBookModal opens** showing:
   - Book details
   - **Borrowing Fee: ₹199**
   - Your current balance (should be ₹1000 initially)
5. **Click "Borrow & Pay ₹199"**
6. **Success!** Shows: "✓ Borrowed Successfully!"
   - Your balance updates to ₹801 (₹1000 - ₹199)
   - Book due date: 14 days from today
   - Book marked as borrowed

### Test 2: Check User Balance

1. After borrowing, your balance should show **₹801**
2. Borrow another book → Balance becomes **₹602**
3. Continue until balance becomes too low

### Test 3: Cannot Borrow Without Sufficient Balance

1. If balance < ₹199, try to borrow
2. **Error shows**: "Insufficient balance. Need ₹199, you have ₹X"
3. Cannot proceed without enough funds

### Test 4: Admin Views Everything

1. **Login** as `admin@example.com`
2. **Go to Admin Dashboard**
3. See:
   - 📚 Books management
   - 💳 Payments history (shows wallet transactions)
   - 📋 Borrowing history (shows all books borrowed)
   - 💰 Your Wallet (admin earnings)

---

## 💰 Wallet System Explained

### User Wallet
```
Starting Balance: ₹1000
Per Borrow Fee: ₹199 (deducted automatically)
Borrowing Period: 14 days
Cannot borrow if balance < ₹199
```

### Admin Wallet
```
Receives: ₹199 from each book borrowed
Can withdraw funds anytime
Tracks total earnings
```

### Example:
```
User starts with: ₹1000

Borrow Book 1 → ₹1000 - ₹199 = ₹801
Borrow Book 2 → ₹801 - ₹199 = ₹602
Borrow Book 3 → ₹602 - ₹199 = ₹403
Borrow Book 4 → ₹403 - ₹199 = ₹204
Cannot borrow Book 5 → Balance ₹204 < ₹199

Admin receives → ₹199 × 4 = ₹796 in wallet
```

---

## 🛑 Troubleshooting

### Error: Port 4000 Already in Use
```
Solution: Kill process on port 4000
netstat -ano | findstr :4000
taskkill /PID <PID> /F
```

### Error: Port 3000 Already in Use
```
Solution: Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Error: Cannot Find Module
```
Solution: Install dependencies
cd backend && npm install
cd frontend && npm install
```

### Error: MongoDB Connection Failed
```
Solution: Ensure MongoDB is running
Or check connection string in backend/config/db.js
```

### Error: CORS Issues
```
Solution: Already configured
Check backend server.js for CORS settings
```

---

## 📊 System Architecture

```
┌─────────────────────────────────────────┐
│          Frontend (React)                │
│      http://localhost:3000              │
│  ┌──────────────────────────────────┐   │
│  │  Pages:                          │   │
│  │  - Home (Book Browse)            │   │
│  │  - BookDetails                   │   │
│  │  - AdminDashboard                │   │
│  │  - PaymentHistory                │   │
│  │  - BorrowingHistory              │   │
│  │                                  │   │
│  │  Components:                     │   │
│  │  - BorrowBookModal (shows fee)   │   │
│  │  - UserWallet (shows balance)    │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
              ↕ Axios/HTTP
┌─────────────────────────────────────────┐
│          Backend (Node.js)               │
│      http://localhost:4000/api          │
│  ┌──────────────────────────────────┐   │
│  │  Routes:                         │   │
│  │  - /users (login, register)      │   │
│  │  - /books (browse, manage)       │   │
│  │  - /transactions (borrow, pay)   │   │
│  │                                  │   │
│  │  Controllers:                    │   │
│  │  - transactionController         │   │
│  │    - borrowWithPayment()         │   │
│  │    - getUserBalance()            │   │
│  │    - addBalance()                │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
              ↕ MongoDB Driver
┌─────────────────────────────────────────┐
│          Database (MongoDB)             │
│  Collections:                           │
│  - users (with userBalance field)       │
│  - books                                │
│  - transactions (borrow records)        │
└─────────────────────────────────────────┘
```

---

## 🔄 Borrow Flow with Wallet

```
User Clicks "Borrow Book"
    ↓
BorrowBookModal Opens
    ├─ Shows book details
    ├─ Shows fee: ₹199
    ├─ Shows your balance: ₹X
    └─ Click "Borrow & Pay ₹199"
    ↓
POST /api/transactions/borrow-with-payment
    ├─ Validate: User exists ✓
    ├─ Validate: Book exists ✓
    ├─ Validate: Copies available ✓
    ├─ Validate: Not already borrowed ✓
    ├─ Validate: Balance ≥ ₹199 ✓
    ├─ Deduct ₹199 from user.userBalance
    ├─ Decrease book.copiesAvailable by 1
    ├─ Create Transaction record
    ├─ Add ₹199 to admin.adminBalance
    └─ Return success
    ↓
Frontend Shows Success
    ├─ "✓ Borrowed Successfully!"
    ├─ New balance: ₹(X-199)
    ├─ Due date: 14 days from today
    └─ Modal closes
    ↓
Book Appears in Borrowing History
    └─ With all transaction details
```

---

## 📋 Key Features

### ✅ User Features
- Browse library (1000+ books)
- Borrow books (costs ₹199)
- See borrowing history
- Track remaining balance
- 14-day borrowing period

### ✅ Admin Features
- Manage books (add, edit, delete)
- View payment history (all transactions)
- View borrowing history (all borrows)
- Track admin earnings (wallet)
- Add balance to users (if needed)
- Withdraw funds from wallet

### ✅ System Features
- Automatic wallet deduction
- Real-time balance updates
- Database transaction tracking
- Error handling
- Mobile responsive
- Secure authentication

---

## 🐛 Debug Mode

### View Logs

**Backend logs:**
```
Open terminal where backend is running
Watch for console.log outputs
Look for ✅ (success) or ❌ (error)
```

**Frontend logs:**
```
Open Browser DevTools: F12
Go to Console tab
Check for errors or warnings
```

### Test API Endpoints

Use Postman or curl:

```bash
# Login and get token
curl -X POST http://localhost:4000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"userpass"}'

# Get user balance
curl -X GET http://localhost:4000/api/transactions/balance \
  -H "Authorization: Bearer <token>"

# Borrow book
curl -X POST http://localhost:4000/api/transactions/borrow-with-payment \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"bookId":"<book_id>"}'
```

---

## ✅ Success Checklist

After starting, verify:

- [ ] Backend running on port 4000
- [ ] Frontend running on port 3000
- [ ] Can open http://localhost:3000 in browser
- [ ] Can login as user
- [ ] Can see books
- [ ] Can borrow a book
- [ ] Balance deducts correctly (₹1000 → ₹801)
- [ ] See success message
- [ ] Can login as admin
- [ ] Can view payment history
- [ ] Can view borrowing history
- [ ] Can see wallet balance

---

## 🎉 Ready to Use!

Everything is configured and ready.

**Start using the system now:**
1. Double-click `START_SERVERS.bat`
2. Wait 10 seconds
3. Open http://localhost:3000
4. Login and start borrowing!

---

**Version**: 1.0.0  
**Date**: November 13, 2025  
**Status**: ✅ Production Ready
