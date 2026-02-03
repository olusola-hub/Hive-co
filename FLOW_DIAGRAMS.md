# 🔄 Login & Integration Flow Diagram

## User Registration Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Home Page                                                 │
│  ┌──────────────────────────────┐                          │
│  │  [Get Started Now Button]    │                          │
│  │  onClick → navigate('/login') │                          │
│  └──────────┬───────────────────┘                          │
│             │                                              │
│             ↓                                              │
│  Login Page (/login)                                      │
│  ┌────────────────────────────────┐                       │
│  │  Registration Tab (isLogin=false)                      │
│  │                                │                       │
│  │  [ First Name ]                │                       │
│  │  [ Last Name  ]                │                       │
│  │  [ Username   ]                │                       │
│  │  [ Email      ]                │                       │
│  │  [ Password   ]                │                       │
│  │  [ Register Button ]           │                       │
│  └────────────────┬───────────────┘                       │
│                   │                                       │
│                   ↓                                       │
│        handleRegister(e)                                 │
│        ├─ setLoading(true)                               │
│        ├─ Validate data                                  │
│        └─ POST to /api/users/register/                   │
│                   │                                      │
│                   ↓                                      │
└───────────────────┼──────────────────────────────────────┘
                    │
                    │ HTTP POST
                    │ Content-Type: application/json
                    │ {
                    │   "username": "john_doe",
                    │   "email": "john@test.com",
                    │   "password": "securepass123",
                    │   "first_name": "John",
                    │   "last_name": "Doe"
                    │ }
                    ↓
┌─────────────────────────────────────────────────────────────┐
│                  BACKEND (Django)                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  app/api/views.py: UserViewSet.register()                 │
│  ┌─────────────────────────────────────────┐              │
│  │ 1. Validate data with UserRegistration  │              │
│  │    Serializer                           │              │
│  │                                         │              │
│  │ 2. Create User object:                  │              │
│  │    User.objects.create_user()           │              │
│  │                                         │              │
│  │ 3. Auto-create StudentProfile:          │              │
│  │    StudentProfile.objects.create()      │              │
│  │                                         │              │
│  │ 4. Return user data (201 Created)       │              │
│  └─────────────┬───────────────────────────┘              │
│                │                                          │
│                ↓                                          │
│  Database (SQLite3)                                      │
│  ┌──────────────────────────────────┐                    │
│  │  auth_user table                 │                    │
│  │  ├─ id: 1                        │                    │
│  │  ├─ username: john_doe           │                    │
│  │  ├─ email: john@test.com         │                    │
│  │  ├─ password: (hashed)           │                    │
│  │  └─ first_name, last_name        │                    │
│  │                                  │                    │
│  │  app_studentprofile table        │                    │
│  │  ├─ id: 1                        │                    │
│  │  ├─ user_id: 1                   │                    │
│  │  └─ major, year, bio, avatar     │                    │
│  └─────────────┬────────────────────┘                    │
│                │                                         │
│                ↓                                         │
│  Return Success (JSON 201)                              │
│  {                                                      │
│    "message": "User registered successfully",           │
│    "user_id": 1                                         │
│  }                                                      │
│                                                        │
└────────────────┼────────────────────────────────────────┘
                 │
                 │ HTTP Response
                 ↓
