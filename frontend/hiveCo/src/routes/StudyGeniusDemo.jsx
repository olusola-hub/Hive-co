import React, { useState } from 'react';

export default function StudyGeniusDemo() {
  const [questions, setQuestions] = useState([
    'Explain photosynthesis in simple terms.',
    'Solve x^2 - 4x + 4 = 0.',
    'How do I write a thesis statement?',
  ]);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');

  function handleAsk(question) {
    setLoading(true);
    setAnswer('');
    setTimeout(() => {
      setAnswer(`AI Answer: "${question}" (demo response)`);
      setLoading(false);
    }, 1200);
  }

  function handleAddQuestion(e) {
    e.preventDefault();
    if (newQuestion.trim()) {
      setQuestions([...questions, newQuestion.trim()]);
      setNewQuestion('');
      setShowAddForm(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8 px-2 sm:px-8 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold text-purple-700 mb-6">Study Genius (AI Demo)</h1>
      <button
        className="mb-6 px-6 py-3 rounded-xl font-bold text-white bg-purple-600 shadow hover:bg-purple-700 transition-all duration-200"
        onClick={() => setShowAddForm(!showAddForm)}
      >
        Add Question
      </button>
      {showAddForm && (
        <form className="w-full max-w-lg bg-white rounded-2xl shadow p-6 border border-purple-200 mb-8 animate-fade-in animate-slide-up" onSubmit={handleAddQuestion}>
          <h2 className="text-2xl font-bold text-purple-700 mb-4">Add Study Question</h2>
          <input type="text" value={newQuestion} onChange={e => setNewQuestion(e.target.value)} className="mb-4 w-full border border-gray-300 rounded-lg px-3 py-2" placeholder="Type your question..." />
          <button type="submit" className="w-full py-3 mt-2 rounded-xl font-bold text-white bg-purple-600 shadow hover:bg-purple-700 transition-all duration-200">Add</button>
        </form>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {questions.map((q, idx) => (
          <div key={idx} className="rounded-2xl shadow p-6 border border-purple-200 bg-white hover:shadow-lg transition-shadow duration-200 animate-fade-in animate-delay-${idx*2}">
            <div className="font-bold text-lg text-purple-700 mb-2">{q}</div>
            <button className="mt-2 px-4 py-2 rounded-lg font-bold text-white bg-purple-600 shadow hover:bg-purple-700 transition-all duration-200" onClick={() => handleAsk(q)}>
              Ask AI
            </button>
          </div>
        ))}
      </div>
      {loading && <div className="text-blue-600 font-semibold mt-8">Thinking...</div>}
      {answer && <div className="bg-white rounded-lg shadow p-4 text-gray-800 w-full max-w-md text-center mt-4">{answer}</div>}
    </div>
  );
}
