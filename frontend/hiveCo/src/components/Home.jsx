import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Ticket, 
  BookOpen, 
  Upload, 
  Bot, 
  Calendar,
  User,
  Book,
  FileUp,
  Brain,
  TimerResetIcon
} from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  const services = [
    {
      title: "Ticket Sales",
      description: "Buy and sell tickets for campus events.",
      icon: <Ticket className="w-7 h-7" />,
      secondIcon: <Ticket className="animate-pulse w-15 h-15 text-white/25" />,
      bgColor: "bg-gradient-to-br from-orange-600 to-orange-400",
      animation: "animate-bounce",
      path: "/ticket" // Added path for navigation
    },
    {
      title: "Meet a Tutor",
      description: "Book one-on-one or group tutoring sessions.",
      icon: <BookOpen className="w-6 h-6" />,
      secondIcon: <User className="w-15 h-15 text-white/25" />,
      bgColor: "bg-gradient-to-br from-blue-600 to-blue-400",
      animation: "animate-bounce",
      path: "/tutors"
    },
    {
      title: "Upload Document",
      description: "Submit or share important documents securely.",
      icon: <Upload className="w-6 h-6" />,
      secondIcon: <FileUp className="w-15 h-15 text-white/25" />,
      bgColor: "bg-gradient-to-br from-green-600 to-green-400",
      animation: "animate-bounce",
      path: "/upload" // You might want to create this page
    },
    {
      title: "AI Assistant",
      description: "Get help with assignments and research.",
      icon: <Bot className="w-6 h-6" />,
      secondIcon: <Brain className="w-15 h-15 text-white/25" />,
      bgColor: "bg-gradient-to-br from-purple-600 to-purple-400",
      animation: "animate-spin",
      path: "/ai"
    },
    {
      title: "Scheduled Gatherings",
      description: "Join study groups and campus events.",
      icon: <Calendar className="w-6 h-6" />,
      secondIcon: <TimerResetIcon className="w-15 h-15 text-white/25" />,
      bgColor: "bg-gradient-to-br from-red-600 to-red-400",
      animation: "animate-ping",
      path: "/commune"
    },
    {
      title: "Study Groups",
      description: "Connect with peers for collaborative learning.",
      icon: <Book className="w-6 h-6" />,
      secondIcon: <Book className="w-15 h-15 text-white/25" />,
      bgColor: "bg-gradient-to-br from-indigo-600 to-indigo-400",
      animation: "animate-spin",
      path: "/study-groups" // You might want to create this page
    }
  ];

  const handleServiceClick = (path) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome back, --</h1>
          <p className="text-gray-600 text-lg">Ready to explore your campus services?</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((service, index) => (
            <div 
              key={index}
              onClick={() => handleServiceClick(service.path)}
              className={`cursor-pointer p-6 px-3 flex items-center ${service.bgColor} rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 transform`}
            >
              <div className="flex-shrink-0 p-3 bg-white/20 backdrop-blur-sm rounded-xl border border-white/40 mr-4 text-white">
                {service.icon}
              </div>
              
              <div className="text-white flex-1">
                <p className="font-semibold text-lg mb-1">{service.title}</p>
                <p className="text-sm opacity-90">{service.description}</p>
              </div>
              
              <div className={`text-white ${service.animation}`}>
                {service.secondIcon}
              </div>
            </div>
          ))}
        </div>        

        <div className="mt-16 bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-center text-gray-800 mb-6">Campus Activity</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { number: "142", label: "Events This Month" },
              { number: "67", label: "Active Tutors" },
              { number: "892", label: "Documents Shared" },
              { number: "1.2K", label: "AI Queries Today" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-800">{stat.number}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}