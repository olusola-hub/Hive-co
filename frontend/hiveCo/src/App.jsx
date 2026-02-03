import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState,useEffect } from 'react';
import Header from "./components/Header";
import Home from "./components/Home";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Cart from "./components/Cart";
import Profile from "./components/Profile";
import Ai from "./routes/Ai";
import Commune from "./routes/Commune";
import Ticket from "./routes/Ticket";
import StudyPages from "./routes/StudyPages";
import StudyGenius from "./routes/StudyGenius";
import FileHub from "./routes/FileHub";
import StudyGeniusDemo from "./routes/StudyGeniusDemo";
import TutoringDemo from "./routes/TutoringDemo";
import { CartProvider } from "./context/CartContext";


function App() {
  const [data, setData] = useState([])
  
  useEffect(()=>{
    async function fetchData() {
      console.log(import.meta.env.VITE_API_URL)
      try{
        const response = await fetch(`${import.meta.env.VITE_API_URL}`)
        if(!response.ok){
          throw new Error('network response not found')
        }
        const result = await response.json();
        console.log(result);
        setData(result);

      }catch (error){
        console.log(`error fetching data: ${error}`)
      }
    }
    fetchData()
  },[])
  return (
    <CartProvider>
      <Router>
        <div className="App min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow w-full max-w-full px-2 sm:px-4 md:px-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/login" element={<Login />} />
              <Route path="/ticket" element={<Ticket />} />
              <Route path="/studypages" element={<StudyPages />} />
              <Route path="/ai" element={<Ai />} />
                            <Route path="/studygenius" element={<StudyGenius />} />
              <Route path="/commune" element={<Commune />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/studypages/math" element={<Placeholder title="Math Mastery" />} />
              <Route path="/studypages/science" element={<Placeholder title="Science Explorer" />} />
              <Route path="/studypages/essay" element={<Placeholder title="Essay Writing Lab" />} />
              <Route path="/studypages/coding" element={<Placeholder title="Coding Playground" />} />
              <Route path="/studypages/history" element={<Placeholder title="History & Humanities" />} />
              <Route path="/filehub" element={<FileHub />} />
              <Route path="/studygenius-demo" element={<StudyGeniusDemo />} />
              <Route path="/tutoring-demo" element={<TutoringDemo />} />
            </Routes>
          </main>
          {/* <Footer /> */}
        </div>
      </Router>
    </CartProvider>
  );
}

function Placeholder({ title }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">{title}</h1>
      <p className="text-lg text-gray-600">This module is coming soon!</p>
    </div>
  );
}

export default App;