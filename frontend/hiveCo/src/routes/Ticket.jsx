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
  Loader,
  AlertCircle,
  RefreshCw,
  Plus,
} from "lucide-react";
import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Ticket() {
  const { addToCart, user } = useContext(CartContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "food",
    date: "",
    time: "",
    location: "",
    price: "",
    is_free: false,
    tickets_left: 100,
  });
  const [addingEvent, setAddingEvent] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  // Category emojis mapping
  const categoryEmojis = {
    food: "🍔",
    art: "🎨",
    education: "💻",
    party: "🎉",
    other: "🎪",
  };

  // Fetch events from backend
  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError(null);
      const apiUrl = `${import.meta.env.VITE_API_URL}events/`;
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
        price: ticket.is_free ? 0 : (ticket.price || 0),
        priceDisplay: ticket.is_free ? "Free" : `$${ticket.price || "0"}`,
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

  // Get unique categories from fetched data
  const getCategories = () => {
    const uniqueCategories = new Set(tickets.map((t) => t.category));
    const allCategories = [
      "All",
      ...Array.from(uniqueCategories).map(
        (cat) => cat.charAt(0).toUpperCase() + cat.slice(1)
      ),
    ];
    return allCategories;
  };

  const categories = tickets.length > 0 ? getCategories() : ["All"];

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setFormError("");
    
    if (!user) {
      setFormError("Please login to create an event");
      return;
    }
    
    if (!formData.title.trim()) {
      setFormError("Event title is required");
      return;
    }
    
    if (!formData.date || !formData.time || !formData.location.trim()) {
      setFormError("Date, time, and location are required");
      return;
    }
    
    if (!formData.is_free && (!formData.price || parseFloat(formData.price) <= 0)) {
      setFormError("Price must be greater than 0 for paid events");
      return;
    }
    
    if (!formData.tickets_left || parseInt(formData.tickets_left) <= 0) {
      setFormError("Tickets available must be at least 1");
      return;
    }

    setAddingEvent(true);
    try {
      const eventData = {
        title: formData.title,
        category: formData.category,
        date: formData.date,
        time: formData.time,
        location: formData.location,
        price: formData.is_free ? 0 : parseFloat(formData.price),
        is_free: formData.is_free,
        tickets_left: parseInt(formData.tickets_left),
      };

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}events/create_event/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(eventData),
        }
      );

      if (response.ok) {
        setAddSuccess(true);
        setFormData({
          title: "",
          category: "food",
          date: "",
          time: "",
          location: "",
          price: "",
          is_free: false,
          tickets_left: 100,
        });
        setShowCreateForm(false);
        fetchTickets();
        setTimeout(() => setAddSuccess(false), 3000);
      } else {
        const errorData = await response.json();
        setFormError(errorData.error || "Failed to create event");
      }
    } catch (err) {
      console.error("Error creating event:", err);
      setFormError("Error creating event: " + err.message);
    } finally {
      setAddingEvent(false);
    }
  };

  const handleBuyTicket = (ticket) => {
    if (!user) {
      alert("Please login to purchase tickets");
      return;
    }
    addToCart(ticket);
    setAddSuccess(true);
    setTimeout(() => setAddSuccess(false), 2000);
  };

  const filteredTickets = tickets.filter((ticket) => {
    const categoryMatch =
      selectedCategory === "All" ||
      ticket.category.toLowerCase() === selectedCategory.toLowerCase();
    const searchMatch = ticket.about
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const toggleTicketSelect = (ticketId) => {
    // Keep for potential future use
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 py-8 px-2 sm:px-8 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Events & Tickets</h1>
      <button
        className="mb-6 px-6 py-3 rounded-xl font-bold text-white bg-gray-800 shadow hover:bg-gray-700 transition-all duration-200"
        onClick={() => setShowCreateForm(!showCreateForm)}
      >
        <Plus className="inline mr-2" /> Host an Event
      </button>
      {showCreateForm && (
        <form className="w-full max-w-lg bg-white rounded-2xl shadow p-6 border border-gray-200 mb-8 animate-fade-in animate-slide-up" onSubmit={handleCreateEvent}>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Host an Event</h2>
          {formError && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
              {formError}
            </div>
          )}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Event Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="e.g., Campus Food Rally"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="food">Food</option>
                  <option value="art">Art</option>
                  <option value="education">Education</option>
                  <option value="party">Party</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Time *
                </label>
                <input
                  type="time"
                  required
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 font-semibold mb-2">
                  Location *
                </label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  placeholder="e.g., Central Quad"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  <input
                    type="checkbox"
                    checked={formData.is_free}
                    onChange={(e) =>
                      setFormData({ ...formData, is_free: e.target.checked })
                    }
                    className="mr-2"
                  />
                  Free Event
                </label>
              </div>

              {!formData.is_free && (
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Price ($) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    placeholder="0.00"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Tickets Available *
                </label>
                <input
                  type="number"
                  value={formData.tickets_left}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      tickets_left: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={addingEvent}
                className="w-full py-3 mt-4 rounded-xl font-bold text-white bg-gray-800 shadow hover:bg-gray-700 transition-all duration-200"
              >
                {addingEvent ? <Loader className="animate-spin inline mr-2" /> : <Plus className="inline mr-2" />} Create Event
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="flex-1 bg-gray-300 text-gray-700 font-bold py-3 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {tickets.map((ticket, idx) => (
          <div key={ticket.id} className={`rounded-2xl shadow p-6 border border-gray-200 bg-white hover:shadow-lg transition-shadow duration-200 animate-fade-in animate-delay-${idx*2}`}> 
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{categoryEmojis[ticket.category] || '🎪'}</span>
              <span className="font-bold text-lg text-gray-800">{ticket.about}</span>
            </div>
            <div className="mb-2 text-gray-600 font-semibold">{ticket.location}</div>
            <div className="mb-2 text-gray-500">{ticket.date} <Clock className="inline w-4 h-4" /> {ticket.time}</div>
            <div className="mb-2 text-gray-700 font-bold">Price: {ticket.is_free ? 'Free' : `$${ticket.price}`}</div>
            <div className="mb-2 text-green-600">Tickets Left: {ticket.tickets_left}</div>
            <button
              className="mt-2 px-4 py-2 rounded-lg font-bold text-white bg-gray-800 shadow hover:bg-gray-700 transition-all duration-200"
              onClick={() => addToCart(ticket)}
            >
              <LucideTicket className="inline mr-2" /> Get Ticket
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
