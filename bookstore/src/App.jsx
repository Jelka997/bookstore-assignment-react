import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/header";
import Publishers from "./components/publishers";
import Books from "./components/books";

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/publishers" element={<Publishers />}></Route>
        <Route path="/books" element={<Books />}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;