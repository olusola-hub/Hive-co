import {
  CalendarRangeIcon,
  Clock,
  LucideTicket,
  MapPin,
  StarIcon,
} from "lucide-react";
import React from "react";

export default function Ticket() {
  const tickets = [
    {
      category: "Food",
      about: "Campus Food Truck Rally",
      rating: 4.7,
      date: "April 20, 2024",
      time: "11:00 AM",
      location: "Central Quad",
      price: "$15",
      ticketsLeft: 200,
      popular: true,
    },
    {
      category: "Art",
      about: "Student Art Exhibition",
      rating: 4.6,
      date: "April 22, 2024",
      time: "6:00 PM",
      location: "Art Gallery",
      price: "$10",
      ticketsLeft: 80,
      popular: false,
    },
    {
      category: "Education",
      about: "Tech Talk: AI in Education",
      rating: 4.9,
      date: "April 18, 2025",
      time: "2:00 PM",
      location: "Engineering Building - Hall A",
      price: "Free",
      ticketsLeft: 45,
      popular: false,
    },
    {
      category: "party",
      about: "Trance 5",
      rating: 4.9,
      date: "november 7, 2025",
      time: "11:00 PM",
      location: "wuse zone 2 event Hall",
      price: "Free",
      ticketsLeft: 12,
      popular: true,
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-6">Current Events</h2>

      {/* Responsive 3-column grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tickets.map((ticket, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md border overflow-hidden hover:shadow-lg transition-all"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-50 to-red-50 p-3 flex justify-between items-start">
              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-white border">
                {ticket.category}
              </span>
              {ticket.popular && (
                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gradient-to-r from-orange-400 to-red-400 text-white">
                  Popular
                </span>
              )}
            </div>

            {/* Body */}
            <div className="p-4">
              <h4 className="text-base font-semibold">{ticket.about}</h4>
              <div className="flex items-center text-sm text-gray-600 mt-1">
                <StarIcon className="h-4 text-amber-500" />
                <span className="ml-1">{ticket.rating}</span>
              </div>

              <div className="grid grid-cols-2 mt-3 space-y-2 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <CalendarRangeIcon className="h-4 text-cyan-600" />
                  <span>{ticket.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 text-blue-500" />
                  <span>{ticket.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 text-purple-500" />
                  <span>{ticket.location}</span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-4">
                <div>
                  <span className="text-base font-bold text-orange-600">
                    {ticket.price}
                  </span>
                  <p className="text-xs text-gray-500">
                    {ticket.ticketsLeft} tickets left
                  </p>
                </div>
                <button className="flex items-center space-x-1 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1.5 rounded-md text-xs font-medium hover:from-orange-600 hover:to-red-600 transition">
                  <LucideTicket/>
                  <span>Buy Ticket</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
