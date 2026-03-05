import React, { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/header";
import Publishers from "./components/publishers";
import Books from "./components/books";
import BookForm from "./components/bookForm";
import Login from "./components/login";
import UserContext from "./components/userContext";
import Profile from "./components/profile";
import GoogleCallback from "./components/googleCallback";

const App = () => {
  const [user, setUser] = useState(null);
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/publishers" element={<Publishers />}></Route>
          <Route path="/books" element={<Books />}></Route>
          <Route path="/bookForm" element={<BookForm />}></Route>
          <Route path="/edit-book/:id" element={<BookForm />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/profile" element={<Profile />}></Route>
          <Route path="/google-callback/*" element={<GoogleCallback />} />
        </Routes>
      </BrowserRouter >
    </UserContext.Provider>
  );
};

export default App;