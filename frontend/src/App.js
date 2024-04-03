import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Homepage";
import Listings from "./pages/Listings";
import ProfilePage from "./pages/Profile"

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/login" element={<Login />} />
      {/* <Route path="/login" element={<About />} /> */}
      <Route path="/homepage" element={<Home />} />
      <Route path="/listings" element={<Listings />} />
      <Route path="/profile" element={<ProfilePage />} />
    </Routes>
  );
}

export default App;
