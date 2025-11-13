# 💳 Payment API Reference

## Base URL
```
http://localhost:4000/api
```

## Authentication
All endpoints require JWT token in Authorization header:
```
Authorization: Bearer {token}
```

---

## Payment Endpoints

### 1. Process Payment
Process a payment when borrowing a book.

**Endpoint**: `POST /payments/process`  
**Auth Required**: Yes (User)  
**Role**: Any authenticated user

**Request Body**:
```json
{
  "bookId": "507f1f77bcf86cd799439011",
  "paymentMethod": "credit_card",
  "cardDetails": {
    "cardNumber": "4532123456789010",
    "expiryDate": "12/25",
    "cvv": "123",
    "cardHolder": "John Doe"
  }
}
```

**Payment Methods**:
- `credit_card` - Credit card payment (0.99 fee)
- `debit_card` - Debit card payment (0.99 fee)
- `digital_wallet` - Mobile wallet payment (0.99 fee)
- `cash` - Cash payment (no fee)

**Card Details** (Required for non-cash):
- `cardNumber`: String, 16 digits
- `expiryDate`: String, MM/YY format
- `cvv`: String, 3-4 digits
- `cardHolder`: String, name on card

**Response (Success)**:
```json
{
  "message": "Payment processed successfully. Book borrowed!",
  "payment": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439013",
    "bookId": "507f1f77bcf86cd799439011",
    "amount": 2.50,
    "fee": 0.99,
    "totalAmount": 3.49,
    "status": "completed",
    "paymentMethod": "credit_card",
    "cardDetails": {
      "last4Digits": "9010",
      "cardBrand": "Visa"
    },
    "transactionReference": "PAY-1731239400000-507f1f77bcf86cd799439013",
    "dueDate": "2025-11-24T10:30:00.000Z",
    "createdAt": "2025-11-10T10:30:00.000Z",
    "updatedAt": "2025-11-10T10:30:00.000Z"
  },
  "transaction": {
    "_id": "507f1f77bcf86cd799439014",
    "userId": "507f1f77bcf86cd799439013",
    "bookId": "507f1f77bcf86cd799439011",
    "type": "BORROW",
    "date": "2025-11-10T10:30:00.000Z",
    "dueDate": "2025-11-24T10:30:00.000Z",
    "returned": false,
    "paymentId": "507f1f77bcf86cd799439012",
    "paymentStatus": "completed",
    "borrowalFee": 2.50,
    "status": "active",
    "createdAt": "2025-11-10T10:30:00.000Z"
  }
}
```

**Response (Failed)**:
```json
{
  "message": "Payment failed",
  "payment": {
    "_id": "507f1f77bcf86cd799439015",
    "status": "failed",
    "failureReason": "Payment gateway declined transaction. Please try again."
  },
  "failureReason": "Payment gateway declined transaction. Please try again."
}
```

**Status Codes**:
- `201` - Payment successful
- `400` - Invalid input or payment failed
- `404` - Book not found
- `401` - Unauthorized (no token)
- `500` - Server error

**Error Cases**:
- Book not found: `"Book not found"`
- No copies: `"Book is not available for borrowing"`
- Already borrowed: `"You have already borrowed this book. Please return it first."`
- Invalid card: `"Card number must be 16 digits"`
- Missing fields: `"Please fill in all card details"`

---

### 2. Get User Payment History
Get current user's payment history.

**Endpoint**: `GET /payments/my-history`  
**Auth Required**: Yes (User)  
**Role**: Any authenticated user

**Query Parameters**: None

