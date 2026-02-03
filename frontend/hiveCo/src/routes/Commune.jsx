import React, { useState } from 'react';
import { 
  Calendar, 
  Users, 
  MapPin, 
  GamepadIcon, 
  Camera, 
  BookOpen, 
  Dumbbell, 
  Code,
  Sparkles,
  Pizza,
  Coffee,
  GraduationCap,
  ChevronRight,
  Clock,
  Share2,
  Heart,
  MessageCircle
} from 'lucide-react';

const Commune = () => {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Board Game Night',
      type: 'Recurring Recreation',
      description: 'Unwind with classic and modern board games. Pizza provided!',
      day: 'Friday',
      time: '6:30 PM',
      location: 'Student Center Lounge',
      attendance: '18/25',
      host: 'Jamie Park',
      hostRole: 'Event Organizer',
      category: 'Recreation',
      icon: <GamepadIcon className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      joined: false,
      liked: false
    },
    {
      id: 2,
      title: 'Photography Walk',
      type: 'Creative',
      description: 'Explore campus and practice photography techniques together.',
      day: 'Saturday',
      time: '10:00 AM',
      location: 'Meet at Main Gate',
      attendance: '6/12',
      host: 'Taylor Swift',
      hostRole: 'Creative Lead',
      category: 'Creative',
      icon: <Camera className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-600',
      bgColor: 'bg-purple-50',
      joined: false,
      liked: false
    },
    {
      id: 3,
      title: 'Study Group - Calc II',
      type: 'Study Session',
      description: 'Weekly study session for Calc II students. Bring your questions!',
      day: 'Today',
      time: '7:00 PM',
      location: 'Library - Room 205',
      attendance: '12/15',
      host: 'Sarah Chen',
      hostRole: 'Study Buddy',
      category: 'Study',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-50',
      joined: false,
      liked: false
    },
    {
      id: 4,
      title: 'Yoga & Wellness',
      type: 'Wellness',
      description: 'Relaxing yoga for all skill levels. Mats provided.',
      day: 'Tomorrow',
      time: '3:00 PM',
      location: 'Campus Recreation Center',
      attendance: '8/20',
      host: 'Alex Rivera',
      hostRole: 'Wellness Coach',
      category: 'Sports',
      icon: <Dumbbell className="w-6 h-6" />,
      color: 'from-orange-500 to-rose-600',
      bgColor: 'bg-orange-50',
      joined: false,
      liked: false
    },
    {
      id: 5,
      title: 'AI & Machine Learning Workshop',
      type: 'Tech Workshop',
      description: 'Learn about latest AI developments and real-world applications.',
      day: 'Wednesday',
      time: '4:00 PM',
      location: 'Tech Building - Room 101',
      attendance: '5/15',
      host: 'Sam Wilson',
      hostRole: 'Tech Lead',
      category: 'Tech Talks',
      icon: <Code className="w-6 h-6" />,
      color: 'from-red-500 to-orange-600',
      bgColor: 'bg-red-50',
      joined: false,
      liked: false
    },
    {
      id: 6,
      title: 'Networking Coffee',
      type: 'Social',
      description: 'Meet and mingle with students from different departments.',
      day: 'Thursday',
      time: '2:00 PM',
      location: 'Campus Café',
      attendance: '20/30',
      host: 'Chris Lee',
      hostRole: 'Community Manager',
      category: 'Recreation',
      icon: <Coffee className="w-6 h-6" />,
      color: 'from-yellow-500 to-amber-600',
      bgColor: 'bg-yellow-50',
      joined: false,
      liked: false
    }
  ]);

  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { name: 'All', count: events.length, icon: '📋' },
    { name: 'Recreation', count: 2, icon: '🎮' },
    { name: 'Creative', count: 1, icon: '🎨' },
    { name: 'Sports', count: 1, icon: '⚽' },
    { name: 'Tech Talks', count: 1, icon: '💻' },
    { name: 'Study', count: 1, icon: '📚' }
  ];

  const toggleJoin = (eventId) => {
    setEvents(events.map(event => 
      event.id === eventId ? { ...event, joined: !event.joined } : event
    ));
  };

  const toggleLike = (eventId) => {
    setEvents(events.map(event => 
      event.id === eventId ? { ...event, liked: !event.liked } : event
    ));
  };

  const filteredEvents = activeCategory === 'All' 
    ? events 
    : events.filter(event => event.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-600 uppercase tracking-widest">Community</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
            Study <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Hangouts</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Join study groups, attend workshops, and connect with peers. Find your community.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="mb-12 overflow-x-auto pb-2">
          <div className="flex gap-3 min-w-max">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  activeCategory === category.name
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:shadow-md"
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
                <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
                  activeCategory === category.name
                    ? "bg-white/20"
                    : "bg-gray-100"
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <div
                key={event.id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col"
              >
                {/* Event Header with Icon Background */}
                <div className={`h-32 bg-gradient-to-br ${event.color} relative overflow-hidden flex items-center justify-center`}>
                  <div className="absolute inset-0 opacity-20">
                    <Sparkles className="w-full h-full" />
                  </div>
                  <div className="text-white relative z-10">
                    {event.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  {/* Title and Type */}
                  <div className="mb-4">
                    <div className="inline-block bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                      {event.type}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {event.description}
                    </p>
                  </div>

                  {/* Event Details */}
                  <div className="space-y-3 mb-6 py-4 border-y border-gray-200">
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                      <div>
                        <p className="text-gray-600">{event.day} at {event.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                      <p className="text-gray-600">{event.location}</p>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Users className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                      <p className="text-gray-600"><span className="font-bold">{event.attendance}</span> attending</p>
                    </div>
                  </div>

                  {/* Host Information */}
                  <div className="mb-6 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Hosted by</p>
                    <p className="font-bold text-gray-900">{event.host}</p>
                    <p className="text-xs text-indigo-600 font-medium">{event.hostRole}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-auto">
                    <button
                      onClick={() => toggleLike(event.id)}
                      className={`flex-1 p-2.5 rounded-lg border transition-all flex items-center justify-center gap-2 ${
                        event.liked
                          ? "bg-red-50 border-red-300 text-red-600"
                          : "border-gray-200 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${event.liked ? "fill-current" : ""}`} />
                    </button>
                    <button className="flex-1 p-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => toggleJoin(event.id)}
                      className={`flex-1 p-2.5 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                        event.joined
                          ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                          : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                      }`}
                    >
                      {event.joined ? "✓ Joined" : "Join Now"}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900">No events found</h3>
              <p className="text-gray-600">Try selecting a different category.</p>
            </div>
          )}
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 sm:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Want to create an event?</h2>
          <p className="text-lg text-indigo-100 mb-6">Organize study groups, workshops, or gatherings for your community</p>
          <button className="bg-white text-indigo-600 font-bold px-8 py-3 rounded-xl hover:bg-indigo-50 transition-colors">
            Host an Event
          </button>
        </div>
      </div>
    </div>
  );
};

export default Commune;