# 📊 Payment System - Visual Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    LIBRARY EXPLORER SYSTEM                   │
│                  Payment & Borrowing System                  │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                          │
├──────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌─────────────────┐  ┌──────────────────┐  ┌───────────────┐  │
│  │   BookDetails   │  │  PaymentHistory  │  │ BorrowHistory │  │
│  │                 │  │   (Admin Only)   │  │  (Admin Only) │  │
│  ├─────────────────┤  ├──────────────────┤  ├───────────────┤  │
│  │ • Book info     │  │ • Revenue stats  │  │ • Loan stats  │  │
│  │ • Borrow button │  │ • Payment table  │  │ • Txn table   │  │
│  │ • Modal trigger │  │ • Filtering      │  │ • Filtering   │  │
│  └────────┬────────┘  │ • Refund action  │  │ • Overdue     │  │
│           │           └──────────────────┘  │   alerts      │  │
│           │                                 └───────────────┘  │
│  ┌────────▼─────────────────────┐                               │
│  │   BorrowBookModal            │                               │
│  ├──────────────────────────────┤                               │
│  │ • Fee breakdown              │                               │
│  │ • Payment method selection   │                               │
│  │ • Card form (validation)     │                               │
│  │ • Submit payment             │                               │
│  └────────┬──────────────────────┘                               │
│           │                                                      │
│  ┌────────▼──────────────────────┐                              │
│  │   API Client (Axios)          │                              │
│  │   + JWT interceptor           │                              │
│  └────────┬──────────────────────┘                              │
│           │                                                      │
└───────────┼──────────────────────────────────────────────────────┘
            │
    HTTP   │   JSON
            │
┌───────────▼──────────────────────────────────────────────────────┐
│                    BACKEND (Express.js)                           │
├──────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │           Payment Routes (/api/payments)                │    │
│  ├─────────────────────────────────────────────────────────┤    │
│  │ • POST   /process         ← Process payment            │    │
│  │ • GET    /my-history      ← User payments             │    │
│  │ • GET    /history         ← All payments (admin)      │    │
│  │ • GET    /details/:id     ← Payment detail (admin)    │    │
│  │ • GET    /statistics      ← Stats & analytics         │    │
│  │ • POST   /refund/:id      ← Process refund (admin)    │    │
│  └────────────────┬──────────────────────────────────────┘    │
│                   │                                              │
│  ┌────────────────▼──────────────────────────────────────┐    │
│  │      Payment Controller                                │    │
│  ├──────────────────────────────────────────────────────┤    │
│  │ • processPayment()        ← Validate & process        │    │
│  │ • getPaymentHistory()     ← Query payments            │    │
│  │ • getPaymentDetails()     ← Get single payment        │    │
│  │ • getPaymentStats()       ← Calculate analytics       │    │
│  │ • refundPayment()         ← Process refund            │    │
│  └────────────────┬──────────────────────────────────────┘    │
│                   │                                              │
│  ┌────────────────▼──────────────────────────────────────┐    │
│  │    Transaction Routes (/api/transactions)              │    │
│  ├──────────────────────────────────────────────────────┤    │
│  │ • GET    /history         ← All transactions (admin)  │    │
│  │ • GET    /statistics      ← Txn stats & analytics    │    │
│  └────────────────┬──────────────────────────────────────┘    │
│                   │                                              │
│  ┌────────────────▼──────────────────────────────────────┐    │
│  │   Transaction Controller (Updated)                     │    │
│  ├──────────────────────────────────────────────────────┤    │
│  │ • getBorrowingHistory()   ← Query transactions        │    │
│  │ • getBorrowingStats()     ← Calculate analytics       │    │
│  └────────────────┬──────────────────────────────────────┘    │
│                   │                                              │
└───────────────────┼──────────────────────────────────────────────┘
                    │
                    │ Mongoose
                    │
        ┌───────────▼──────────────────┐
        │   MongoDB Database           │
        ├──────────────────────────────┤
        │                              │
        │ Collections:                 │
        │ ┌─────────────────────────┐  │
        │ │ payments (NEW)          │  │
        │ │ • amount, fee           │  │
        │ │ • status, method        │  │
        │ │ • cardDetails           │  │
        │ │ • transactionRef        │  │
        │ │ • timestamps            │  │
        │ └─────────────────────────┘  │
        │                              │
        │ ┌─────────────────────────┐  │
        │ │ transactions (UPDATED)  │  │
        │ │ • (existing fields)     │  │
        │ │ + paymentId (NEW)       │  │
        │ │ + paymentStatus (NEW)   │  │
        │ │ + borrowalFee (NEW)     │  │
        │ │ + status (NEW)          │  │
        │ └─────────────────────────┘  │
        │                              │
        │ ┌─────────────────────────┐  │
        │ │ books (existing)        │  │
        │ │ • title, authors        │  │
        │ │ • copiesTotal           │  │
        │ │ • copiesAvailable       │  │
        │ └─────────────────────────┘  │
        │                              │
        │ ┌─────────────────────────┐  │
        │ │ users (existing)        │  │
        │ │ • email, password       │  │
        │ │ • role (user/admin)     │  │
        │ └─────────────────────────┘  │
        │                              │
        └──────────────────────────────┘
