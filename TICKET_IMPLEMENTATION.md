# 🎫 Ticket Page - Backend Integration & Functionality

## What Was Implemented

The Ticket.jsx page has been completely updated to fetch data from your Django backend and includes full functionality.

---

## 🔄 API Integration

### Backend Endpoint

```
GET http://127.0.0.1:8000/api/app/
```

### Data Flow

1. **Component Mounts** → `useEffect` triggers
2. **Fetch Data** → Calls backend API
3. **Transform Data** → Maps database fields to UI
4. **Render Events** → Displays tickets on page

### Data Transformation

Backend fields → Frontend display:

```javascript
- title → about (event name)
- category → category (event type)
- date → date (event date)
- time → time (event time)
- location → location (event venue)
- price → price (formatted with $ or "Free")
- is_free → price (displays "Free")
- tickets_left → ticketsLeft (availability)
- is_popular → popular (trending badge)
- rating → rating (star display)
```

---

## 📋 Features Added

### 1. **Data Fetching** ✅

- Fetches from Django API on component mount
- Handles loading state with spinner
- Shows error messages if API fails
- Retry button to refetch data

### 2. **Error Handling** ✅

- Try/catch blocks for network errors
- User-friendly error messages
- Retry functionality
- Fallback empty state

### 3. **Loading State** ✅

- Loading spinner while fetching
- Prevents UI from showing empty data

### 4. **Search Functionality** ✅

- Real-time search by event title
- Case-insensitive matching
- Works with filtered categories

### 5. **Category Filtering** ✅

- Dynamically generated from fetched data
- "All" option to see all events
- Combines with search for advanced filtering

### 6. **Event Display** ✅

- Shows event title, category, rating
- Displays date, time, location
- Shows price and ticket availability
- Trending badge for popular events
- Category emoji icons

### 7. **Interactive Features** ✅

- Hover effects on event cards
- "Get Ticket" button with click handler
- Clear filters option
- Subscribe to notifications CTA

### 8. **Empty States** ✅

- No events available
- No search results
- Error state with retry button

---

## 🛠️ How Data Flows

```
Django Backend
    ↓
    API: /api/app/ (Event Model)
    ↓
    Frontend Fetches (useEffect)
    ↓
    Data Transform (map over results)
    ↓
    State Update (setTickets)
    ↓
    Filter & Search
    ↓
    Render UI
```

---

## 🔧 Code Structure

### State Variables

```javascript
const [searchTerm, setSearchTerm] = useState("");
const [selectedCategory, setSelectedCategory] = useState("All");
const [tickets, setTickets] = useState([]); // Fetched events
const [loading, setLoading] = useState(true); // Loading state
const [error, setError] = useState(null); // Error message
const [selectedTickets, setSelectedTickets] = useState([]);
```

### Main Functions

#### `fetchTickets()` - Fetches data from backend

