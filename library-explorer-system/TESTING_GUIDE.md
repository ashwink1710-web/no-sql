# 🧪 Quick Test Guide - Payment System

## Step-by-Step Testing

### ✅ Test 1: User Can Borrow a Book with Payment

**Steps**:
1. Open browser → http://localhost:3000
2. Click "Sign In"
3. Enter credentials:
   - Email: `user@example.com`
   - Password: `userpass`
4. Click "Sign In" button
5. You'll see the book library
6. Click on any book card (e.g., "To Kill a Mockingbird")
7. Click "Borrow Book" button
8. Modal opens showing:
   - Book title, authors, available copies
   - **Fee breakdown**:
     - Borrowing Fee: ₹199
     - Processing Fee: ₹79 (if card) or ₹0 (if cash)
     - Total Amount: ₹278 (or ₹199 for cash)
   - Payment method options

**Expected Result**: ✅ Modal opens with fee details shown

---

### ✅ Test 2: Complete Payment and See Success Message

**Steps** (Continue from Test 1):
9. Select payment method: **💳 Credit Card**
10. Enter card details:
    - Cardholder: `John Doe`
    - Card Number: `4532123456789010`
    - Expiry: `12/25`
    - CVV: `123`
11. Click **"Borrow & Pay ₹278"** button
12. Wait for response...

**Expected Result**: 
- ✅ Shows: **"✓ Borrowed Successfully!"** in green
- ✅ Modal auto-closes after 1.5 seconds
- ✅ Book appears as "No copies available" now

---

### ✅ Test 3: Try Different Payment Methods

**Repeat Test 2 with different methods**:

**Method 1: Credit Card**
- Shows: ₹199 + ₹79 = ₹278
- Result: ✅ Success

**Method 2: Debit Card**
- Shows: ₹199 + ₹79 = ₹278
- Result: ✅ Success

**Method 3: Digital Wallet**
- Shows: ₹199 + ₹79 = ₹278
- Result: ✅ Success

**Method 4: Cash (No Fee)**
- Shows: ₹199 only
- Card details NOT shown
- Result: ✅ Success (₹199 charged)

---

### ✅ Test 4: Check Admin Payment History

**Steps**:
1. Logout (click username → Logout)
2. Login as Admin:
   - Email: `admin@example.com`
   - Password: `adminpass`
3. Go to Admin Dashboard
4. Click **💳 Payments** button
5. You should see:
   - **Statistics cards**:
     - Total Revenue: ₹X (increased)
     - Total Transactions: X (increased)
     - Average Payment: ₹X
     - Failed Payments: 0
   - **Payment Method Breakdown**:
     - Which methods were used
     - How many times
   - **Payment Table**:
     - Date and time of payment
     - User name and email
     - Book borrowed
     - Amount (₹278 or ₹199)
     - Method used (credit_card, debit_card, digital_wallet, cash)
     - Status: **completed**

**Expected Result**: ✅ All your payments appear in the table

---

### ✅ Test 5: Check Admin Borrowing History

**Steps** (Continue as Admin):
6. Click **📋 Borrowing History** button
7. You should see:
   - **Statistics cards**:
     - Total Borrows: X (increased)
     - Active Loans: X (increased)
     - Books Returned: X
     - Overdue Loans: 0
   - **Borrowing Table** with columns:
     - **Date**: Today's date
     - **Type**: BORROW
     - **User**: user@example.com
     - **Book**: "To Kill a Mockingbird" (or whatever you borrowed)
     - **Due Date**: 14 days from today
     - **Status**: **active** (green)
     - **Returned**: ✗ (not returned yet)

**Expected Result**: ✅ Book shows in borrowing history with due date

---

### ✅ Test 6: Check Admin Wallet Balance

**Steps** (Continue as Admin):
8. Go back to **Admin Dashboard** (click 📚 Books button)
9. Look at top section: **💰 Your Wallet**
10. Should show:
    - **Total Earnings**: ₹X (increased by payment amount)
    - **Withdraw** button

**Expected Result**: 
- ✅ Balance shows ₹278 (if first payment)
- ✅ Or increased by ₹278 from previous

---

### ✅ Test 7: Withdraw Funds from Wallet

**Steps** (Continue as Admin):
11. Click **💸 Withdraw** button in wallet card
12. Enter amount: `100`
13. Click **Withdraw** button
14. Should see success message
15. Balance decreased by ₹100

**Expected Result**: 
- ✅ Shows: "Withdrawal successful!"
- ✅ Remaining Balance: ₹178 (or less ₹100)

---

### ✅ Test 8: Cannot Borrow Same Book Twice

**Steps**:
1. Login as user again
2. Try to borrow same book again
3. Click "Borrow Book"

**Expected Result**: 
- ❌ Modal shows error: "You have already borrowed this book"
- ✅ Can't proceed (good!)

---

### ✅ Test 9: Check Payment Details

**Steps** (As Admin):
1. Go to **💳 Payments**
2. Find your payment in table
3. Click **View** button
4. Modal opens showing:
   - Payment ID
   - User name and email
   - Book borrowed
   - Amount breakdown (fee + total)
   - Payment method
   - Date and time
   - Status: completed
   - **Process Refund** button

**Expected Result**: ✅ All payment details visible

---

## Common Issues & Solutions

### ❌ Payment shows "Payment failed"
**Solution**: Restart backend server
```bash
cd backend
npm run dev
```

### ❌ Modal doesn't open
**Solution**: Ensure you have copies available
- Go to Admin Dashboard
- Add more copies if needed

### ❌ Error "Already borrowed this book"
**Good!** This is working correctly - you can only borrow one copy at a time

### ❌ Borrowing history empty
**Solution**: 
- Make sure you borrowed as a user
- Admin account might not show user's borrows
- Login as the user to verify their history

---

## Success Criteria ✅

Your system is working correctly if:

1. ✅ User can borrow a book with payment
2. ✅ Shows "✓ Borrowed Successfully!" message
3. ✅ Payment appears in admin payment history
4. ✅ Book appears in admin borrowing history
5. ✅ Admin wallet balance increases
6. ✅ All 4 payment methods work
7. ✅ Can't borrow same book twice
8. ✅ Can filter payments and borrowing records
9. ✅ Can process refunds
10. ✅ Can withdraw from wallet

---

## Test Data Available

### Test User Account
- **Email**: user@example.com
- **Password**: userpass
- **Role**: User
- Can borrow books and make payments

### Test Admin Account
- **Email**: admin@example.com
- **Password**: adminpass
- **Role**: Admin
- Can view payments, borrowing history, manage books, withdraw funds

### Test Books
All books in the system can be borrowed
- Each has multiple copies (usually 2-5)
- Covers various genres
- Real ISBN numbers for authenticity

---

## Database Check

If you need to verify data directly:

**Check Payment Collection**:
```javascript
db.payments.find({}).pretty()
// Should show all payment records with 'completed' status
```

**Check Transaction Collection**:
```javascript
db.transactions.find({ type: "BORROW" }).pretty()
// Should show all borrow records
```

**Check Admin Balance**:
```javascript
db.users.findOne({ role: "admin", email: "admin@example.com" })
// adminBalance should be > 0
```

---

## Support

If something isn't working:
1. ✅ Check backend logs for errors
2. ✅ Verify database connection
3. ✅ Clear browser cache (Ctrl+Shift+Delete)
4. ✅ Restart both servers
5. ✅ Try different payment method

**All systems operational!** 🚀