**Response**:
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "userId": {
      "_id": "507f1f77bcf86cd799439013",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "bookId": {
      "_id": "507f1f77bcf86cd799439011",
      "title": "1984",
      "authors": ["George Orwell"],
      "ISBN": "978-0451524935"
    },
    "amount": 2.50,
    "fee": 0.99,
    "totalAmount": 3.49,
    "status": "completed",
    "paymentMethod": "credit_card",
    "createdAt": "2025-11-10T10:30:00.000Z"
  }
]
```

---

### 3. Get Payment History (Admin)
Get all payments with filtering and pagination.

**Endpoint**: `GET /payments/history`  
**Auth Required**: Yes (Admin)  
**Role**: Admin only

**Query Parameters**:
```
page:       Number (default: 1)
limit:      Number (default: 10)
status:     String (completed|pending|failed|refunded)
userId:     String (ObjectId)
startDate:  String (ISO 8601)
endDate:    String (ISO 8601)
```

**Example**:
```
GET /payments/history?page=1&limit=10&status=completed&startDate=2025-11-01&endDate=2025-11-30
```

**Response**:
```json
{
  "payments": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "userId": {
        "_id": "507f1f77bcf86cd799439013",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "bookId": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "1984",
        "authors": ["George Orwell"],
        "ISBN": "978-0451524935"
      },
      "amount": 2.50,
      "fee": 0.99,
      "totalAmount": 3.49,
      "status": "completed",
      "paymentMethod": "credit_card",
      "transactionReference": "PAY-1731239400000-507f1f77bcf86cd799439013",
      "createdAt": "2025-11-10T10:30:00.000Z"
    }
  ],
  "pagination": {
    "total": 110,
    "page": 1,
    "limit": 10,
    "pages": 11
  }
}
```

---

### 4. Get Payment Details (Admin)
Get details for a specific payment.

**Endpoint**: `GET /payments/details/:id`  
**Auth Required**: Yes (Admin)  
**Role**: Admin only

**URL Parameters**:
- `id` - Payment ObjectId

**Response**:
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-0123"
  },
  "bookId": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "1984",
    "authors": ["George Orwell"],
    "ISBN": "978-0451524935",
    "genres": ["Fiction", "Dystopian"]
  },
  "transactionId": {
    "_id": "507f1f77bcf86cd799439014",
    "type": "BORROW",
    "dueDate": "2025-11-24T10:30:00.000Z"
  },
  "amount": 2.50,
  "fee": 0.99,
  "totalAmount": 3.49,
  "status": "completed",
  "paymentMethod": "credit_card",
  "cardDetails": {
    "last4Digits": "9010",
    "cardBrand": "Visa"
  },
  "transactionReference": "PAY-1731239400000-507f1f77bcf86cd799439013",
  "dueDate": "2025-11-24T10:30:00.000Z",
  "createdAt": "2025-11-10T10:30:00.000Z"
}
```

---

### 5. Get Payment Statistics (Admin)
Get payment statistics and analytics.

**Endpoint**: `GET /payments/statistics`  
**Auth Required**: Yes (Admin)  
**Role**: Admin only

**Query Parameters**:
```
startDate:  String (ISO 8601)
endDate:    String (ISO 8601)
```

**Response**:
```json
{
  "stats": {
    "totalRevenue": 367.40,
    "totalFees": 99.01,
    "transactionCount": 110,
    "avgTransaction": 3.34,
    "maxTransaction": 3.49,
    "minTransaction": 2.50
  },
  "failedPayments": 12,
  "paymentMethodBreakdown": [
    {
      "_id": "credit_card",
      "count": 45,
      "total": 156.45
    },
    {
      "_id": "debit_card",
      "count": 32,
      "total": 110.98
    },
    {
      "_id": "digital_wallet",
      "count": 18,
      "total": 62.51
    },
    {
      "_id": "cash",
      "count": 15,
      "total": 37.50
    }
  ]
}
```

---

### 6. Refund Payment (Admin)
Process a refund for a completed payment.

**Endpoint**: `POST /payments/refund/:id`  
**Auth Required**: Yes (Admin)  
**Role**: Admin only

**URL Parameters**:
- `id` - Payment ObjectId

**Request Body**: Empty `{}`

**Response (Success)**:
```json
{
  "message": "Payment refunded successfully",
  "payment": {
    "_id": "507f1f77bcf86cd799439012",
    "status": "refunded",
    "totalAmount": 3.49
  }
}
```

