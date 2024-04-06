import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import ListingRequest from "./pages/ListingRequest";
import BorrowingRequest from "./pages/BorrowingRequest";
import ListingDetail from "./pages/ListingDetail";
import Home from "./pages/Homepage";

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path="/listing-request" element={<ListingRequest />} />
      <Route path="/borrowing-request" element={<BorrowingRequest />} />
      <Route path="/listing-detail" element={<ListingDetail />} />
      {/* <Route path="/login" element={<About />} /> */}
      <Route path="/homepage" element={<Home />} />
    </Routes>
  );
}

export default App;
