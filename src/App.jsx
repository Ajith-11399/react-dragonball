import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import SearchResult from "./pages/SearchResult";
import OneDragonBall from "./pages/OneDragonBall";
import Header from "./components/Header";


const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/search-results' element={<SearchResult />} />
        <Route path='/dragon-ball/:id' element={<OneDragonBall />} />
      </Routes>
    </>
  );
};

export default App;