**Response (Error - Already Refunded)**:
```json
{
  "message": "Payment already refunded"
}
```

**Response (Error - Not Completed)**:
```json
{
  "message": "Only completed payments can be refunded"
}
```

---

## Transaction Endpoints

### 1. Get Borrowing History (Admin)
Get all borrowing transactions with filtering and pagination.

**Endpoint**: `GET /transactions/history`  
**Auth Required**: Yes (Admin)  
**Role**: Admin only

**Query Parameters**:
```
page:       Number (default: 1)
limit:      Number (default: 10)
type:       String (BORROW|RETURN)
status:     String (active|completed|overdue)
userId:     String (ObjectId)
startDate:  String (ISO 8601)
endDate:    String (ISO 8601)
```

**Example**:
```
GET /transactions/history?page=1&limit=10&type=BORROW&status=active
```

**Response**:
```json
{
  "transactions": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "userId": {
        "_id": "507f1f77bcf86cd799439013",
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "555-0123"
      },
      "bookId": {
        "_id": "507f1f77bcf86cd799439011",
        "title": "1984",
        "authors": ["George Orwell"],
        "ISBN": "978-0451524935"
      },
      "type": "BORROW",
      "date": "2025-11-10T10:30:00.000Z",
      "dueDate": "2025-11-24T10:30:00.000Z",
      "returned": false,
      "paymentId": "507f1f77bcf86cd799439012",
      "paymentStatus": "completed",
      "borrowalFee": 2.50,
      "status": "active",
      "createdAt": "2025-11-10T10:30:00.000Z"
    }
  ],
  "pagination": {
    "total": 150,
    "page": 1,
    "limit": 10,
    "pages": 15
  }
}
```

---

### 2. Get Borrowing Statistics (Admin)
Get borrowing statistics and analytics.

**Endpoint**: `GET /transactions/statistics`  
**Auth Required**: Yes (Admin)  
**Role**: Admin only

**Query Parameters**:
```
startDate:  String (ISO 8601)
endDate:    String (ISO 8601)
```

**Response**:
```json
{
  "borrowStats": {
    "totalBorrows": 150,
    "activeLoans": 45
  },
  "returnStats": {
    "totalReturns": 105
  },
  "overdueLoans": 12
}
```

---

## Error Handling

### Standard Error Response Format

```json
{
  "message": "Error description",
  "error": "Additional error details (in development)"
}
```

### Common Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - Admin access required |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error |

---

## Rate Limiting

No rate limiting currently implemented. Recommended for production:
- 100 requests per minute per user
- 1000 requests per minute per IP

---

## Pagination

All list endpoints support pagination with:
- `page` - Current page number (1-indexed)
- `limit` - Items per page (default: 10, max: 100)

Response includes:
```json
{
  "pagination": {
    "total": 110,
    "page": 1,
    "limit": 10,
    "pages": 11
  }
}
```

---

## Date Format

All dates use ISO 8601 format:
```
2025-11-10T10:30:00.000Z
```

For filtering, use:
```
GET /payments/history?startDate=2025-11-01&endDate=2025-11-30
```

---

## Examples Using cURL

### Process Payment
```bash
curl -X POST http://localhost:4000/api/payments/process \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "bookId": "507f1f77bcf86cd799439011",
    "paymentMethod": "credit_card",
    "cardDetails": {
      "cardNumber": "4532123456789010",
      "expiryDate": "12/25",
      "cvv": "123",
      "cardHolder": "John Doe"
    }
  }'
```

### Get Payment History
```bash
curl http://localhost:4000/api/payments/history?page=1&limit=10 \
  -H "Authorization: Bearer {token}"
```

### Get Statistics
```bash
curl http://localhost:4000/api/payments/statistics \
  -H "Authorization: Bearer {token}"
```

### Process Refund
```bash
curl -X POST http://localhost:4000/api/payments/refund/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{}'
```

---

**Version**: 1.0.0  
**Last Updated**: November 13, 2025
