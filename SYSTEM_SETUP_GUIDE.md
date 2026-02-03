# 🎓 Complete System Implementation Guide

## 📋 Overview

You now have a fully functional full-stack application with:

- ✅ **User Authentication** (Login/Register/Profile)
- ✅ **Event/Ticket System** (Create, view, manage events)
- ✅ **Tutor Management** (Become a tutor, search tutors)
- ✅ **Shopping Cart** (Add tickets, manage cart, checkout)
- ✅ **Order System** (Track purchases)

---

## 🔧 CRITICAL: Database Migrations

### Step 1: Create Django Migrations

Run these commands in your backend directory:

```bash
cd backend
python manage.py makemigrations app
```

This will create migration files for the new models:

- `Tutor`
- `Order`
- `StudentProfile`

You'll see output like:

```
Migrations for 'app':
  app/migrations/0003_tutor_order_studentprofile.py
    - Create model Tutor
    - Create model Order
    - Create model StudentProfile
    - Add field created_by to event
```

### Step 2: Apply Migrations

```bash
python manage.py migrate
```

This will create the new tables in your database.

---

## 📁 New Files Created

### Backend (Django)

**Models Updated**: `app/models.py`

- ✅ Added `Tutor` model - tutor profiles with expertise, rates, availability
- ✅ Added `Order` model - ticket purchases and bookings
- ✅ Added `StudentProfile` model - student profile data
- ✅ Updated `Event` model - added `created_by` field

**Serializers Updated**: `app/api/serializers.py`

- ✅ `TutorSerializer` - serialize tutor data
- ✅ `OrderSerializer` - serialize orders
- ✅ `StudentProfileSerializer` - serialize student profiles
- ✅ `UserRegistrationSerializer` - handle user registration
- ✅ `UserLoginSerializer` - handle user login

**Views Updated**: `app/api/views.py`

- ✅ `TutorViewSet` - create and list tutors
- ✅ `OrderViewSet` - create orders, track purchases
- ✅ `UserViewSet` - user registration, login, profile retrieval

**URLs Updated**: `app/api/urls.py`

- ✅ Changed endpoint from `app/` to `events/`
- ✅ Added `tutors/` endpoint
- ✅ Added `orders/` endpoint
- ✅ Added `users/` endpoint

### Frontend (React)

**New Components**:

- ✅ `CartContext.jsx` - Global state management for cart and user
- ✅ `Login.jsx` - Login and registration form
- ✅ `Cart.jsx` - Shopping cart display and checkout
- ✅ `Profile.jsx` - User profile and order history

**Updated Components**:

- ✅ `App.jsx` - Added CartProvider wrapper, new routes
- ✅ `Header.jsx` - Added cart icon, profile button, user display
- ✅ `Ticket.jsx` - Added event creation form, cart integration
- ✅ `Tutors.jsx` - Added tutor creation form, API integration

---

## 🚀 Startup Instructions

### Start Backend

```bash
cd backend

# Apply migrations (do this first!)
python manage.py migrate

# Create a superuser (optional, for admin dashboard)
python manage.py createsuperuser

# Run development server
python manage.py runserver
```

The backend will run on: `http://127.0.0.1:8000`

### Start Frontend

```bash
cd frontend/hiveCo

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

The frontend will run on: `http://localhost:5173`

---

## 📊 API Endpoints

### Authentication

**POST** `/api/users/register/`

```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepass123",
  "first_name": "John",
  "last_name": "Doe"
}
```

**POST** `/api/users/login/`

```json
{
  "username": "john_doe",
  "password": "securepass123"
}
```

**GET** `/api/users/profile/` (requires auth)

### Events/Tickets

**GET** `/api/events/` - List all events
**POST** `/api/events/create_event/` - Create new event (requires auth)

```json
{
  "title": "Campus Food Rally",
  "category": "food",
  "date": "2024-04-20",
  "time": "11:00:00",
  "location": "Central Quad",
  "price": "15.00",
  "is_free": false,
  "tickets_left": 100
}
```

### Tutors

**GET** `/api/tutors/` - List all tutors
**POST** `/api/tutors/create_tutor/` - Become a tutor (requires auth)

