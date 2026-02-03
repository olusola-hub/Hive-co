import React from 'react';
import { useNavigate } from 'react-router-dom';

const studyTopics = [
  {
    title: 'Math Mastery',
    description: 'Practice algebra, calculus, geometry, and more with interactive quizzes and step-by-step solutions.',
    color: 'bg-blue-50',
    route: '/studypages/math',
  },
  {
    title: 'Science Explorer',
    description: 'Dive into biology, chemistry, and physics with visual guides and real-world examples.',
    color: 'bg-green-50',
    route: '/studypages/science',
  },
  {
    title: 'Essay Writing Lab',
    description: 'Improve your writing skills with grammar checks, structure tips, and sample essays.',
    color: 'bg-yellow-50',
    route: '/studypages/essay',
  },
  {
    title: 'Coding Playground',
    description: 'Learn programming basics, solve coding challenges, and build mini-projects.',
    color: 'bg-gray-50',
    route: '/studypages/coding',
  },
  {
    title: 'History & Humanities',
    description: 'Explore world history, philosophy, and literature with timelines and summaries.',
    color: 'bg-purple-50',
    route: '/studypages/history',
  },
];

export default function StudyPages() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 py-12 px-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Study Pages</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-5xl">
        {studyTopics.map((topic, idx) => (
          <div key={idx} className={`rounded-2xl shadow p-6 border border-gray-200 ${topic.color} hover:shadow-lg transition-shadow duration-200 animate-fade-in animate-delay-${idx*2}`}>
            <h2 className="text-xl font-bold text-gray-800 mb-2">{topic.title}</h2>
            <p className="text-gray-600 mb-4">{topic.description}</p>
            <button className="px-4 py-2 rounded-lg font-bold text-white bg-gray-800 shadow hover:bg-gray-700 transition-all duration-200" onClick={() => navigate(topic.route)}>
              Start Studying
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