```javascript
const fetchTickets = async () => {
  try {
    setLoading(true);
    const apiUrl = `${import.meta.env.VITE_API_URL}app/`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    // Transform and enhance data
    setTickets(enhancedTickets);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

#### `getCategories()` - Gets unique categories

```javascript
const getCategories = () => {
  const uniqueCategories = new Set(tickets.map((t) => t.category));
  return ["All", ...Array.from(uniqueCategories)];
};
```

#### `handleBuyTicket()` - Handle ticket purchase

```javascript
const handleBuyTicket = (ticket) => {
  console.log("Buying ticket:", ticket);
  alert(`Ticket for "${ticket.about}" added to cart!`);
  // TODO: Implement actual purchase flow
};
```

---

## 🎨 UI Components

### 1. **Loading State**

- Spinner animation
- "Loading events..." message

### 2. **Error State**

- Alert box with error details
- Retry button to fetch again

### 3. **Search Bar**

- Input field with search icon
- Real-time filtering

### 4. **Category Buttons**

- Dynamic buttons from fetched data
- Active state highlighting
- Click to filter

### 5. **Event Cards**

- Gradient header with emoji icon
- Category badge with color
- Star rating
- Event details (date, time, location)
- Price box
- "Get Ticket" button

### 6. **Empty States**

- Different messages for no data vs no results
- Clear filters button

---

## 🔌 Environment Configuration

### Required in `.env`

```
VITE_API_URL=http://127.0.0.1:8000/api/
```

This is already set up in your frontend.

---

## 📊 API Response Format

Expected format from `/api/app/`:

```json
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
      "price": "15.00",
      "tickets_left": 200,
      "is_popular": true,
      "rating": 4.7,
      "is_free": false
    }
    // ... more events
  ]
}
```

---

## ✨ Features to Implement Next

### Phase 2 - Purchase System

- [ ] Add to cart functionality
- [ ] Checkout flow
- [ ] Payment integration
- [ ] Order confirmation

### Phase 3 - User Features

- [ ] Save favorite events
- [ ] Event reminders
- [ ] User reviews/ratings
- [ ] Share events

### Phase 4 - Advanced Filtering

- [ ] Price range slider
- [ ] Date range picker
- [ ] Location filter
- [ ] Rating filter
- [ ] Sort options (popularity, price, etc.)

### Phase 5 - Admin Features

- [ ] Event management
- [ ] Ticket sales analytics
- [ ] Event capacity tracking
- [ ] Email notifications

---

## 🐛 Troubleshooting

### Issue: "No events found" on page load

**Solution:**

1. Check if backend is running: `python manage.py runserver`
2. Check if Events table has data
3. Check browser console for API errors

### Issue: CORS Error

**Solution:**

- Ensure CORS is enabled in Django settings
- Check `CORS_ALLOWED_ORIGINS` includes frontend URL

### Issue: Data not displaying correctly

**Solution:**

- Check API response format matches expected structure
- Verify field names match in serializer
- Check browser DevTools → Network tab for API response

---

## 🚀 Testing the Integration

1. **Start backend:**

   ```bash
   cd backend
   python manage.py runserver
   ```

2. **Start frontend:**

   ```bash
   cd frontend/hiveCo
   npm run dev
   ```

3. **Visit:** `http://localhost:5173/ticket`

4. **Test features:**
   - Page loads with data
   - Search works
   - Filters work
   - Click "Get Ticket" button
   - Error handling (stop backend and refresh)

---

## 📝 Database Notes

### Event Model

```python
class Event(models.Model):
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, blank=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    is_popular = models.BooleanField(default=False)
    rating = models.DecimalField(max_digits=2, decimal_places=1)
    date = models.DateField()
    time = models.TimeField()
    location = models.CharField(max_length=255)
    price = models.DecimalField(max_digits=6, decimal_places=2)
    is_free = models.BooleanField(default=False)
    tickets_left = models.PositiveIntegerField(default=0)
    image = models.ImageField(upload_to='event_images/')
    created_at = models.DateTimeField(auto_now_add=True)
```

### To add test data:

```python
Event.objects.create(
    title="Test Event",
    category="food",
    date="2024-04-20",
    time="11:00",
    location="Central Quad",
    price=15.00,
    tickets_left=100,
    is_popular=True,
    rating=4.5
)
```

---

## 🔐 Security Considerations

- ✅ Input validation on search/filters
- ✅ CORS protection enabled
- ⚠️ TODO: Authentication for purchases
- ⚠️ TODO: Payment security (never store CC data)
- ⚠️ TODO: Rate limiting on API

---

## 📈 Performance Tips

1. **Caching**

   ```javascript
   // Cache events for 5 minutes
   const [cachedEvents, setCachedEvents] = useState(null);
   const [cacheTime, setCacheTime] = useState(0);
   ```

2. **Pagination** (if many events)

   ```javascript
   // API already supports pagination if implemented in backend
   ```

3. **Lazy Loading**
   - Only load visible events on scroll

---

## 🎯 Next Steps

1. **Test the integration** - Make sure data loads
2. **Add more events** to database
3. **Implement Phase 2** - Purchase system
4. **Deploy backend** - Make API accessible
5. **Set up payment** - Stripe/PayPal integration

---

**Ticket page is now fully functional with live backend data! 🎉**
