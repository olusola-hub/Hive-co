import React, { useEffect, useState } from 'react';

export default function StudyGenius() {
  const [tips, setTips] = useState([
    'Break study sessions into short, focused intervals.',
    'Teach someone else to reinforce your learning.',
    'Practice active recall and spaced repetition.',
    'Set clear goals for each session.',
    'Take regular breaks to boost retention.'
  ]);
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [sessionStatus, setSessionStatus] = useState('');

  useEffect(() => {
    async function fetchTutors() {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}tutors/`);
        if (response.ok) {
          const data = await response.json();
          setTutors(data);
        } else {
          setError('Failed to load tutors.');
        }
      } catch (err) {
        setError('Error fetching tutors.');
      } finally {
        setLoading(false);
      }
    }
    fetchTutors();
  }, []);

  async function handleStartSession() {
    setSessionStatus("");
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}study_sessions/start/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      if (response.ok) {
        const data = await response.json();
        setSessionStatus(`New study session started!\nSession ID: ${data.id || 'N/A'}${data.topic ? `\nTopic: ${data.topic}` : ''}`);
      } else {
        const errorData = await response.json();
        setSessionStatus(errorData.error || 'Failed to start new session.');
      }
    } catch (err) {
      setSessionStatus('Error starting session.');
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-4 sm:p-8 mb-8">
        <h1 className="text-3xl font-bold text-purple-700 mb-4">Study Genius</h1>
        <p className="mb-6 text-gray-600 text-base sm:text-lg">AI-powered tools to help you ace your classes. Get homework help, improve your writing, solve problems, and debug code.</p>
        <div className="flex justify-start mb-6">
          <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold rounded-xl shadow hover:scale-105 transition-all duration-200 text-sm sm:text-base" onClick={handleStartSession}>Start New Session</button>
        </div>
        <h2 className="text-xl font-semibold mb-2">Top Study Tips</h2>
        <ul className="list-disc pl-6 mb-6">
          {tips.map((tip, idx) => (
            <li key={idx} className="mb-2 text-gray-700">{tip}</li>
          ))}
        </ul>
      </div>
          {sessionStatus && (
            <div className="w-full max-w-2xl mb-4 text-center text-sm text-blue-700 bg-blue-50 border border-blue-200 rounded-lg py-2">{sessionStatus}</div>
          )}
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-4 sm:p-8">
            <h2 className="text-xl font-semibold mb-4 text-blue-700">Available Tutors</h2>
            {loading ? (
              <p>Loading tutors...</p>
            ) : error ? (
              <p className="text-red-500">{error}</p>
            ) : tutors.length === 0 ? (
              <p>No tutors available at the moment.</p>
            ) : (
              <ul className="divide-y divide-gray-200">
                {tutors.map(tutor => (
                  <li key={tutor.id} className="py-4 flex flex-col">
                    <span className="font-bold text-lg text-purple-600">{tutor.name}</span>
                    <span className="text-gray-600">Expertise: {tutor.expertise}</span>
                    <span className="text-gray-500">Rate: ${tutor.hourly_rate}/hr</span>
                    <span className="text-gray-700">{tutor.bio}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      );
    }
