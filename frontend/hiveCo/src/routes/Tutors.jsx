import { AlarmClock, BookMarkedIcon, LucideVerified, Star } from "lucide-react";
import React from "react";

export default function Tutors() {
  const tutors = [
    {
      name: "Sarah Chen",
      department: "Mathematics",
      verified: true,
      rating: "4.9 (127)",
      rate: "$25/hr",
      experience: "3 years",
      sessions: 245,
      specialties: ["Calculus", "Linear Algebra", "Statistics"],
      response: "< 2 hours",
      status: "Available now",
    },
    {
      name: "Marcus Johnson",
      department: "Computer Science",
      verified: true,
      rating: "4.8 (98)",
      rate: "$30/hr",
      experience: "2 years",
      sessions: 156,
      specialties: ["Python", "Data Structures", "Algorithms"],
      response: "< 1 hour",
      status: "Next available: Tomorrow",
    },
    {
      name: "Joshua Olusola",
      department: "Computer Science",
      verified: true,
      rating: "4.3 (98)",
      rate: "$20/hr",
      experience: "3 years",
      sessions: 156,
      specialties: ["Python", "Django", "React"],
      response: "< 3 hour",
      status: "Next available: 3weeks",
    },
    {
      name: "Michael Stewie",
      department: "Political science",
      verified: false,
      rating: "3.7 (98)",
      rate: "$10/hr",
      experience: "1 years",
      sessions: 156,
      specialties: ["Python", "Django", "React"],
      response: "< 6 hour",
      status: "Next available: today",
    },
  ];

  return (
    <div className="bg-[#f4f4f4] min-h-screen p-6">
      <div className="flex justify-between items-center mb-4">
        <p className="text-2xl font-bold">Top Rated Tutors</p>
        <button className="text-sm text-cyan-600 font-medium hover:underline">
          View All
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {tutors.map((tutor, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md border p-5 hover:shadow-lg transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cyan-400 flex items-center justify-center font-semibold text-cyan-900">
                  {tutor.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h3 className="font-semibold">{tutor.name}</h3>
                  <p className="text-cyan-600 text-sm">{tutor.department}</p>
                </div>
              </div>
              {tutor.verified && (
                <div className="flex items-center gap-1 text-sm bg-gray-100 px-2 py-0.5 rounded-md">
                  <LucideVerified className="h-4 text-cyan-600" />
                  <span className="text-gray-600">Verified</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 mt-2 text-sm">
              <Star className="h-4 text-amber-400" />
              <span>{tutor.rating}</span>
              <span className="ml-2 text-gray-500">{tutor.rate}</span>
            </div>

            <div className="flex gap-16 mt-4">
              <div>
                <p className="text-sm text-gray-500">Experience</p>
                <p className="font-semibold">{tutor.experience}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Sessions</p>
                <p className="font-semibold">{tutor.sessions}</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-500">Specialties</p>
              <div className="flex flex-wrap gap-2 mt-1">
                {tutor.specialties.map((spec, i) => (
                  <span
                    key={i}
                    className="border border-gray-200 rounded-lg px-2 py-0.5 text-xs font-medium"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600">
              <p className="flex flex-row items-center">
                <AlarmClock className="h-4 text-cyan-600"/>
                Response:{" "}
                <span className="font-semibold">{tutor.response}</span>
              </p>
              <p className="text-cyan-600">{tutor.status}</p>
            </div>

            <div className="flex gap-3 mt-4">
              <button className="border rounded-md px-4 py-1 text-sm hover:bg-gray-50">
                Chat
              </button>
              <div className="flex items-center bg-gradient-to-r from-cyan-600 to-cyan-500 text-white rounded-md  px-4 py-1 text-sm hover:bg-cyan-600">
                <BookMarkedIcon className="h-4"/>
                 <button>
                    Book
                </button>
              </div>
             
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