┌─────────────────────────────────────────────────────────────┐
│                  FRONTEND (React)                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  handleRegister() - Response Handler                       │
│  ├─ response.ok === true                                  │
│  ├─ Show success message: "Registration successful"       │
│  ├─ Clear form                                            │
│  ├─ Switch to login form (setIsLogin(true))               │
│  └─ User can now login                                    │
│                                                           │
└─────────────────────────────────────────────────────────────┘
```

---

## User Login Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Login Page (/login)                                      │
│  ┌────────────────────────────────┐                       │
│  │  Login Tab (isLogin=true)      │                       │
│  │                                │                       │
│  │  [ Username ]                  │                       │
│  │  [ Password ]                  │                       │
│  │  [ Login Button ]              │                       │
│  └────────────────┬───────────────┘                       │
│                   │                                       │
│                   ↓                                       │
│        handleLogin(e)                                    │
│        ├─ setLoading(true)                               │
│        ├─ Validate inputs                                │
│        └─ POST to /api/users/login/                      │
│                   │                                      │
│                   ↓                                      │
└───────────────────┼──────────────────────────────────────┘
                    │
                    │ HTTP POST
                    │ {
                    │   "username": "john_doe",
                    │   "password": "securepass123"
                    │ }
                    ↓
┌─────────────────────────────────────────────────────────────┐
│                  BACKEND (Django)                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  app/api/views.py: UserViewSet.login()                    │
│  ┌────────────────────────────────────┐                   │
│  │ 1. Validate with UserLoginSerializer                   │
│  │                                    │                   │
│  │ 2. Authenticate user:              │                   │
│  │    authenticate(                   │                   │
│  │      username=username,            │                   │
│  │      password=password              │                   │
│  │    )                               │                   │
│  │                                    │                   │
│  │ 3. If valid: return user data      │                   │
│  │    {                               │                   │
│  │      "id": 1,                      │                   │
│  │      "username": "john_doe",       │                   │
│  │      "email": "john@test.com",     │                   │
│  │      "first_name": "John",         │                   │
│  │      "last_name": "Doe"            │                   │
│  │    }                               │                   │
│  │                                    │                   │
│  │ 4. If invalid: return 401          │                   │
│  │    {"error": "Invalid credentials"}│                   │
│  └────────────────┬────────────────────┘                  │
│                   │                                       │
│                   ↓                                       │
│  Return User Data (JSON 200)                              │
│                                                           │
└────────────────┼───────────────────────────────────────────┘
                 │
                 │ HTTP Response
                 ↓
┌─────────────────────────────────────────────────────────────┐
│                  FRONTEND (React)                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  handleLogin() - Response Handler                          │
│  ├─ response.ok === true                                  │
│  │  ├─ const userData = await response.json()             │
│  │  │  // {id, username, email, first_name, last_name}   │
│  │  │                                                     │
│  │  ├─ setUser(userData)  ← Save to CartContext          │
│  │  │                                                     │
│  │  ├─ localStorage.setItem(                              │
│  │  │    'user',                                          │
│  │  │    JSON.stringify(userData)                         │
│  │  │  )  ← Save to localStorage                         │
│  │  │                                                     │
│  │  └─ navigate('/ticket')  ← Redirect to events page    │
│  │                                                       │
│  └─ response.ok === false                                │
│     └─ setError('Invalid username or password')           │
│                                                           │
│  Component State Updated:                                 │
│  ├─ user: {id: 1, username: 'john_doe', ...}             │
│  ├─ cartItems: []                                         │
│  └─ Header re-renders with username                       │
│                                                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Session Persistence

```
┌─────────────────────────────────────┐
│      Browser localStorage           │
├─────────────────────────────────────┤
│                                     │
│  Key: 'user'                        │
│  Value: {                           │
│    "id": 1,                         │
│    "username": "john_doe",          │
│    "email": "john@test.com",        │
│    "first_name": "John",            │
│    "last_name": "Doe"               │
│  }                                  │
│                                     │
└──────────┬──────────────────────────┘
           │
           │ On Page Load/Refresh
           ↓
┌─────────────────────────────────────┐
│      App.jsx Component              │
├─────────────────────────────────────┤
│                                     │
│  useEffect(() => {                  │
│    const savedUser =                │
│      localStorage.getItem('user')   │
│                                     │
│    if (savedUser) {                 │
│      setUser(JSON.parse(savedUser)) │
│      cartCount = items.length       │
│    }                                │
│  }, [])                             │
│                                     │
└──────────┬──────────────────────────┘
           │
           ↓
┌─────────────────────────────────────┐
│    CartContext.Provider             │
├─────────────────────────────────────┤
│  Available to all components        │
│  via useContext(CartContext)        │
└─────────────────────────────────────┘
           │
           ├─→ Header (shows username)
           ├─→ Cart (access to items)
           ├─→ Profile (shows user data)
           └─→ Ticket (can create events)
