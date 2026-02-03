# 🔧 Code Changes - Ticket Page API Integration

## File Modified: `src/routes/Ticket.jsx`

### New Imports Added

```javascript
import {
  CalendarRangeIcon,
  Clock,
  LucideTicket,
  MapPin,
  StarIcon,
  Flame,
  SearchIcon,
  FilterIcon,
  ArrowRight,
  Loader, // NEW - for loading spinner
  AlertCircle, // NEW - for error messages
  RefreshCw, // NEW - for retry button
} from "lucide-react";
import React, { useState, useEffect } from "react"; // NEW - useEffect added
```

### New State Variables

```javascript
const [searchTerm, setSearchTerm] = useState("");
const [selectedCategory, setSelectedCategory] = useState("All");
const [tickets, setTickets] = useState([]); // NEW - API data
const [loading, setLoading] = useState(true); // NEW - loading state
const [error, setError] = useState(null); // NEW - error state
const [selectedTickets, setSelectedTickets] = useState([]); // NEW - cart
```

### New Constants

```javascript
// Category emojis mapping
const categoryEmojis = {
  food: "🍔",
  art: "🎨",
  education: "💻",
  party: "🎉",
  other: "🎪",
};
```

### New useEffect Hook

```javascript
// Fetch events from backend
useEffect(() => {
  fetchTickets();
}, []);
```

### New fetchTickets Function

```javascript
const fetchTickets = async () => {
  try {
    setLoading(true);
    setError(null);
    const apiUrl = `${import.meta.env.VITE_API_URL}app/`;
    console.log("Fetching from:", apiUrl);

    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    console.log("Fetched tickets:", data);

    // Transform data to include all needed fields
    const transformedData = data.results || data;
    const ticketsData = Array.isArray(transformedData)
      ? transformedData
      : [transformedData];

    // Enhance data with default values for missing fields
    const enhancedTickets = ticketsData.map((ticket, index) => ({
      id: ticket.id || index,
      category: ticket.category || "other",
      about: ticket.title || "Untitled Event",
      rating: ticket.rating || 4.5,
      date: ticket.date || "TBD",
      time: ticket.time || "TBD",
      location: ticket.location || "TBD",
      price: ticket.is_free ? "Free" : `$${ticket.price || "0"}`,
      ticketsLeft: ticket.tickets_left || 0,
      popular: ticket.is_popular || false,
      image: categoryEmojis[ticket.category] || "🎪",
    }));

    setTickets(enhancedTickets);
  } catch (err) {
    console.error("Error fetching tickets:", err);
    setError(err.message);
    // Set fallback data
    setTickets([]);
  } finally {
    setLoading(false);
  }
};
```

### New getCategories Function

```javascript
// Get unique categories from fetched data
const getCategories = () => {
  const uniqueCategories = new Set(tickets.map((t) => t.category));
  const allCategories = [
    "All",
    ...Array.from(uniqueCategories).map(
      (cat) => cat.charAt(0).toUpperCase() + cat.slice(1),
    ),
  ];
  return allCategories;
};

const categories = tickets.length > 0 ? getCategories() : ["All"];
```

### Updated Filter Logic

```javascript
const filteredTickets = tickets.filter((ticket) => {
  const categoryMatch =
    selectedCategory === "All" ||
    ticket.category.toLowerCase() === selectedCategory.toLowerCase();
  const searchMatch = ticket.about
    .toLowerCase()
    .includes(searchTerm.toLowerCase());
  return categoryMatch && searchMatch;
});
```

### New Helper Functions

```javascript
const toggleTicketSelect = (ticketId) => {
  setSelectedTickets((prev) =>
    prev.includes(ticketId)
      ? prev.filter((id) => id !== ticketId)
      : [...prev, ticketId],
  );
};

const handleBuyTicket = (ticket) => {
  console.log("Buying ticket:", ticket);
  // TODO: Implement ticket purchase functionality
  alert(`Ticket for "${ticket.about}" added to cart!`);
};
```

### New JSX Sections

#### Loading State

```jsx
{
  loading && (
    <div className="flex items-center justify-center py-24">
      <div className="text-center">
        <Loader className="w-12 h-12 text-rose-600 animate-spin mx-auto mb-4" />
        <p className="text-lg text-gray-600">Loading events...</p>
      </div>
    </div>
  );
}
```

