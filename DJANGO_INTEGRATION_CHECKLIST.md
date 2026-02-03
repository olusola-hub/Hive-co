# 🔗 Django Integration Verification Checklist

## ✅ Configuration Files

### 1. Backend Settings (`backend/hive/settings.py`)

Check for these INSTALLED_APPS:

```python
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'app',                    # ✅ Must have
    'rest_framework',         # ✅ Must have
    'corsheaders'             # ✅ Must have
]
```

Check for CORS configuration:

```python
CORS_ALLOWED_ORIGINS = [
    'http://localhost:5173'   # ✅ Frontend URL
]
```

Check Middleware order (corsheaders must be early):

```python
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
    'corsheaders.middleware.CorsMiddleware'  # ✅ Near top
]
```

---

### 2. Main URLs (`backend/hive/urls.py`)

Should have:

```python
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('app.api.urls')),  # ✅ Must be 'app.api.urls'
]
```

**NOT** `'hive.api.urls'` ❌

---

### 3. API URLs (`backend/app/api/urls.py`)

Should have:

```python
from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import PostViewSet, TutorViewSet, OrderViewSet, UserViewSet

router = DefaultRouter()
router.register(r'events', PostViewSet, basename='events')
router.register(r'tutors', TutorViewSet, basename='tutors')
router.register(r'orders', OrderViewSet, basename='orders')
router.register(r'users', UserViewSet, basename='users')

urlpatterns = router.urls  # ✅ Export router URLs
```

---

### 4. Frontend Environment (`frontend/hiveCo/.env`)

Must have:

```env
VITE_API_URL = http://127.0.0.1:8000/api/
```

**With trailing slash!** ✅

---

## 📊 Models Verification

### Check Models Exist (`backend/app/models.py`)

✅ Event model:

- title, slug, category, is_popular, rating
- date, time, location, price, is_free
- tickets_left, image, created_at, created_by

✅ Tutor model:

- user (OneToOneField)
- name, bio, expertise, hourly_rate, rating
- total_students, availability, is_active, image

✅ Order model:

- user (ForeignKey)
- event (ForeignKey)
- quantity, total_price, status, created_at

✅ StudentProfile model:

- user (OneToOneField)
- major, year, bio, avatar

---

## 🔌 API Endpoints Verification

### Check Serializers (`backend/app/api/serializers.py`)

Must have these serializers:

```python
✅ TicketSerializers          # Event serializer
✅ TutorSerializer            # Tutor serializer
✅ OrderSerializer            # Order serializer
✅ StudentProfileSerializer   # Profile serializer
✅ UserRegistrationSerializer # Registration
✅ UserLoginSerializer        # Login
```

---

### Check Views (`backend/app/api/views.py`)

Must have these viewsets:

```python
✅ PostViewSet      # Event management (renamed from Event)
✅ TutorViewSet     # Tutor management
✅ OrderViewSet     # Order management
✅ UserViewSet      # User auth & profile
```

Each viewset must have proper methods:

```python
✅ PostViewSet.create_event()     # POST /api/events/create_event/
✅ TutorViewSet.create_tutor()    # POST /api/tutors/create_tutor/
✅ OrderViewSet.create_order()    # POST /api/orders/create_order/
✅ OrderViewSet.my_orders()       # GET /api/orders/my_orders/
✅ UserViewSet.register()         # POST /api/users/register/
✅ UserViewSet.login()            # POST /api/users/login/
✅ UserViewSet.profile()          # GET /api/users/profile/
```

---

## 💾 Database Verification

### Check Migrations Created

```bash
# Run these commands:
python manage.py makemigrations app
python manage.py migrate

# Check for output:
# Migrations for 'app':
#   app/migrations/0003_*.py
#     - Create model Tutor
#     - Create model Order
#     - Create model StudentProfile
```

### Verify Tables Exist

```bash
# Option 1: Django Shell
python manage.py shell
>>> from django.db import connection
>>> tables = connection.introspection.table_names()
>>> 'app_tutor' in tables
True
>>> 'app_order' in tables
True
>>> 'app_studentprofile' in tables
True
```

---

## 🎨 Frontend Verification

### Check App.jsx

```jsx
✅ CartProvider wrapper imported
✅ CartProvider wraps entire app
✅ All routes defined:
   - /login
   - /cart
   - /profile
   - /ticket
   - /tutors
```

### Check Header.jsx