```

---

## Create Event Flow

```
┌────────────────────────────────────────────────┐
│           FRONTEND - Ticket.jsx                │
├────────────────────────────────────────────────┤
│                                                │
│  [Create New Event Button]                    │
│         ↓                                      │
│  Event Creation Form                          │
│  ┌──────────────────────────────┐             │
│  │ Title: "Study Session"       │             │
│  │ Category: education          │             │
│  │ Date: 2024-02-15             │             │
│  │ Time: 14:00                  │             │
│  │ Location: Library            │             │
│  │ Price: 5.00                  │             │
│  │ Tickets: 50                  │             │
│  │ [Create Event Button]        │             │
│  └──────────────┬───────────────┘             │
│                 │                             │
│                 ↓                             │
│      handleCreateEvent()                     │
│      ├─ Check user logged in                 │
│      ├─ Validate form data                   │
│      └─ POST to /api/events/create_event/    │
│                 │                            │
└─────────────────┼────────────────────────────┘
                  │
                  │ HTTP POST
                  │ Authorization: Bearer {token}
                  │ {
                  │   "title": "Study Session",
                  │   "category": "education",
                  │   "date": "2024-02-15",
                  │   "time": "14:00:00",
                  │   "location": "Library",
                  │   "price": "5.00",
                  │   "is_free": false,
                  │   "tickets_left": 50
                  │ }
                  ↓
