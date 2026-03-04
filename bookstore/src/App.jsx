import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/header";
import Publishers from "./components/publishers";
import Books from "./components/books";
import BookForm from "./components/bookForm";

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/publishers" element={<Publishers />}></Route>
        <Route path="/books" element={<Books />}></Route>
        <Route path="/bookForm" element={<BookForm />}></Route>
        <Route path="/edit-book/:id" element={<BookForm />}></Route>
    </Routes>
    </BrowserRouter >
  );
};

export default App;