```

---

## Data Flow Diagram

### Payment Processing Flow

```
USER INITIATES BORROW
        │
        ▼
┌───────────────────────┐
│ Book Details Page     │
│ Click "Borrow Book"   │
└───────────┬───────────┘
            │
            ▼
┌───────────────────────┐
│ BorrowBookModal       │
│ Opens (Frontend)      │
└───────────┬───────────┘
            │
            ├─ Display book info
            ├─ Show fee breakdown
            │
            ▼
┌───────────────────────┐
│ User Actions:         │
│ 1. Select method      │
│ 2. Enter card info    │
│ 3. Click Pay button   │
└───────────┬───────────┘
            │
            ▼
┌──────────────────────────┐
│ Frontend Validation      │
│ • Check required fields  │
│ • Validate card details  │
│ • Format data            │
└───────────┬──────────────┘
            │
            ▼
┌──────────────────────────┐
│ POST /api/payments/       │
│ process (Backend)        │
└───────────┬──────────────┘
            │
            ▼
┌─────────────────────────────┐
│ Backend Payment Processing  │
│                             │
│ 1. Validate input          │
│ 2. Check book availability │
│ 3. Check user not already  │
│    borrowed this book      │
│ 4. Calculate fees          │
│ 5. Process payment         │
│ 6. Generate tx reference   │
│ 7. Create Payment record   │
│ 8. Create Transaction      │
│ 9. Update Book availability│
│ 10. Update User borrowed   │
│     books list             │
│                             │
└───────────┬─────────────────┘
            │
            ▼
┌──────────────────────────┐
│ MongoDB Operations       │
│                          │
│ INSERT payment           │
│ INSERT transaction       │
│ UPDATE book              │
│ UPDATE user              │
└───────────┬──────────────┘
            │
            ▼
┌──────────────────────────┐
│ Response Sent to Frontend │
│ • Success/Error message  │
│ • Payment details        │
│ • Transaction details    │
└───────────┬──────────────┘
            │
            ▼
┌─────────────────────────┐
│ Frontend Handling        │
│                         │
│ If Success:             │
│ • Show success message  │
│ • Close modal           │
│ • Refresh book details  │
│ • Update availability   │
│                         │
│ If Error:               │
│ • Show error message    │
│ • Keep modal open       │
│ • Allow retry           │
└─────────────────────────┘
```

---

## Admin Dashboard Flow

```
ADMIN LOGIN
    │
    ▼
