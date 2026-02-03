# 🧪 Login Testing & Django Integration Guide

## ✅ What's Ready

### Frontend Login Flow

- ✅ Login form with validation
- ✅ Registration form with validation
- ✅ Toggle between login/register
- ✅ Error messages
- ✅ User state stored in CartContext
- ✅ localStorage persistence
- ✅ Redirect to /ticket on success

### Backend User Endpoints

- ✅ POST `/api/users/register/` - Create account
- ✅ POST `/api/users/login/` - Login user
- ✅ GET `/api/users/profile/` - Get profile

### Navigation Integration

- ✅ "Get Started" button now directs to /login
- ✅ Header shows user profile when logged in
- ✅ Cart icon visible in header
- ✅ Profile button shows username

---

## 🚀 STEP-BY-STEP TESTING

### Step 1: Start Backend (Terminal 1)

```bash
cd c:\Users\Joshua Olusola\Desktop\HIVE\backend
python manage.py makemigrations app
python manage.py migrate
python manage.py runserver
```

**Expected Output:**

```
Starting development server at http://127.0.0.1:8000/
```

### Step 2: Start Frontend (Terminal 2)

```bash
cd c:\Users\Joshua Olusola\Desktop\HIVE\frontend\hiveCo
npm run dev
```

**Expected Output:**

```
  VITE v... ready in ... ms

  ➜  Local:   http://localhost:5173/
```

### Step 3: Open Browser

Go to: `http://localhost:5173`

---

## 📝 Test Case 1: Registration

### What to Do:

1. Click "Get Started" button (top right or hero section)
2. Click "Register" link at bottom if needed
3. Fill in the form:
   - First Name: `John`
   - Last Name: `Doe`
   - Username: `johndoe`
   - Email: `john@example.com`
   - Password: `testpass123`
4. Click "Register" button

### What to Expect:

- ✅ Success message appears
- ✅ Form clears
- ✅ Form switches to login
- ✅ Show message "Registration successful, please login"

### If It Fails:

- Check browser console (F12) for errors
- Check Django terminal for error messages
- Verify .env has `VITE_API_URL=http://127.0.0.1:8000/api/`

---

## 🔑 Test Case 2: Login

### What to Do:

1. On login page, enter:
   - Username: `johndoe`
   - Password: `testpass123`
2. Click "Login" button

### What to Expect:

- ✅ Success message appears
- ✅ Page redirects to `/ticket`
- ✅ Header shows username in profile button
- ✅ User can see their name in header

### If It Fails:

- Verify credentials match registration
- Check Django error logs
- Ensure migrations completed

---

## 🛒 Test Case 3: User Session Persistence

### What to Do:

1. Login successfully
2. Refresh the page (F5)
3. Navigate to `/profile`

### What to Expect:

- ✅ User stays logged in after refresh
- ✅ Username still shows in header
- ✅ Cart items persist
- ✅ Profile page loads user data

### What This Tests:

- localStorage integration working
- Session state restored from localStorage

---

## 🎫 Test Case 4: Create Event (Full Integration)

### What to Do:

1. Login as created user
2. Go to `/ticket`
3. Click "Create New Event" button
4. Fill in:
   - Title: `Study Session`
   - Category: `Education`
   - Date: (pick tomorrow)
   - Time: `14:00`
   - Location: `Library`
   - Tickets: `50`
   - Price: `5.00`
5. Click "Create Event"

### What to Expect:

- ✅ Success message: "Added to cart successfully!"
- ✅ Event appears in events list
- ✅ Can search/filter for it

### API Call Details:

```
POST /api/events/create_event/
{
  "title": "Study Session",
  "category": "education",
  "date": "2024-02-15",
  "time": "14:00:00",
  "location": "Library",
  "price": "5.00",
  "is_free": false,
  "tickets_left": 50
}
```

---

## 🛒 Test Case 5: Shopping Cart

### What to Do:

1. On ticket page, click "Get Ticket" on any event
2. Click cart icon (top right header)
3. Should see event in cart

### What to Expect:

- ✅ Cart icon shows count
- ✅ Cart page shows event details
- ✅ Can change quantity
- ✅ Can remove item
- ✅ Total updates automatically

