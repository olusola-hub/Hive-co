# ⚡ Quick Start - 5 Minute Setup

## 🚀 In 5 Steps

### Step 1: Run Migrations (2 minutes)

```bash
cd backend
python manage.py makemigrations app
python manage.py migrate
```

### Step 2: Start Backend (1 minute)

```bash
python manage.py runserver
# Backend runs on: http://127.0.0.1:8000
```

### Step 3: Start Frontend (1 minute)

```bash
cd frontend/hiveCo
npm run dev
# Frontend runs on: http://localhost:5173
```

### Step 4: Open Browser (1 minute)

Visit: `http://localhost:5173`

### Step 5: Test Features!

1. Click "Get Started" or "Sign In"
2. Register a new account
3. Create an event
4. Add to cart
5. View your profile

---

## 🧪 Instant Testing

### Create Test Event

1. Login
2. Go to `/ticket`
3. Click "Create New Event"
4. Fill in:
   - Title: "Study Session"
   - Category: "Education"
   - Date: Tomorrow
   - Time: 14:00
   - Location: "Library"
   - Tickets: 50
   - Price: $5
5. Click "Create Event"

### Purchase Ticket

1. Find your event
2. Click "Get Ticket"
3. Go to Cart (icon in header)
4. Click "Complete Purchase"
5. Check Profile → My Orders

### Become a Tutor

1. Login
2. Go to `/tutors`
3. Click "Become a Tutor"
4. Fill in profile
5. Click "Create Profile"

---

## 🔗 Key URLs

| Page     | URL        | Features               |
| -------- | ---------- | ---------------------- |
| Home     | `/`        | Landing page           |
| Tickets  | `/ticket`  | Browse & create events |
| Tutors   | `/tutors`  | Browse & become tutor  |
| Study AI | `/ai`      | AI tools               |
| Events   | `/commune` | Community events       |
| Login    | `/login`   | Auth                   |
| Cart     | `/cart`    | Shopping cart          |
| Profile  | `/profile` | User profile & orders  |

---

## 📱 API Quick Reference

### Register

```bash
POST /api/users/register/
Content-Type: application/json

{
  "username": "john",
  "email": "john@test.com",
  "password": "pass123",
  "first_name": "John",
  "last_name": "Doe"
}
```

### Login

```bash
POST /api/users/login/
{
  "username": "john",
  "password": "pass123"
}
```

### Create Event

```bash
POST /api/events/create_event/
Authorization: Bearer {token}
{
  "title": "Study Group",
  "category": "education",
  "date": "2024-02-15",
  "time": "14:00:00",
  "location": "Library",
  "price": 5.00,
  "is_free": false,
  "tickets_left": 50
}
```

### Add to Cart

```bash
POST /api/orders/create_order/
Authorization: Bearer {token}
{
  "event_id": 1,
  "quantity": 2
}
```

---

## 🎨 Key Features Added

✅ **User Authentication**

- Login/Register
- Profile pages
- Order history

✅ **Event Management**

- Create events
- Search & filter
- Add to cart

✅ **Shopping Cart**

- Add/remove items
- Update quantities
- Checkout

✅ **Tutor System**

- Browse tutors
- Create profile
- Search by expertise

✅ **Order Tracking**

- View orders
- Track status
- Order history

---

## 📋 File Checklist

### Backend

- ✅ models.py - New models added
- ✅ serializers.py - New serializers
- ✅ views.py - New viewsets
- ✅ urls.py - New routers

### Frontend

- ✅ App.jsx - CartProvider added
- ✅ Header.jsx - Cart & Profile buttons
- ✅ Login.jsx - New component
- ✅ Cart.jsx - New component
- ✅ Profile.jsx - New component
- ✅ Ticket.jsx - Event creation form
- ✅ Tutors.jsx - Tutor creation form

### Context

- ✅ CartContext.jsx - Global state

---

## 🆘 Quick Troubleshooting

| Issue                     | Solution                              |
| ------------------------- | ------------------------------------- |
| "Cannot GET /api/events/" | Run `makemigrations` and `migrate`    |
| CORS error                | Restart backend after settings change |
| Cart is empty             | Make sure you're logged in            |
| Can't create event        | Login first, then try again           |
| API returns 404           | Check endpoint URL matches exactly    |

---

## 💡 Pro Tips

1. **Persistent Login**: User data saved in localStorage
2. **Auto Cart Count**: Header updates automatically
3. **Form Validation**: All required fields must be filled
4. **Error Messages**: Check browser console for detailed errors
5. **Test Data**: Create multiple events to test filtering

---

## 📞 Need Help?

**Check these first:**

1. Both servers running? (Backend :8000, Frontend :5173)
2. Migrations applied? (`python manage.py migrate`)
3. .env file correct? (`VITE_API_URL=http://127.0.0.1:8000/api/`)
4. Browser console for errors (F12)
5. Django terminal for server errors

---

**🎉 You're ready to go! Start both servers and begin testing!**