```json
{
  "name": "Sarah Chen",
  "bio": "Expert in calculus",
  "expertise": "math",
  "hourly_rate": 25.0,
  "availability": "Mon-Fri 3PM-8PM"
}
```

### Orders

**GET** `/api/orders/my_orders/` - Get your orders (requires auth)
**POST** `/api/orders/create_order/` - Create an order (requires auth)

```json
{
  "event_id": 1,
  "quantity": 2
}
```

---

## 🔐 Authentication Flow

1. User registers via `/login` page
   - Sends to `/api/users/register/`
   - Creates `User` + `StudentProfile`
   - Returns success message

2. User logs in
   - Sends to `/api/users/login/`
   - Backend validates credentials
   - Returns user data (id, username, email, etc.)

3. Frontend stores user in `CartContext`
   - Also saves to `localStorage` for persistence
   - User data available app-wide via `useContext(CartContext)`

---

## 🛒 Shopping Cart Flow

1. User clicks "Get Ticket" button
   - `handleBuyTicket()` called
   - Ticket added to cart via `addToCart()`
   - Cart count updates in header icon

2. User navigates to `/cart`
   - Views all items in cart
   - Can update quantities
   - Can remove items

3. User clicks "Complete Purchase"
   - Creates individual `Order` for each ticket
   - Backend decrements available tickets
   - Cart clears on success
   - User redirected to ticket page

---

## 📝 Creating Test Data

### Via Django Admin

```bash
cd backend
python manage.py createsuperuser
# Then visit http://127.0.0.1:8000/admin/
```

### Via Django Shell

```bash
python manage.py shell

from django.contrib.auth.models import User
from app.models import Event, Tutor
from datetime import date, time

# Create test event
Event.objects.create(
    title="Campus Food Rally",
    category="food",
    date=date(2024, 4, 20),
    time=time(11, 0),
    location="Central Quad",
    price=15.00,
    is_free=False,
    tickets_left=100
)

# Create test user
user = User.objects.create_user(
    username="testuser",
    email="test@example.com",
    password="testpass123"
)

# Create tutor profile
Tutor.objects.create(
    user=user,
    name="Sarah Chen",
    expertise="math",
    hourly_rate=25.00,
    availability="Mon-Fri 3PM-8PM"
)
```

---

## 🎯 Key Features Now Available

### 1. User System ✅

- Register new accounts
- Login with credentials
- View profile and order history
- Logout functionality

### 2. Event Management ✅

- View all events
- Create new events (logged-in users)
- Search events by name
- Filter by category
- See ticket availability

### 3. Shopping Cart ✅

- Add events to cart
- Update quantities
- Remove items
- View cart total
- Complete purchase

### 4. Order Tracking ✅

- View your orders in profile
- See order status
- Track order history

### 5. Tutor System ✅

- Browse available tutors
- Filter by expertise
- Become a tutor (create profile)
- View tutor availability and rates

---

## ⚠️ Environment Variables

Make sure your `.env` file has:

```env
VITE_API_URL=http://127.0.0.1:8000/api/
```

The trailing slash is IMPORTANT!

---

## 🐛 Troubleshooting

### "API endpoint not found" error

- Check backend URL is running on `:8000`
- Verify `.env` has correct `VITE_API_URL`
- Check URL matches in browser console

### "CORS error"

- Backend should have `localhost:5173` in `CORS_ALLOWED_ORIGINS`
- Restart Django after updating settings

### "404 on migration"

- Make sure you ran `python manage.py makemigrations`
- Then `python manage.py migrate`
- Database file should update

### "User not authenticated" on order creation

- Ensure you're logged in (check localStorage)
- Token should be saved (implement token auth for production)

---

## 🔄 Next Steps

1. **Test the full flow:**
   - Register account
   - Create an event
   - Add to cart
   - Complete purchase
   - Check order in profile

2. **Create test data** (see section above)

3. **Enhance features:**
   - Add payment processing
   - Email notifications
   - Rating system
   - Reviews

4. **Deploy to production:**
   - Use production database
   - Set DEBUG=False in settings
   - Configure allowed hosts
   - Use secure cookies

---

## 📞 Support

For issues or questions:

1. Check the browser console for errors
2. Check Django terminal for server errors
3. Verify migrations are applied
4. Ensure both servers are running

**You're all set! 🎉**