---

## 👤 Test Case 6: User Profile

### What to Do:

1. Login successfully
2. Click profile button in header
3. Should see `/profile` page

### What to Expect:

- ✅ User info displayed (username, email, name)
- ✅ "My Orders" section visible
- ✅ Logout button works
- ✅ After logout, redirects to home

---

## 🧑‍🏫 Test Case 7: Become a Tutor

### What to Do:

1. Login
2. Go to `/tutors`
3. Click "Become a Tutor"
4. Fill in:
   - Full Name: `John Doe`
   - Expertise: `Coding`
   - Hourly Rate: `25.00`
   - Availability: `Mon-Fri 3PM-8PM`
   - Bio: `I teach Python and React`
5. Click "Create Profile"

### What to Expect:

- ✅ Success message
- ✅ Profile appears in tutors list
- ✅ Can search/filter tutors

---

## 🐛 Troubleshooting

### Issue: "Cannot reach backend"

**Solution:**

```bash
# Check backend is running
python manage.py runserver

# Should see:
# Starting development server at http://127.0.0.1:8000/
```

---

### Issue: "CORS error in console"

**Solution:**

```python
# Check backend/hive/settings.py has:

CORS_ALLOWED_ORIGINS = [
    'http://localhost:5173'
]

# If added, restart Django:
python manage.py runserver
```

---

### Issue: "404 endpoint not found"

**Solution:**

1. Verify .env has correct `VITE_API_URL`
2. Verify Django shows endpoints:

```bash
python manage.py show_urls
```

Should show:

```
/api/users/register/          POST
/api/users/login/             POST
/api/events/                   GET, POST
/api/tutors/                   GET, POST
```

---

### Issue: "Migration failed"

**Solution:**

```bash
# Check migrations exist
ls backend/app/migrations/

# Re-run migrations
python manage.py makemigrations app
python manage.py migrate

# If still failing, check for errors:
python manage.py migrate --verbosity 2
```

---

### Issue: "Registration works but login fails"

**Solution:**

1. Check database has user:

```bash
python manage.py shell
>>> from django.contrib.auth.models import User
>>> User.objects.all()
```

2. Verify username and password match
3. Check for typos in username

---

### Issue: "Login form shows but nothing happens"

**Solution:**

1. Open browser console (F12)
2. Check Network tab
3. Look for failed POST request
4. Click on request to see response
5. Check Django terminal for error message

---

## 🔍 Quick Verification Checklist

### Backend Running?

```bash
curl http://127.0.0.1:8000/api/users/
# Should return JSON (might be empty)
```

### Database Migrated?

```bash
python manage.py migrate --list
# All migrations should have [X]
```

### Frontend Started?

```bash
# Check terminal shows:
# ➜  Local:   http://localhost:5173/
```

### Correct Environment?

```bash
# In frontend/hiveCo/.env
VITE_API_URL=http://127.0.0.1:8000/api/
# Note the trailing slash!
```

---

## ✨ Features Now Available

### After Login:

- ✅ View all tickets
- ✅ Create new events
- ✅ Add to cart
- ✅ View cart
- ✅ Checkout (create orders)
- ✅ View profile
- ✅ View order history
- ✅ Become a tutor
- ✅ Browse tutors

---

## 📊 Test Scenarios

### Scenario 1: Guest User Flow

1. Home page → "Get Started" → Login page ✅

### Scenario 2: New User Flow

1. Register → Auto login → Ticket page ✅

### Scenario 3: Event Creator Flow

1. Login → Create event → Search for it → Add to cart ✅

### Scenario 4: Tutor Flow

1. Login → Tutors page → Become tutor → View in list ✅

### Scenario 5: Checkout Flow

1. Login → Tickets → Add to cart → Cart → Complete purchase ✅

---

## 🎯 Success Criteria

Your system is working when:

- ✅ Registration form submits to Django
- ✅ Login validates credentials
- ✅ User session persists across page refresh
- ✅ Can create events as logged-in user
- ✅ Can add events to cart
- ✅ Can view profile and orders
- ✅ Can become a tutor
- ✅ All features work without console errors

---

**Next Step:** Run the tests above and let me know if anything fails!
