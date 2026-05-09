import { BrowserRouter, Routes, Route } from "react-router-dom"
import Card from './components/Card';
import Header from './components/Header';
import Todo from "./components/TodoContainer";
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing';
import { useState } from 'react';

function App() {
  const [users, setusers] = useState(
    [
      {
        username: "john",
        password: "123"
      },
      {
        username: "abc",
        password: "123"
      }
    ]
  );

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login users={users} setusers={setusers} />} />
          <Route path="/Signup" element={<Signup users={users} setusers={setusers} />} />
          <Route path="/landing" element={<Landing />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
