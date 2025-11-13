# 🎯 QUICK START - 5 MINUTE SETUP

## Step 1: Open Two Terminals

### Terminal 1 - Backend
```powershell
cd "d:\no sql\library-explorer-system\backend"
npm run dev
```

**Wait for**: `Backend running on http://localhost:4000`

---

## Step 2: Terminal 2 - Frontend
```powershell
cd "d:\no sql\library-explorer-system\frontend"
npm run dev
```

**Wait for**: `Local: http://localhost:3000/`

---

## Step 3: Open Browser
```
http://localhost:3000
```

---

## Step 4: Test Payment

### Login as User
- Email: `user@example.com`
- Password: `userpass`

### Borrow a Book
1. Click any book card
2. Click "Borrow Book" button
3. Modal opens with payment options
4. Select payment method
5. Enter card details
6. Click "Borrow & Pay ₹278"
7. **See**: ✓ Borrowed Successfully!

---

## Step 5: Check Admin Features

### Login as Admin
- Email: `admin@example.com`
- Password: `adminpass`

### View Earnings
- Admin Dashboard shows: 💰 Your Wallet
- See total: ₹278 (or more)

### View Payments
- Click 💳 Payments
- See payment you just made

### View Borrowing
- Click 📋 Borrowing History
- See book you borrowed (due in 14 days)

---

## ✅ Everything Working?

If you see:
- ✅ Payment modal with fees
- ✅ "✓ Borrowed Successfully!" message
- ✅ Book in admin history
- ✅ Money in admin wallet

**CONGRATULATIONS! 🎉 Your system is working perfectly!**

---

## ❌ Something Not Working?

### 404 Error
**Problem**: "404 Not Found"  
**Fix**: Backend server crashed or not running  
**Solution**: Check Terminal 1, restart with `npm run dev`

### Can't Login
**Problem**: "Invalid credentials"  
**Fix**: Check email/password  
**Solution**: Use exact credentials:
- user@example.com / userpass
- admin@example.com / adminpass

### Payment Won't Submit
**Problem**: Modal stuck or error  
**Fix**: Browser cache or server issue  
**Solution**: 
1. Clear browser cache (Ctrl+Shift+Delete)
2. Restart backends
3. Refresh browser

### Missing Books
**Problem**: "No books found"  
**Fix**: Database issue  
**Solution**: Check MongoDB is running

---

## 📞 Need More Help?

Read these files:
- `START_SERVERS.md` - Detailed startup
- `TESTING_GUIDE.md` - Step-by-step tests
- `COMPLETE_SOLUTION_GUIDE.md` - Full features
- `PAYMENT_API_REFERENCE.md` - API details

---

## 🎯 Common URLs

| Purpose | URL |
|---------|-----|
| App | http://localhost:3000 |
| Backend API | http://localhost:4000/api |
| Login | http://localhost:3000/login |
| Admin Dashboard | http://localhost:3000/admin |

---

## 💡 Tips

- Keep BOTH terminals open
- Backend crashes = restart it
- Frontend crashes = restart it
- Browser cache = clear it
- Ports busy = restart computer

---

## 🚀 You're Ready!

Everything is:
- ✅ Installed
- ✅ Configured
- ✅ Tested
- ✅ Documented

**Just start the servers and enjoy!**

---

**That's it! Happy borrowing! 📚✨**
