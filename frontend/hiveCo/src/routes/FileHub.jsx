import React, { useRef, useState } from 'react';

export default function FileHub() {
  const fileInput = useRef();
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [message, setMessage] = useState('');
  const [showUploadForm, setShowUploadForm] = useState(false);

  function handleUpload(e) {
    const files = Array.from(e.target.files);
    setUploadedFiles((prev) => [...prev, ...files]);
    setMessage(files.length ? `${files.length} file(s) uploaded!` : '');
    setShowUploadForm(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 py-8 px-2 sm:px-8 flex flex-col items-center">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-6">File Hub</h1>
      <button
        className="mb-6 px-6 py-3 rounded-xl font-bold text-white bg-gray-800 shadow hover:bg-gray-700 transition-all duration-200"
        onClick={() => setShowUploadForm(!showUploadForm)}
      >
        Upload Files
      </button>
      {showUploadForm && (
        <form className="w-full max-w-lg bg-white rounded-2xl shadow p-6 border border-gray-200 mb-8 animate-fade-in animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Upload Files</h2>
          <input type="file" multiple ref={fileInput} onChange={handleUpload} className="mb-4" />
        </form>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {uploadedFiles.map((file, idx) => (
          <div key={idx} className="rounded-2xl shadow p-6 border border-gray-200 bg-white hover:shadow-lg transition-shadow duration-200 animate-fade-in animate-delay-${idx*2}">
            <div className="font-bold text-lg text-gray-800 mb-2">{file.name}</div>
            <div className="text-gray-600 mb-2">Size: {file.size} bytes</div>
            <button className="mt-2 px-4 py-2 rounded-lg font-bold text-white bg-gray-800 shadow hover:bg-gray-700 transition-all duration-200" onClick={() => setUploadedFiles(uploadedFiles.filter((_, i) => i !== idx))}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}
