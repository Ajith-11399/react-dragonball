import React, { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import OneDragonBall from "./pages/OneDragonBall";
import Header from "./components/Header";
import Preloader from "./components/Preloader";

const App = () => {
  
  const [loading, setLoading] = useState(true);

  useEffect(()=> {
    setTimeout(() => { 
      setLoading(false);
     }, 1000);
  }, []);

  return (
    <>
      {loading ? (
        <Preloader />
      ) : (
        <>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dragon-ball/:id" element={<OneDragonBall />} />
          </Routes>
        </>
      )}
    </>
  );
};

export default App;
