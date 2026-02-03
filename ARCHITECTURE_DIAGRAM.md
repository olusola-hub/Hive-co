# 📊 Data Flow Architecture - Ticket Page

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND                           │
│           http://localhost:5173/ticket                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Ticket.jsx Component                               │  │
│  │                                                      │  │
│  │  State Variables:                                   │  │
│  │  ├─ tickets (API data)                             │  │
│  │  ├─ loading (boolean)                              │  │
│  │  ├─ error (string)                                 │  │
│  │  ├─ searchTerm (string)                            │  │
│  │  └─ selectedCategory (string)                      │  │
│  │                                                      │  │
│  │  Functions:                                         │  │
│  │  ├─ fetchTickets() → Calls API                     │  │
│  │  ├─ getCategories() → Generates filter options     │  │
│  │  ├─ handleBuyTicket() → Purchase handler           │  │
│  │  └─ filteredTickets → Filtered array               │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  UI Components                                       │  │
│  │  ├─ Loading Spinner (while loading)                │  │
│  │  ├─ Error Alert (if error occurs)                  │  │
│  │  ├─ Search Bar (real-time filtering)               │  │
│  │  ├─ Category Buttons (dynamic from data)           │  │
│  │  ├─ Event Cards Grid (displays tickets)            │  │
│  │  └─ Empty States (no results)                      │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↑
                    HTTP REQUESTS
                    (via fetch API)
                            ↑
┌─────────────────────────────────────────────────────────────┐
│                   DJANGO BACKEND                            │
│            http://127.0.0.1:8000/api/app/                   │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  REST API Endpoint (DRF)                            │  │
│  │  ├─ URL: /api/app/                                 │  │
│  │  ├─ Method: GET                                     │  │
│  │  └─ Returns: Paginated Event data                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  PostViewSet (ModelViewSet)                         │  │
│  │  ├─ queryset: Event.objects.all()                  │  │
│  │  └─ serializer_class: TicketSerializers            │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  TicketSerializers                                  │  │
│  │  ├─ title                                           │  │
│  │  ├─ category                                        │  │
│  │  ├─ date                                            │  │
│  │  ├─ time                                            │  │
│  │  ├─ location                                        │  │
│  │  ├─ price                                           │  │
│  │  ├─ tickets_left                                    │  │
│  │  ├─ is_popular                                      │  │
│  │  └─ rating                                          │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Django ORM                                         │  │
│  │  └─ Event.objects.all()                            │  │
│  └──────────────────────────────────────────────────────┘  │
│                          ↓                                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Database (SQLite)                                  │  │
│  │  └─ Events Table                                    │  │
│  │     ├─ id                                           │  │
│  │     ├─ title                                        │  │
│  │     ├─ category                                     │  │
│  │     ├─ date                                         │  │
│  │     ├─ time                                         │  │
│  │     ├─ location                                     │  │
│  │     ├─ price                                        │  │
│  │     ├─ is_free                                      │  │
│  │     ├─ tickets_left                                 │  │
│  │     ├─ is_popular                                   │  │
│  │     ├─ rating                                       │  │
│  │     └─ created_at                                   │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Lifecycle

```
1. COMPONENT MOUNTS
   └─→ useEffect() runs

2. EFFECT HOOK
   └─→ fetchTickets() is called

3. FETCH REQUEST
   └─→ GET http://127.0.0.1:8000/api/app/
       ├─ setLoading(true)
       ├─ setError(null)

4. RESPONSE RECEIVED
   ├─ Success Path:
   │  ├─ Transform data
   │  ├─ Enhance with defaults
   │  ├─ setTickets(enhancedTickets)
   │  └─ setLoading(false)
   │
   └─ Error Path:
      ├─ setError(err.message)
      ├─ setTickets([])
      └─ setLoading(false)

5. STATE UPDATES TRIGGER RE-RENDER
   └─→ UI displays:
       ├─ Loading spinner (if loading)
       ├─ Error message (if error)
       ├─ Events grid (if data)
       └─ Empty state (if no data)

6. USER INTERACTIONS
   ├─ Search input → Filter results
   ├─ Category click → Filter results
   ├─ "Get Ticket" click → handleBuyTicket()
   └─ "Try Again" click → fetchTickets()
```

---

## Data Transformation Flow

```
BACKEND DATA                    TRANSFORMATION              FRONTEND DATA
────────────────────────────────────────────────────────────────────────

{
  "title": "Food Rally"    ──→   about: "Food Rally"   ──→   about
  "category": "food"       ──→   category: "food"      ──→   category
  "date": "2024-04-20"     ──→   date: "2024-04-20"    ──→   date
  "time": "11:00:00"       ──→   time: "11:00:00"      ──→   time
  "location": "Central Q"  ──→   location: "Central Q" ──→   location
  "price": "15.00"         ──→   price: "$15.00"       ──→   price
  "is_free": false         ──→   (included in price)
  "tickets_left": 200      ──→   ticketsLeft: 200      ──→   ticketsLeft
  "is_popular": true       ──→   popular: true         ──→   popular
  "rating": 4.7            ──→   rating: 4.7           ──→   rating
}                               + Added Fields:
                                  image: "🍔" (from category)
                                  id: from database
```

---

## State Management Flow

