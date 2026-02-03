# 🚀 Quick Start Guide - Running Ticket Page with Backend

## Prerequisites

- Python 3.8+ installed
- Node.js/npm installed
- Both backend and frontend folders accessible

---

## Step 1: Start the Django Backend

### Open Terminal 1 - Backend Setup

```bash
# Navigate to backend
cd backend

# Activate virtual environment (if using Windows)
.\engine\Scripts\activate

# Or on Mac/Linux
source engine/bin/activate

# Install dependencies (if needed)
pip install -r requirements.txt

# Create migrations (first time only)
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser (for admin panel - optional)
python manage.py createsuperuser

# Start the server
python manage.py runserver
```

**Expected output:**

```
Starting development server at http://127.0.0.1:8000/
Quit the server with CONTROL-C.
```

---

## Step 2: Add Test Data to Database

### Option A: Django Admin Panel

1. Go to: `http://127.0.0.1:8000/admin/`
2. Login with superuser credentials
3. Click "Events"
4. Click "Add Event"
5. Fill in:
   - Title: "Campus Food Truck Rally"
   - Category: "food"
   - Date: 2024-04-20
   - Time: 11:00
   - Location: "Central Quad"
   - Price: 15.00
   - Tickets Left: 200
   - Is Popular: ✓
   - Rating: 4.7
6. Save and repeat for more events

### Option B: Python Shell

```bash
python manage.py shell
```

```python
from app.models import Event

Event.objects.create(
    title="Campus Food Truck Rally",
    category="food",
    date="2024-04-20",
    time="11:00:00",
    location="Central Quad",
    price=15.00,
    tickets_left=200,
    is_popular=True,
    rating=4.7
)

Event.objects.create(
    title="Student Art Exhibition",
    category="art",
    date="2024-04-22",
    time="18:00:00",
    location="Art Gallery",
    price=10.00,
    tickets_left=80,
    is_popular=False,
    rating=4.6
)

Event.objects.create(
    title="Tech Talk: AI in Education",
    category="education",
    date="2025-04-18",
    time="14:00:00",
    location="Engineering Building - Hall A",
    price=0.00,
    is_free=True,
    tickets_left=45,
    rating=4.9
)

# Verify
Event.objects.all()
exit()
```

---

## Step 3: Start the React Frontend

### Open Terminal 2 - Frontend Setup

```bash
# Navigate to frontend
cd frontend/hiveCo

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

**Expected output:**

```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

---

## Step 4: Test the Integration

1. Open browser: `http://localhost:5173/ticket`
2. You should see:
   - Loading spinner briefly
   - Events loaded from backend
   - Search bar working
   - Category filters appearing
   - Event cards displaying data

3. Test features:
   - Type in search box
   - Click category buttons
   - Hover over event cards
   - Click "Get Ticket" button
   - Click "Clear filters"

---

## 🔍 Verification Checklist

- [ ] Backend running at http://127.0.0.1:8000
- [ ] Frontend running at http://localhost:5173
- [ ] Events exist in database
- [ ] Page loads without errors
- [ ] Events display with data from API
- [ ] Search functionality works
- [ ] Category filters work
- [ ] No CORS errors in console
- [ ] No 404 errors for API calls

---

## 🐛 Troubleshooting

### Issue: Backend won't start

```bash
# Make sure virtual environment is activated
# On Windows: .\engine\Scripts\activate
# On Mac/Linux: source engine/bin/activate

# Check Python version
python --version  # Should be 3.8+

# Reinstall dependencies
pip install django djangorestframework django-cors-headers
```

### Issue: Database errors

```bash
# Reset database (careful - deletes all data!)
python manage.py migrate app zero
python manage.py migrate
```

### Issue: Frontend won't connect to API

```bash
# Check .env file exists and has correct URL
cat .env
# Should show: VITE_API_URL=http://127.0.0.1:8000/api/

# Check browser console for errors (F12)
# Look for CORS or 404 errors
```