┌─────────────────────┐
│ Admin Dashboard     │
│ /admin              │
└─────────────────────┘
    │
    ├─ Books (existing)
    │   ├─ Add book
    │   ├─ View books
    │   ├─ Delete book
    │   └─ Statistics
    │
    ├─ 💳 Payments (NEW!)
    │   │
    │   ▼
    │ GET /api/payments/history
    │   ├─ Filter by status
    │   ├─ Filter by date
    │   ├─ Filter by user
    │   │
    │   ▼
    │ Display Statistics
    │   ├─ Total revenue
    │   ├─ Transaction count
    │   ├─ Average amount
    │   ├─ Failed payments
    │   └─ Payment method breakdown
    │   │
    │   ▼
    │ Display Payment Table
    │   ├─ Date | User | Book | Amount | Method | Status | Actions
    │   │
    │   ├─ Click "View"
    │   │   └─ Show payment detail modal
    │   │
    │   └─ Click "Refund" (if completed)
    │       └─ POST /api/payments/refund/:id
    │           ├─ Update payment status
    │           ├─ Increment book availability
    │           └─ Refresh payment table
    │
    └─ 📋 Borrowing History (NEW!)
        │
        ▼
      GET /api/transactions/history
        ├─ Filter by type (BORROW/RETURN)
        ├─ Filter by status (active/completed/overdue)
        ├─ Filter by date
        │
        ▼
      Display Statistics
        ├─ Total borrows
        ├─ Active loans
        ├─ Total returns
        ├─ Overdue loans ⚠️
        │
        ▼
      Display Transaction Table
        ├─ Date | Type | User | Book | Due Date | Status | Returned
        │
        └─ Show overdue indicator
            └─ Red background if past due
```

---

## Component Hierarchy

```
App
├── Header
│   ├── Navigation links
│   ├── User info
│   └── Admin menu dropdown
│
├── BookDetails
│   ├── Book info display
│   ├── Borrow button
│   └── BorrowBookModal
│       ├── Fee breakdown
│       ├── Payment method selector
│       ├── Card form
│       └── Submit button
│
├── AdminDashboard
│   ├── Welcome message
│   ├── Quick nav buttons
│   │   ├─ Books
│   │   ├─ 💳 Payments
│   │   └─ 📋 Borrowing
│   │
│   └── Book management (existing)
│
├── PaymentHistory (Admin only)
│   ├── Statistics cards
│   ├── Payment method breakdown
│   ├── Filter panel
│   ├── Payment table
│   ├── Pagination
│   └── Detail modal
│
├── BorrowingHistory (Admin only)
│   ├── Statistics cards
│   ├── Filter panel
│   ├── Transaction table
│   ├── Overdue indicators
│   └── Pagination
│
└── Footer
```

---

## Database Relationships

```
┌─────────────┐
│    User     │
├─────────────┤
│ _id         │
│ email       │
│ password    │
│ role        │
│ name        │
│ borrowedBooks│
└──────┬──────┘
       │
       │ 1-to-many
       │
       ├──────────────────┬───────────────┐
       │                  │               │
       ▼                  ▼               ▼
   ┌────────┐      ┌──────────┐     ┌─────────┐
   │Payment │      │Transaction│    │Borrow   │
   │        │      │           │    │Record   │
   ├────────┤      ├──────────┤    │         │
   │_id     │      │_id       │    │         │
   │userId* │      │userId*   │    │         │
   │bookId* │      │bookId*   │    │         │
   │amount  │      │type      │    │         │
   │fee     │      │date      │    │         │
   │status  │      │dueDate   │    │         │
   │method  │      │returned  │    │         │
   │        │      │paymentId*│────┼────────┼─ Ref
   │        │      │status    │    │         │
   └────────┘      └──────────┘    └─────────┘
       │
       │
       │ many-to-one
       │
       ▼
   ┌──────────┐
   │   Book   │
   ├──────────┤
   │ _id      │
   │ title    │
   │ authors  │
   │ copies   │
   │ available│
   └──────────┘