```
┌─────────────────────────────────────────────────────┐
│ User Loads Ticket Page                              │
└─────────────────┬───────────────────────────────────┘
                  ↓
        ┌─────────────────────┐
        │ loading = true      │
        │ error = null        │
        │ tickets = []        │
        └─────────────────────┘
                  ↓
      ┌──────────────────────────┐
      │ Fetch from Backend API   │
      └──────────────────────────┘
                  ↓
        ┌─────────────────────────────────────────┐
        │         API Response?                   │
        └────────┬────────────────────────┬───────┘
                 │                        │
        SUCCESS  ↓                        ↓  ERROR
        ┌─────────────────┐    ┌──────────────────┐
        │ tickets = data  │    │ error = message  │
        │ loading = false │    │ loading = false  │
        │ error = null    │    │ tickets = []     │
        └────────┬────────┘    └────────┬─────────┘
                 │                      │
                 └─────────┬────────────┘
                           ↓
        ┌──────────────────────────────────┐
        │ Component Re-renders              │
        └──────────────────────────────────┘
                           ↓
                ┌───────────────────────┐
                │ Display Result:       │
                ├───────────────────────┤
                │ - Loading spinner     │
                │ - Error message       │
                │ - Event cards         │
                │ - Empty state         │
                └───────────────────────┘
```

---

## Search & Filter Flow

```
USER ACTIONS                  STATE CHANGE              FILTERED RESULT
──────────────────────────────────────────────────────────────────────

Type in Search        ──→  searchTerm = "art"   ──→  Filter tickets
                                                     where title includes "art"

Click Category        ──→  selectedCategory =   ──→  Filter tickets
                           "Education"               where category matches

Clear Filters         ──→  searchTerm = ""      ──→  Show all tickets
                           selectedCategory =
                           "All"

filteredTickets = tickets.filter(ticket => {
  const categoryMatch = selectedCategory === "All" ||
                       ticket.category === selectedCategory;
  const searchMatch = ticket.about
                      .toLowerCase()
                      .includes(searchTerm.toLowerCase());
  return categoryMatch && searchMatch;
});
```

---

## Error Handling Flow

```
┌─────────────────────────────────────────────────────┐
│ Try Block                                           │
├─────────────────────────────────────────────────────┤
│ setLoading(true)                                    │
│ fetch(apiUrl)                                       │
│ if (!response.ok) throw Error                       │
│ const data = await response.json()                  │
│ Transform and setTickets(data)                      │
└──────────┬──────────────────────────────────────────┘
           ↓
    ┌──────────────┐
    │   Error?     │
    └────┬─────┬──┘
    YES  │     │  NO
        ↓     ↓
    ┌────────┐  ┌─────────────┐
    │ Catch  │  │ Finally     │
    │ Block  │  ├─────────────┤
    │        │  │ setLoading  │
    │ Error: │  │ (false)     │
    │ -msg   │  └─────────────┘
    │ -log   │
    └────────┘
```

---

## Request/Response Cycle

```
FRONTEND                          BACKEND
─────────────────────────────────────────────

User visits /ticket
        │
        ├─→ Component Mount
        │   └─→ useEffect Hook
        │
        ├─→ fetchTickets()
        │   ├─ setLoading(true)
        │   ├─ setError(null)
        │
        ├─→ fetch('http://127.0.0.1:8000/api/app/')
        │                           │
        │                           ├─→ Django receives GET request
        │                           │
        │                           ├─→ PostViewSet.list()
        │                           │   └─→ Event.objects.all()
        │                           │
        │                           ├─→ TicketSerializers
        │                           │   └─→ Serialize Event data
        │                           │
        │                           ├─→ DRF Pagination
        │                           │   └─→ Add count, next, previous
        │                           │
        │ ←─────── 200 OK + JSON ──┤
        │                           │
        └─→ Parse Response
            ├─→ Transform Data
            ├─→ setTickets(enhanced)
            ├─→ setLoading(false)
            │
            └─→ Re-render Component
                ├─→ Display Event Cards
                ├─→ Show Categories
                ├─→ Enable Search
                └─→ Ready for User Input
```

---

## Environment Variables

```
Frontend (.env)
───────────────────────────────────────
VITE_API_URL = http://127.0.0.1:8000/api/
                                └─ Read in: import.meta.env.VITE_API_URL
                                └ Used in: fetchTickets() function
                                └ Result: http://127.0.0.1:8000/api/app/
```

---

## Database Schema

```
Events Table
──────────────────────────────────────
ID              (Primary Key)
title           (CharField)
slug            (SlugField) - Auto-generated
category        (CharField) - food, art, education, party, other
is_popular      (BooleanField)
rating          (DecimalField)
date            (DateField)
time            (TimeField)
location        (CharField)
price           (DecimalField)
is_free         (BooleanField)
tickets_left    (PositiveIntegerField)
image           (ImageField - optional)
created_at      (DateTimeField) - Auto
```

---

## API Contract

```
REQUEST
───────────────────────────────────────
GET /api/app/
Headers:
  - Content-Type: application/json

RESPONSE (200 OK)
───────────────────────────────────────
{
  "count": 4,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "title": "Campus Food Truck Rally",
      "category": "food",
      "date": "2024-04-20",
      "time": "11:00:00",
      "location": "Central Quad",
      "price": "15.00",
      "tickets_left": 200,
      "is_popular": true,
      "rating": "4.7"
    },
    // ... more events
  ]
}

ERROR RESPONSE (400+)
───────────────────────────────────────
{
  "detail": "Error message"
}
```

---

**This architecture ensures clean separation of concerns between frontend and backend!**
