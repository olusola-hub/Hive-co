import { AlarmClock, BookMarkedIcon, LucideVerified, Star, MessageCircle, Award, Users, TrendingUp, SearchIcon, Filter, Plus } from "lucide-react";
import React, { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Tutors() {
  const { user } = useContext(CartContext);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [creatingTutor, setCreatingTutor] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    expertise: "math",
    hourly_rate: "",
    availability: "",
  });

  const subjects = ["All", "Mathematics", "Science", "English", "History", "Coding", "Art", "Music"];

  // Fetch tutors from backend
  useEffect(() => {
    fetchTutors();
  }, []);

  const fetchTutors = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL}tutors/`);
      if (response.ok) {
        const data = await response.json();
        const tutorsList = data.results || data;
        setTutors(Array.isArray(tutorsList) ? tutorsList : [tutorsList]);
      } else {
        // Set default tutors if API fails
        setTutors([
          {
            id: 1,
            name: "Sarah Chen",
            expertise: "math",
            bio: "Expert in calculus and linear algebra",
            verified: true,
            rating: 4.9,
            total_students: 127,
            hourly_rate: "25.00",
            availability: "Mon-Fri 3PM-8PM",
            status: "Available now",
          },
        ]);
      }
    } catch (err) {
      console.error("Error fetching tutors:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTutor = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage(false);
    if (!user) {
      setError("Please login to become a tutor");
      navigate("/login");
      return;
    }
    setCreatingTutor(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}tutors/create_tutor/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // Use token if available
            ...(localStorage.getItem("token") ? { "Authorization": `Bearer ${localStorage.getItem("token")}` } : {})
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setSuccessMessage("Tutor profile created successfully!");
        setFormData({ name: "", bio: "", expertise: "math", hourly_rate: "", availability: "" });
        fetchTutors();
      } else {
        const errorData = await response.json();
        setError(errorData.error || "Failed to create tutor profile.");
      }
    } catch (err) {
      setError("Error creating tutor profile.");
    } finally {
      setCreatingTutor(false);
    }
  };

  const defaultTutors = [
    {
      name: "Sarah Chen",
      expertise: "math",
      bio: "Expert in calculus and linear algebra",
      verified: true,
      rating: 4.9,
      total_students: 127,
      hourly_rate: "25.00",
      availability: "Mon-Fri 3PM-8PM",
      status: "Available now",
      avatar: "SC",
      badge: "Top Rated"
    },
    {
      name: "Marcus Johnson",
      expertise: "coding",
      bio: "Full-stack developer, specializing in Python and JavaScript",
      verified: true,
      rating: 4.8,
      total_students: 98,
      hourly_rate: "30.00",
      availability: "Mon-Fri 4PM-9PM, Weekends",
      status: "Available now",
      avatar: "MJ",
      badge: "Expert"
    },
    {
      name: "Joshua Olusola",
      expertise: "coding",
      bio: "Full-stack engineer with Django and React expertise",
      verified: true,
      rating: 4.3,
      total_students: 156,
      hourly_rate: "20.00",
      availability: "Flexible schedule",
      response: "< 3 hours",
      status: "Available in 3 weeks",
      avatar: "JO",
      badge: "Popular"
    },
  ];

  // Use fetched tutors if available, otherwise use defaults
  const tutorsList = tutors.length > 0 ? tutors : defaultTutors;

  const filteredTutors = tutorsList.filter(tutor => {
    const matchesSubject = selectedSubject === "All" || 
                          (tutor.expertise && tutor.expertise.toLowerCase() === selectedSubject.toLowerCase());
    const matchesSearch = tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         (tutor.bio && tutor.bio.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesSubject && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-6 h-6 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Expert Tutors</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
            Learn from the <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">best</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Connect with verified tutors across all subjects. Learn on your schedule with personalized sessions.
          </p>
        </div>

        {/* Become a Tutor Button */}
        <div className="mb-8">
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2"
          >
            <Plus size={20} />
            Become a Tutor
          </button>

          {/* Create Tutor Form */}
          {showCreateForm && (
            <div className="mt-6 bg-white rounded-xl shadow-lg p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Your Tutor Profile</h2>
              {successMessage && (
                <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                  ✓ Tutor profile created successfully!
                </div>
              )}
              {error && (
                <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                  ✖ {error}
                </div>
              )}
              <form onSubmit={handleCreateTutor} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Expertise *
                    </label>
                    <select
                      value={formData.expertise}
                      onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="math">Mathematics</option>
                      <option value="science">Science</option>
                      <option value="english">English</option>
                      <option value="history">History</option>
                      <option value="coding">Coding</option>
                      <option value="art">Art</option>
                      <option value="music">Music</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Hourly Rate ($) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.hourly_rate}
                      onChange={(e) => setFormData({ ...formData, hourly_rate: e.target.value })}
                      placeholder="20.00"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Availability *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.availability}
                      onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                      placeholder="e.g., Mon-Fri 3PM-8PM"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-gray-700 font-semibold mb-2">
                      Bio / About You
                    </label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      placeholder="Tell students about your experience and teaching style..."
                      rows="4"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={creatingTutor}
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {creatingTutor ? "Creating..." : "Create Profile"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="flex-1 bg-gray-300 text-gray-700 font-bold py-3 rounded-lg hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Active Tutors</p>
                <p className="text-3xl font-bold text-gray-900">1,200+</p>
              </div>
              <Users className="w-10 h-10 text-blue-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Avg Rating</p>
                <div className="flex items-center gap-2">
                  <p className="text-3xl font-bold text-gray-900">4.8</p>
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </div>
              </div>
              <TrendingUp className="w-10 h-10 text-green-500 opacity-20" />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Sessions Booked</p>
                <p className="text-3xl font-bold text-gray-900">15K+</p>
              </div>
              <BookMarkedIcon className="w-10 h-10 text-purple-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-10">
          <div className="relative mb-6">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tutors or subjects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Subject Filter */}
          <div className="flex flex-wrap gap-3">
            {subjects.map((subject) => (
              <button
                key={subject}
                onClick={() => setSelectedSubject(subject)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedSubject === subject
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300"
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        {/* Tutors Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {filteredTutors.length > 0 ? (
            filteredTutors.map((tutor, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Header with gradient */}
                <div className="h-32 bg-gradient-to-br from-blue-500 to-cyan-500 relative">
                  <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full" />
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 pb-6 -mt-8 relative z-10">
                  {/* Avatar */}
                  <div className="mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xl border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {tutor.avatar}
                    </div>
                  </div>

                  {/* Name and Badge */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{tutor.name}</h3>
                      <p className="text-sm text-gray-600">{tutor.department}</p>
                    </div>
                    {tutor.verified && (
                      <LucideVerified className="w-5 h-5 text-blue-600" />
                    )}
                  </div>

                  {/* Badge */}
                  {tutor.badge && (
                    <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
                      ⭐ {tutor.badge}
                    </div>
                  )}

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(tutor.rating)
                              ? "fill-amber-400 text-amber-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-bold text-gray-900">{tutor.rating}</span>
                    <span className="text-sm text-gray-600">({tutor.reviews})</span>
                  </div>

                  {/* Rate */}
                  <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                    <p className="text-xs text-gray-600 mb-1">Hourly Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{tutor.rate}</p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Experience</p>
                      <p className="font-bold text-gray-900">{tutor.experience}</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Sessions</p>
                      <p className="font-bold text-gray-900">{tutor.sessions}</p>
                    </div>
                  </div>

                  {/* Specialties */}
                  <div className="mb-4">
                    <p className="text-xs text-gray-600 mb-2 font-semibold">Specialties</p>
                    <div className="flex flex-wrap gap-2">
                      {tutor.specialties.slice(0, 2).map((spec, i) => (
                        <span
                          key={i}
                          className="text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full font-medium"
                        >
                          {spec}
                        </span>
                      ))}
                      {tutor.specialties.length > 2 && (
                        <span className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full font-medium">
                          +{tutor.specialties.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Status */}
                  <div className="mb-6 p-3 border-l-4 border-blue-500 bg-blue-50 rounded">
                    <div className="flex items-center gap-2">
                      <AlarmClock className="w-4 h-4 text-blue-600" />
                      <div>
                        <p className="text-xs text-gray-600">Response time</p>
                        <p className="text-sm font-bold text-gray-900">{tutor.response}</p>
                      </div>
                    </div>
                    <p className="text-sm text-blue-700 font-medium mt-2">{tutor.status}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button className="flex-1 border-2 border-gray-200 text-gray-700 font-semibold py-2.5 px-4 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      <span className="hidden sm:inline">Chat</span>
                    </button>
                    <button className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold py-2.5 px-4 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 group/btn">
                      <BookMarkedIcon className="w-5 h-5" />
                      <span>Book</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-lg text-gray-600">No tutors found matching your search.</p>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 sm:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Become a Tutor</h2>
          <p className="text-lg text-blue-100 mb-6">Earn money by sharing your expertise with students</p>
          <button className="bg-white text-blue-600 font-bold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors">
            Apply as Tutor
          </button>
        </div>
      </div>
    </div>
  );
}
