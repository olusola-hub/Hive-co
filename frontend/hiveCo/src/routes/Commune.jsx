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
  GraduationCap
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
      hostRole: 'AI Assistant',
      hostTag: 'Scheduled Gatherings',
      category: 'Recreation',
      icon: <GamepadIcon className="w-5 h-5" />,
      color: 'bg-blue-50 border-blue-200',
      accentColor: 'text-blue-600',
      joined: false,
      specialIcon: <Pizza className="w-4 h-4" />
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
      hostRole: 'Tspinner',
      category: 'Creative',
      icon: <Camera className="w-5 h-5" />,
      color: 'bg-purple-50 border-purple-200',
      accentColor: 'text-purple-600',
      joined: false,
      specialIcon: <Sparkles className="w-4 h-4" />
    },
    {
      id: 3,
      title: 'Study Group',
      type: 'Study Session',
      description: 'Weekly study session for Calc II students. Bring your questions!',
      day: 'Today',
      time: '7:00 PM',
      location: 'Library - Room 205',
      attendance: '12/15',
      host: 'Sarah Chen',
      hostLevel: 'Intermediate',
      category: 'Study',
      icon: <BookOpen className="w-5 h-5" />,
      color: 'bg-green-50 border-green-200',
      accentColor: 'text-green-600',
      joined: false,
      specialIcon: <GraduationCap className="w-4 h-4" />
    },
    {
      id: 4,
      title: 'Yoga Session',
      type: 'Wellness',
      description: 'Relaxing yoga for all skill levels. Mats provided.',
      day: 'Tomorrow',
      time: '3:00 PM',
      location: 'Campus Café',
      attendance: '8/20',
      host: 'Alex Rivera',
      hostLevel: 'All Levels',
      category: 'Sports',
      icon: <Dumbbell className="w-5 h-5" />,
      color: 'bg-orange-50 border-orange-200',
      accentColor: 'text-orange-600',
      joined: false,
      specialIcon: <Coffee className="w-4 h-4" />
    },
    {
      id: 5,
      title: 'Tech Talk',
      type: 'AI Workshop',
      description: 'Learn about latest AI developments and applications.',
      day: 'Wednesday',
      time: '4:00 PM',
      location: 'Tech Building - Room 101',
      attendance: '5/15',
      host: 'Sam Wilson',
      hostRole: 'Tech Lead',
      category: 'Tech Talks',
      icon: <Code className="w-5 h-5" />,
      color: 'bg-red-50 border-red-200',
      accentColor: 'text-red-600',
      joined: false,
      specialIcon: <Sparkles className="w-4 h-4" />
    }
  ]);

  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { 
      name: 'All', 
      count: events.length, 
      icon: <Calendar className="w-4 h-4" />,
      color: 'bg-gray-100 text-gray-700',
      activeColor: 'bg-gray-200'
    },
    { 
      name: 'Recreation', 
      count: 15, 
      icon: <GamepadIcon className="w-4 h-4" />,
      color: 'bg-blue-100 text-blue-700',
      activeColor: 'bg-blue-200'
    },
    { 
      name: 'Creative', 
      count: 12, 
      icon: <Camera className="w-4 h-4" />,
      color: 'bg-purple-100 text-purple-700',
      activeColor: 'bg-purple-200'
    },
    { 
      name: 'Sports', 
      count: 19, 
      icon: <Dumbbell className="w-4 h-4" />,
      color: 'bg-orange-100 text-orange-700',
      activeColor: 'bg-orange-200'
    },
    { 
      name: 'Tech Talks', 
      count: 8, 
      icon: <Code className="w-4 h-4" />,
      color: 'bg-red-100 text-red-700',
      activeColor: 'bg-red-200'
    },
    { 
      name: 'Study', 
      count: 11, 
      icon: <BookOpen className="w-4 h-4" />,
      color: 'bg-green-100 text-green-700',
      activeColor: 'bg-green-200'
    }
  ];

  const toggleJoin = (eventId) => {
    setEvents(events.map(event => 
      event.id === eventId ? { ...event, joined: !event.joined } : event
    ));
  };

  const filteredEvents = activeCategory === 'All' 
    ? events 
    : events.filter(event => event.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto p-6 font-sans text-gray-800 bg-gray-50 min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Social Events</h1>
        <p className="text-gray-600 mt-2">Find and join exciting events around campus</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar - Categories */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Categories
            </h2>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-center justify-between group ${
                    activeCategory === category.name
                      ? `${category.activeColor} shadow-md transform scale-105`
                      : 'hover:bg-gray-50 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${category.color}`}>
                      {category.icon}
                    </div>
                    <span className="font-medium text-gray-700">{category.name}</span>
                  </div>
                  <span className={`text-sm px-2 py-1 rounded-full ${category.color} font-semibold`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content - Events */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEvents.map((event) => (
              <div key={event.id} className={`rounded-xl shadow-sm border overflow-hidden transition-all duration-300 hover:shadow-md ${event.color}`}>
                {/* Event Header with Icon */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${event.accentColor} bg-white shadow-sm`}>
                        {event.icon}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900">{event.title}</h2>
                        <p className={`text-sm font-medium ${event.accentColor} flex items-center gap-1`}>
                          {event.specialIcon}
                          {event.type}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleJoin(event.id)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        event.joined
                          ? 'bg-green-500 text-white hover:bg-green-600 shadow-lg transform scale-105'
                          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:shadow-md'
                      }`}
                    >
                      {event.joined ? '✓ Joined' : '+ Join'}
                    </button>
                  </div>
                  <p className="text-gray-700 text-sm pl-11">{event.description}</p>
                </div>

                {/* Event Details */}
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">When</p>
                        <p className="font-medium text-sm">
                          {event.day} • {event.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">Where</p>
                        <p className="font-medium text-sm">{event.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-xs text-gray-500">Attendance</p>
                        <p className="font-medium text-sm">{event.attendance}</p>
                      </div>
                    </div>
                    
                    {/* Host Information */}
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{event.host}</p>
                      <div className="flex items-center gap-1 justify-end">
                        {event.hostRole && (
                          <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                            {event.hostRole}
                          </span>
                        )}
                        {event.hostLevel && (
                          <span className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                            {event.hostLevel}
                          </span>
                        )}
                        {event.hostTag && (
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-medium">
                            {event.hostTag}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600">No events found</h3>
              <p className="text-gray-500">Try selecting a different category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Commune;