import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState,useEffect } from 'react';
import Header from "./components/Header";
import Home from "./components/Home";
import SignUp from "./components/SignUp";
import Ai from "./routes/Ai";
import Commune from "./routes/Commune";
import Ticket from "./routes/Ticket";
import Tutors from "./routes/Tutors";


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
    <Router>
      <div className="App min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/ticket" element={<Ticket />} />
            <Route path="/tutors" element={<Tutors />} />
            <Route path="/ai" element={<Ai />} />
            <Route path="/commune" element={<Commune />} />
          </Routes>
        </main>
        {/* <Footer /> */}
      </div>
    </Router>
  );
}

export default App;