┌────────────────────────────────────────────────┐
│       BACKEND - PostViewSet                    │
├────────────────────────────────────────────────┤
│                                                │
│  create_event() Action                        │
│  ├─ Validate request.user is authenticated    │
│  ├─ Validate data with TicketSerializers      │
│  ├─ Create Event object:                      │
│  │  Event.objects.create(                     │
│  │    title="Study Session",                  │
│  │    category="education",                   │
│  │    ...                                     │
│  │    created_by=request.user  ← Link owner  │
│  │  )                                         │
│  │                                            │
│  └─ Return event data (201 Created)           │
│                                               │
│  Database: Event Created                      │
│  ├─ id: 1                                     │
│  ├─ title: Study Session                      │
│  ├─ created_by_id: 1 (john_doe's user id)    │
│  └─ tickets_left: 50                          │
│                                               │
└────────────────┬───────────────────────────────┘
                 │
                 │ HTTP Response 201
                 │ {event data}
                 ↓
┌────────────────────────────────────────────────┐
│           FRONTEND - Ticket.jsx                │
├────────────────────────────────────────────────┤
│                                                │
│  Response Handler                             │
│  ├─ Show success: "Event created!"            │
│  ├─ Clear form                                │
│  ├─ Hide form                                 │
│  ├─ fetchTickets() to refresh list            │
│  └─ Event appears in events grid              │
│                                               │
└────────────────────────────────────────────────┘
```

---

## Add to Cart & Checkout Flow

```
┌────────────────────────────────────────┐
│      FRONTEND - Ticket.jsx             │
├────────────────────────────────────────┤
│                                        │
│  Event Card                           │
│  [Get Ticket Button]                  │
│         ↓                              │
│  handleBuyTicket(ticket)              │
│  ├─ Check user logged in              │
│  ├─ addToCart(ticket)                 │
│  │  └─ Save to CartContext            │
│  │     cartItems.push(ticket)         │
│  │                                    │
│  └─ Show success message              │
│     Cart icon updates with count      │
│                                       │
│  Later: User clicks cart icon         │
│         ↓                             │
│  Navigate to /cart                    │
│         ↓                             │
│  Cart.jsx                            │
│  ┌──────────────────────────────┐    │
│  │ Order Summary                │    │
│  │ ├─ Items in cart             │    │
│  │ ├─ Quantities                │    │
│  │ ├─ Total price               │    │
│  │ └─ [Complete Purchase Button]│    │
│  └──────────────┬───────────────┘    │
│                 │                    │
│                 ↓                    │
│      handleCheckout()               │
│      ├─ For each cart item:          │
│      │  └─ POST /api/orders/create   │
│      │     {event_id, quantity}      │
│      │                               │
│      └─ Clear cart on success        │
│                                      │
└──────────────────┼───────────────────┘
                   │
                   │ Multiple HTTP POSTs
                   │ (one per item)
                   ↓
┌────────────────────────────────────────┐
│    BACKEND - OrderViewSet              │
├────────────────────────────────────────┤
│                                        │
│  create_order() Action (per item)      │
│  ├─ Validate event exists              │
│  ├─ Check tickets available            │
│  ├─ Create Order object:               │
│  │  Order.objects.create(              │
│  │    user=request.user,               │
│  │    event=event,                     │
│  │    quantity=quantity,               │
│  │    total_price=price * quantity,    │
│  │    status='pending'                 │
│  │  )                                  │
│  │                                    │
│  ├─ Decrement tickets:                 │
│  │  event.tickets_left -= quantity    │
│  │  event.save()                       │
│  │                                    │
│  └─ Return order data (201 Created)    │
│                                        │
│  Database Updates:                     │
│  ├─ app_order table: new row added    │
│  └─ app_event table: tickets_left-=qty│
│                                        │
└────────────────┬───────────────────────┘
                 │
                 │ HTTP Responses 201
                 │ (all orders created)
                 ↓
┌────────────────────────────────────────┐
│      FRONTEND - Cart.jsx               │
├────────────────────────────────────────┤
│                                        │
│  Response Handler                      │
│  ├─ All orders successful?             │
│  │  ├─ clearCart()                     │
│  │  │  └─ cartItems = []               │
│  │  │                                  │
│  │  ├─ Show: "Orders placed!"          │
│  │  └─ Redirect to /ticket             │
│  │                                     │
│  └─ Some orders failed?                │
│     └─ Show: "Checkout failed"         │
│        Keep cart for retry             │
│                                        │
└────────────────────────────────────────┘
```

---

## Header State Changes

```
┌──────────────────────────────────────────────────┐
│           Header Component                       │
├──────────────────────────────────────────────────┤
│                                                  │
│  NOT LOGGED IN                   LOGGED IN       │
│  ┌────────────────────┐          ┌────────────┐ │
│  │ [Sign In Button]   │          │ 🛒 (5) ← cart icon & count
│  │ [Get Started Button]           │ 👤 john_doe│ │
│  └────────────────────┘          └────────────┘ │
│        ↓ click                         ↓ click    │
│    /login page                    /profile page  │
│                                                  │
│  On Login Success:                               │
│  ├─ setUser() called                             │
│  ├─ localStorage updated                         │
│  ├─ Header re-renders                           │
│  └─ Shows profile button instead of auth buttons │
│                                                  │
│  On Logout:                                      │
│  ├─ setUser(null)                               │
│  ├─ localStorage cleared                        │
│  ├─ Header re-renders                           │
│  └─ Shows auth buttons again                     │
│                                                  │
└──────────────────────────────────────────────────┘
```

---

## Data Flow Summary

```
                    App.jsx
                      │
                      ├─→ CartProvider (wrapper)
                      │     │
                      │     ├─ user state
                      │     ├─ cartItems state
                      │     ├─ setUser()
                      │     ├─ addToCart()
                      │     └─ clearCart()
                      │
                      ├─→ Routes
                      │     ├─→ / (Home)
                      │     │    └─→ [Get Started] → /login
                      │     │
                      │     ├─→ /login (Login)
                      │     │    ├─ POST /api/users/register/
                      │     │    └─ POST /api/users/login/
                      │     │         └─→ setUser() + navigate('/ticket')
                      │     │
                      │     ├─→ /ticket (Events)
                      │     │    ├─ GET /api/events/
                      │     │    ├─ POST /api/events/create_event/
                      │     │    └─ addToCart() on "Get Ticket"
                      │     │
                      │     ├─→ /cart (Cart)
                      │     │    └─ POST /api/orders/create_order/ (checkout)
                      │     │         └─→ clearCart() on success
                      │     │
                      │     └─→ /profile (Profile)
                      │          ├─ GET /api/users/profile/
                      │          └─ GET /api/orders/my_orders/
                      │
                      └─→ Header
                           ├─ Shows username if logged in
                           ├─ Shows cart count
                           └─ Navigation buttons
```

---

**This diagram shows the complete flow from registration through checkout!**
