import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Question1 from "./components/Question1";
import Question2 from "./components/Question2";

function Home() {
  return (
    <div>
      <h1>React useReducer Assignment</h1>
      <ul>
        <li><Link to="/question1">Question 1 - User Form</Link></li>
        <li><Link to="/question2">Question 2 - Calculator</Link></li>
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/question1" element={<Question1 />} />
        <Route path="/question2" element={<Question2 />} />
      </Routes>
    </BrowserRouter>
  );
}