* Foreign key reference
```

---

## API Request/Response Flow

```
┌─────────────────────────────────────────────────────────┐
│ Client Request: POST /api/payments/process              │
├─────────────────────────────────────────────────────────┤
│ Headers:                                                 │
│ • Authorization: Bearer {JWT_TOKEN}                      │
│ • Content-Type: application/json                         │
│                                                          │
│ Body:                                                    │
│ {                                                        │
│   "bookId": "507f1f77bcf86cd799439011",                │
│   "paymentMethod": "credit_card",                        │
│   "cardDetails": {                                       │
│     "cardNumber": "4532123456789010",                   │
│     "expiryDate": "12/25",                              │
│     "cvv": "123",                                        │
│     "cardHolder": "John Doe"                            │
│   }                                                      │
│ }                                                        │
└──────────┬────────────────────────────────────────────────┘
           │ Validation & Processing
           ▼
┌─────────────────────────────────────────────────────────┐
│ Server Response: 201 Created                             │
├─────────────────────────────────────────────────────────┤
│ {                                                        │
│   "message": "Payment processed successfully!",          │
│   "payment": {                                           │
│     "_id": "507f1f77bcf86cd799439012",                 │
│     "userId": "507f1f77bcf86cd799439013",             │
│     "bookId": "507f1f77bcf86cd799439011",             │
│     "amount": 2.50,                                     │
│     "fee": 0.99,                                        │
│     "totalAmount": 3.49,                                │
│     "status": "completed",                              │
│     "paymentMethod": "credit_card",                     │
│     "transactionReference": "PAY-1731xxx-xxx"         │
│   },                                                    │
│   "transaction": {                                      │
│     "_id": "507f1f77bcf86cd799439014",                │
│     "type": "BORROW",                                  │
│     "dueDate": "2025-11-24T10:30:00Z",                │
│     "status": "active"                                 │
│   }                                                    │
│ }                                                       │
└─────────────────────────────────────────────────────────┘
```

---

## File Organization

```
library-explorer-system/
│
├── 📄 Documentation (6 files)
│   ├── PAYMENT_SYSTEM_GUIDE.md (Complete guide)
│   ├── PAYMENT_API_REFERENCE.md (API docs)
│   ├── PAYMENT_IMPLEMENTATION_SUMMARY.md (Technical)
│   ├── PAYMENT_SYSTEM_COMPLETE.md (Status)
│   ├── QUICK_START_PAYMENT_SYSTEM.md (Getting started)
│   └── ADMIN_DASHBOARD_VISUAL_GUIDE.md (Visual)
│
├── backend/
│   ├── models/
│   │   ├── User.js (existing)
│   │   ├── Book.js (existing)
│   │   ├── Transaction.js (UPDATED)
│   │   └── Payment.js (NEW ✨)
│   │
│   ├── controllers/
│   │   ├── userController.js (existing)
│   │   ├── bookController.js (existing)
│   │   ├── transactionController.js (UPDATED)
│   │   └── paymentController.js (NEW ✨)
│   │
│   ├── routes/
│   │   ├── users.js (existing)
│   │   ├── books.js (existing)
│   │   ├── transactions.js (UPDATED)
│   │   ├── payments.js (NEW ✨)
│   │   └── index.js (UPDATED)
│   │
│   └── ... (other backend files)
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Home.jsx (existing)
    │   │   ├── BookDetails.jsx (UPDATED)
    │   │   ├── AdminDashboard.jsx (UPDATED)
    │   │   ├── PaymentHistory.jsx (NEW ✨)
    │   │   └── BorrowingHistory.jsx (NEW ✨)
    │   │
    │   ├── components/
    │   │   ├── Header.jsx (UPDATED)
    │   │   ├── BookCard.jsx (existing)
    │   │   └── BorrowBookModal.jsx (UPDATED)
    │   │
    │   ├── styles/
    │   │   ├── index.css (UPDATED)
    │   │   ├── PaymentHistory.css (NEW ✨)
    │   │   ├── BorrowingHistory.css (NEW ✨)
    │   │   └── BorrowBookModal.css (NEW ✨)
    │   │
    │   ├── services/
    │   │   └── api.js (existing)
    │   │
    │   └── App.jsx (UPDATED)
    │
    └── ... (other frontend files)
```

---

**Visual Documentation Complete** ✨

