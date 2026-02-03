import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Ticket, 
  BookOpen, 
  Upload, 
  Bot, 
  Calendar,
  Users,
  Book,
  ArrowRight,
  Sparkles,
  Zap
} from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  const services = [
    {
      title: "Event Tickets",
      description: "Score tickets to campus events, concerts, and shows",
      icon: <Ticket className="w-8 h-8" />,
      bgColor: "from-rose-500 to-pink-500",
      textColor: "text-rose-600",
      path: "/ticket",
      badge: "Trending",
      badgeBg: "bg-rose-100"
    },
    {
      title: "Tutoring",
      description: "Connect with expert tutors for your toughest subjects",
      icon: <BookOpen className="w-8 h-8" />,
      bgColor: "from-blue-500 to-cyan-500",
      textColor: "text-blue-600",
      path: "/tutors",
      badge: "Popular",
      badgeBg: "bg-blue-100"
    },
    {
      title: "File Hub",
      description: "Upload, share, and collaborate on class materials",
      icon: <Upload className="w-8 h-8" />,
      bgColor: "from-emerald-500 to-teal-500",
      textColor: "text-emerald-600",
      path: "/upload",
      badge: "New",
      badgeBg: "bg-emerald-100"
    },
    {
      title: "Study Genius",
      description: "AI-powered homework help, essay writing, and more",
      icon: <Bot className="w-8 h-8" />,
      bgColor: "from-violet-500 to-purple-500",
      textColor: "text-violet-600",
      path: "/ai",
      badge: "AI",
      badgeBg: "bg-violet-100"
    },
    {
      title: "Study Hangouts",
      description: "Find study groups and attend campus meetups",
      icon: <Calendar className="w-8 h-8" />,
      bgColor: "from-amber-500 to-orange-500",
      textColor: "text-amber-600",
      path: "/commune",
      badge: "Social",
      badgeBg: "bg-amber-100"
    },
    {
      title: "Study Squad",
      description: "Build your study network and collaborate with peers",
      icon: <Users className="w-8 h-8" />,
      bgColor: "from-indigo-500 to-blue-500",
      textColor: "text-indigo-600",
      path: "/study-groups",
      badge: "Community",
      badgeBg: "bg-indigo-100"
    }
  ];

  const handleServiceClick = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Welcome to HiveHub</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Your campus, <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">powered up</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mb-8">
            Everything you need for student life—from finding tutors to crushing assignments with AI. Let's make campus easier.
          </p>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-1 h-1 rounded-full bg-blue-600"></div>
            <p className="text-sm text-gray-500">Quick access • Smart tools • Student-built</p>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Get Started Now
            <ArrowRight size={20} />
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <div 
              key={index}
              onClick={() => handleServiceClick(service.path)}
              className="group cursor-pointer"
            >
              <div className="relative h-full bg-white rounded-2xl border border-gray-200 p-8 hover:border-gray-300 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 overflow-hidden">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.bgColor} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Badge */}
                  <div className={`inline-block ${service.badgeBg} px-3 py-1 rounded-full mb-4 text-xs font-semibold ${service.textColor}`}>
                    {service.badge}
                  </div>

                  {/* Icon with gradient background */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.bgColor} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {service.icon}
                  </div>

                  {/* Title and description */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-800">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all duration-300">
                    Explore
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>

                {/* Hover indicator line */}
                <div className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${service.bgColor} group-hover:w-full transition-all duration-300`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Campus Activity</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: "142", label: "Events This Month", icon: "📅" },
              { number: "67", label: "Active Tutors", icon: "🎓" },
              { number: "892", label: "Documents Shared", icon: "📄" },
              { number: "1.2K", label: "AI Queries Today", icon: "🤖" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl hover:from-blue-50 hover:to-blue-100 transition-all duration-300">
                <p className="text-4xl mb-3">{stat.icon}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.number}</p>
                <p className="text-sm text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 text-sm">💡 Pro tip: Start with Study Genius to crush your assignments faster</p>
        </div>
      </div>
    </div>
  );
}