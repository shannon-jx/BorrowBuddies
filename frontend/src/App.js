import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ListingRequest from "./pages/ListingRequest";
import BorrowingRequest from "./pages/BorrowingRequest";

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path="/listing-request" element={<ListingRequest />} />
      <Route path="/borrowing-request" element={<BorrowingRequest />} />
      {/* <Route path="/login" element={<About />} /> */}
    </Routes>
  );
}

export default App;
