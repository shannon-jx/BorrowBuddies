import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import LendingRequest from "./pages/LendingRequest";
import BorrowingRequest from "./pages/BorrowingRequest";
import ListingDetail from "./pages/ListingDetail";

function App() {
  return (
    <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path="/lending-request" element={<LendingRequest />} />
      <Route path="/lending-listing/:id" element={<LendingRequest />} />
      <Route path="/borrowing-request" element={<BorrowingRequest />} />
      <Route path="/borrowing-listing/:id" element={<BorrowingRequest />} />
      <Route path="/listing-detail" element={<ListingDetail />} />
      {/* <Route path="/login" element={<About />} /> */}
    </Routes>
  );
}

export default App;
