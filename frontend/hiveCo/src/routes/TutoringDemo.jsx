import React, { useState } from 'react';

export default function TutoringDemo() {
  const [tutors, setTutors] = useState([
    { name: 'Sarah Chen', subject: 'Math', bio: 'Expert in calculus and algebra.' },
    { name: 'David Lee', subject: 'Science', bio: 'Physics and chemistry specialist.' },
    { name: 'Maria Gomez', subject: 'English', bio: 'Essay writing and literature.' },
  ]);
  const [selected, setSelected] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTutor, setNewTutor] = useState({ name: '', subject: '', bio: '' });

  function handleAddTutor(e) {
    e.preventDefault();
    if (newTutor.name && newTutor.subject && newTutor.bio) {
      setTutors([...tutors, newTutor]);
      setNewTutor({ name: '', subject: '', bio: '' });
      setShowAddForm(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-8 px-2 sm:px-8">
      <h1 className="text-4xl font-extrabold text-blue-700 mb-6">Tutoring</h1>
      <button
        className="mb-6 px-6 py-3 rounded-xl font-bold text-white bg-blue-600 shadow hover:bg-blue-700 transition-all duration-200"
        onClick={() => setShowAddForm(!showAddForm)}
      >
        Add Tutor
      </button>
      {showAddForm && (
        <form className="w-full max-w-lg bg-white rounded-2xl shadow p-6 border border-blue-200 mb-8 animate-fade-in animate-slide-up" onSubmit={handleAddTutor}>
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Add Tutor</h2>
          <input type="text" value={newTutor.name} onChange={e => setNewTutor({ ...newTutor, name: e.target.value })} className="mb-4 w-full border border-gray-300 rounded-lg px-3 py-2" placeholder="Tutor Name" />
          <input type="text" value={newTutor.subject} onChange={e => setNewTutor({ ...newTutor, subject: e.target.value })} className="mb-4 w-full border border-gray-300 rounded-lg px-3 py-2" placeholder="Subject" />
          <input type="text" value={newTutor.bio} onChange={e => setNewTutor({ ...newTutor, bio: e.target.value })} className="mb-4 w-full border border-gray-300 rounded-lg px-3 py-2" placeholder="Bio" />
          <button type="submit" className="w-full py-3 mt-2 rounded-xl font-bold text-white bg-blue-600 shadow hover:bg-blue-700 transition-all duration-200">Add</button>
        </form>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {tutors.map((tutor, idx) => (
          <div key={idx} className={`rounded-2xl shadow p-6 border border-blue-200 bg-white hover:shadow-lg transition-shadow duration-200 animate-fade-in animate-delay-${idx*2} ${selected === idx ? 'ring-2 ring-blue-400' : ''}`}>
            <h2 className="text-xl font-bold text-blue-700 mb-2">{tutor.name}</h2>
            <p className="text-blue-600 font-semibold mb-1">{tutor.subject}</p>
            <p className="text-gray-600 mb-4">{tutor.bio}</p>
            <button className="px-4 py-2 rounded-lg font-bold text-white bg-blue-600 shadow hover:bg-blue-700 transition-all duration-200" onClick={() => setSelected(idx)}>
              {selected === idx ? 'Selected' : 'Connect'}
            </button>
          </div>
        ))}
      </div>
      {selected !== null && (
        <div className="bg-white rounded-lg shadow p-4 text-gray-800 w-full max-w-md text-center mt-4">
          You are now connected with <span className="font-bold text-blue-700">{tutors[selected].name}</span>!
        </div>
      )}
    </div>
  );
}