### Issue: "No events found" message

```bash
# Check database has events
python manage.py shell
from app.models import Event
print(Event.objects.count())
# Should be > 0

# Check API returns data
# Go to: http://127.0.0.1:8000/api/app/
# Should see JSON with event data
```

### Issue: CORS Error

```python
# Make sure in backend/hive/settings.py:
CORS_ALLOWED_ORIGINS = [
    'http://localhost:5173'
]

# Then restart backend:
python manage.py runserver
```

---

## 📁 File Structure Reference

```
HIVE/
├── backend/                    # Django backend
│   ├── engine/                 # Virtual environment
│   ├── app/                    # Main app
│   │   ├── models.py           # Event model
│   │   ├── api/
│   │   │   ├── serializers.py  # Data serialization
│   │   │   ├── views.py        # API views
│   │   │   └── urls.py         # API routes
│   │   └── migrations/         # Database migrations
│   ├── hive/                   # Project settings
│   │   ├── settings.py         # Config
│   │   ├── urls.py             # URL routing
│   │   └── api/urls.py         # API urls
│   ├── manage.py               # Django CLI
│   └── db.sqlite3              # Database
│
└── frontend/
    └── hiveCo/
        ├── src/
        │   ├── routes/
        │   │   └── Ticket.jsx   # Ticket page (updated)
        │   └── components/
        ├── .env                 # Environment variables
        └── package.json         # Dependencies
```

---

## 🚀 Running with Both Terminals

**Terminal 1 (Backend):**

```
cd backend
.\engine\Scripts\activate  # Windows
python manage.py runserver
```

**Terminal 2 (Frontend):**

```
cd frontend/hiveCo
npm run dev
```

**Browser:**

- Navigate to `http://localhost:5173/ticket`
- You should see events from database!

---

## 📊 Sample Data (Paste into Django Shell)

```python
from app.models import Event

events_data = [
    {
        "title": "Campus Food Truck Rally",
        "category": "food",
        "date": "2024-04-20",
        "time": "11:00:00",
        "location": "Central Quad",
        "price": 15.00,
        "tickets_left": 200,
        "is_popular": True,
        "rating": 4.7
    },
    {
        "title": "Student Art Exhibition",
        "category": "art",
        "date": "2024-04-22",
        "time": "18:00:00",
        "location": "Art Gallery",
        "price": 10.00,
        "tickets_left": 80,
        "is_popular": False,
        "rating": 4.6
    },
    {
        "title": "Tech Talk: AI in Education",
        "category": "education",
        "date": "2025-04-18",
        "time": "14:00:00",
        "location": "Engineering Building - Hall A",
        "price": 0.00,
        "is_free": True,
        "tickets_left": 45,
        "rating": 4.9
    },
    {
        "title": "Campus Music Festival",
        "category": "party",
        "date": "2025-11-07",
        "time": "23:00:00",
        "location": "Central Amphitheater",
        "price": 0.00,
        "is_free": True,
        "tickets_left": 12,
        "is_popular": True,
        "rating": 4.9
    }
]

for event_data in events_data:
    Event.objects.create(**event_data)

print(f"Created {Event.objects.count()} events!")
```

---

## ✅ Success Indicators

When everything is working:

1. ✅ Backend terminal shows "Starting development server"
2. ✅ Frontend terminal shows "Local: http://localhost:5173"
3. ✅ Ticket page loads with spinner, then shows events
4. ✅ Events appear with emoji icons and data
5. ✅ Search works in real-time
6. ✅ Category filters work
7. ✅ No errors in browser console

---

## 🎉 You're All Set!

Your Ticket page is now connected to your Django backend and fetching live data. Events will update automatically as you add more to the database.

**Next Steps:**

1. Add more events through admin panel
2. Test the search and filter
3. Implement the purchase flow
4. Add more pages (Tutors, Events, etc.)
5. Deploy to production

---

**Questions?** Check the browser console (F12) and Django terminal for error messages.