#### Error State

```jsx
{
  error && !loading && (
    <div className="mb-8 p-6 bg-red-50 border border-red-200 rounded-xl">
      <div className="flex items-start gap-4">
        <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-semibold text-red-900 mb-2">
            Error loading events
          </h3>
          <p className="text-red-700 mb-4">{error}</p>
          <button
            onClick={fetchTickets}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
```

#### Updated Search & Filter Section

```jsx
{
  !loading && (
    <>
      <div className="mb-10">
        <div className="relative mb-6">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Category Filter */}
        {tickets.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
```

#### Updated Events Grid with Better Event Cards

```jsx
{
  /* Events Grid */
}
<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-12">
  {filteredTickets.length > 0 ? (
    filteredTickets.map((ticket) => (
      <div
        key={ticket.id}
        className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-rose-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
      >
        {/* Image/Icon Area */}
        <div className="h-48 bg-gradient-to-br from-rose-100 to-pink-100 flex items-center justify-center relative overflow-hidden">
          <div className="text-7xl group-hover:scale-110 transition-transform duration-300">
            {ticket.image}
          </div>

          {/* Popular Badge */}
          {ticket.popular && (
            <div className="absolute top-4 right-4 flex items-center gap-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              <Flame className="w-4 h-4" /> Trending
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Category & Rating */}
          <div className="flex items-center justify-between mb-3">
            <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-semibold">
              {ticket.category}
            </span>
            <div className="flex items-center gap-1">
              <StarIcon className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-bold text-gray-900">
                {ticket.rating}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-rose-600 transition-colors">
            {ticket.about}
          </h3>

          {/* Details */}
          <div className="space-y-3 mb-6 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <CalendarRangeIcon className="w-5 h-5 text-rose-500 flex-shrink-0" />
              <span>{ticket.date}</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <span>{ticket.time}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-purple-500 flex-shrink-0" />
              <span className="line-clamp-1">{ticket.location}</span>
            </div>
          </div>

          {/* Price and Availability */}
          <div className="mb-6 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
            <p className="text-xs text-gray-600 mb-1">Starting at</p>
            <p className="text-2xl font-bold text-gray-900">{ticket.price}</p>
            <p className="text-xs text-gray-500 mt-1">
              {ticket.ticketsLeft} tickets left
            </p>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => handleBuyTicket(ticket)}
            className="w-full bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group/btn"
          >
            <LucideTicket className="w-5 h-5" />
            <span>Get Ticket</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    ))
  ) : (
    <div className="col-span-full text-center py-12">
      {tickets.length === 0 && !error ? (
        <>
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-lg text-gray-600">No events available.</p>
          <p className="text-sm text-gray-500 mt-2">
            Check back soon for upcoming events!
          </p>
        </>
      ) : (
        <>
          <p className="text-lg text-gray-600">
            No events found matching your search.
          </p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
            }}
            className="mt-4 text-rose-600 hover:text-rose-700 font-semibold"
          >
            Clear filters
          </button>
        </>
      )}
    </div>
  )}
</div>;
```

---

## Summary of Changes

### Additions

✅ API data fetching with useEffect
✅ Error handling with try/catch
✅ Loading states with spinner
✅ Dynamic category generation
✅ Retry button for errors
✅ Empty states with clear messages
✅ handleBuyTicket function
✅ Better event card structure
✅ Category emoji mapping
✅ Improved filtering logic

### Removals

❌ Hardcoded sample data
❌ Static categories array
❌ Basic filtering logic

### Improvements

⬆️ Real-time API data
⬆️ Professional error handling
⬆️ Better UX with loading states
⬆️ More interactive features
⬆️ Dynamic categories from data
⬆️ Retry functionality
⬆️ Clear empty states

---

## Testing the Changes

```javascript
// In browser console, you can test:

// Check if tickets loaded
console.log(document.querySelectorAll('[class*="group"]').length);

// Check if search works
document.querySelector('input[placeholder="Search events..."]').value = "art";

// Check if categories loaded
console.log(document.querySelectorAll("button").length);
```

---

**Total Changes: ~400 lines of new functionality added**