```jsx
✅ CartContext imported
✅ Cart icon with badge
✅ Profile button when logged in
✅ "Get Started" → /login navigation
✅ User username displayed
```

### Check Login.jsx

```jsx
✅ POST to /api/users/register/
✅ POST to /api/users/login/
✅ setUser() from CartContext
✅ localStorage integration
✅ Redirect to /ticket on success
```

### Check Home.jsx

```jsx
✅ "Get Started" button navigates to /login
✅ useNavigate imported
✅ Service cards clickable
```

### Check Ticket.jsx

```jsx
✅ CartContext useContext hook
✅ API endpoint: /api/events/
✅ handleCreateEvent() function
✅ addToCart() integration
✅ Event creation form visible
```

### Check Tutors.jsx

```jsx
✅ CartContext useContext hook
✅ API endpoint: /api/tutors/
✅ handleCreateTutor() function
✅ Tutor creation form visible
```

---

## 🧪 Quick Test Commands

### Test Backend API

```bash
# Test user registration endpoint
curl -X POST http://127.0.0.1:8000/api/users/register/ \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"test123"}'

# Test events endpoint
curl http://127.0.0.1:8000/api/events/

# Test tutors endpoint
curl http://127.0.0.1:8000/api/tutors/
```

### Check Migrations Status

```bash
python manage.py migrate --plan
# Shows all migrations to be applied

python manage.py migrate --list
# Shows all migrations with status [X] or [ ]
```

### Check Django Installed Apps

```bash
python manage.py shell
>>> from django.apps import apps
>>> apps.get_app_configs()
[<AppConfig: admin>, <AppConfig: auth>, ..., <AppConfig: app>, ...]
```

---

## 📋 Pre-Launch Checklist

Before testing login:

- [ ] Backend INSTALLED_APPS includes: app, rest_framework, corsheaders
- [ ] Backend CORS_ALLOWED_ORIGINS includes: http://localhost:5173
- [ ] Backend API URLs point to: app.api.urls (NOT hive.api.urls)
- [ ] Frontend .env has: VITE_API_URL = http://127.0.0.1:8000/api/
- [ ] Migrations created: `makemigrations app`
- [ ] Migrations applied: `migrate`
- [ ] Models exist: Tutor, Order, StudentProfile
- [ ] Serializers exist: All 6 new serializers
- [ ] ViewSets exist: All 4 new viewsets
- [ ] Frontend has CartProvider wrapper
- [ ] Login component posts to correct endpoints
- [ ] Home page "Get Started" → /login
- [ ] Header "Get Started" → /login

---

## 🚀 Startup Sequence

### Terminal 1: Backend

```bash
cd backend
python manage.py makemigrations app
python manage.py migrate
python manage.py runserver
# Wait for: "Starting development server at http://127.0.0.1:8000/"
```

### Terminal 2: Frontend

```bash
cd frontend/hiveCo
npm run dev
# Wait for: "➜  Local:   http://localhost:5173/"
```

### Browser

- Visit: http://localhost:5173
- Click "Get Started"
- Should see Login page
- Try registering new account

---

## ⚠️ Common Issues & Solutions

### Issue: "app" not in INSTALLED_APPS

**Fix:** Add `'app'` to settings.py INSTALLED_APPS

### Issue: URLs point to hive.api.urls

**Fix:** Change to `app.api.urls` in hive/urls.py

### Issue: CORS error in browser

**Fix:** Add http://localhost:5173 to CORS_ALLOWED_ORIGINS

### Issue: .env missing or wrong URL

**Fix:** Ensure VITE_API_URL=http://127.0.0.1:8000/api/ (with slash)

### Issue: Migrations not applied

**Fix:** Run `python manage.py migrate` in backend

### Issue: Login endpoint 404

**Fix:** Verify app/api/urls.py registers UserViewSet

### Issue: Can't register user

**Fix:** Check UserRegistrationSerializer creates StudentProfile

### Issue: Login succeeds but no redirect

**Fix:** Check setUser() is called and user is in CartContext

---

## ✅ Success Indicators

You'll know everything is integrated when:

1. ✅ Backend runs without errors
2. ✅ Frontend runs without errors
3. ✅ No CORS errors in browser console
4. ✅ Registration form submits successfully
5. ✅ Login validates credentials
6. ✅ User data displays in profile
7. ✅ Can create events
8. ✅ Can create orders
9. ✅ All API calls complete without 404

---

**Status**: ⚠️ Ready for testing - Run this checklist before reporting issues!
