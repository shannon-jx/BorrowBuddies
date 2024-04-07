import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LendingRequest from "./pages/LendingRequest";
import BorrowingRequest from "./pages/BorrowingRequest";
import ListingDetail from "./pages/ListingDetail";
import Authentication from "./pages/Authentication";
import Home from "./pages/Homepage";

function App() {
  // const { user, login, logout, setUser } = useAuth();

  return (
    <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/lending-request" element={<LendingRequest />} />
      <Route path="/lending-listing/:id" element={<LendingRequest />} />
      <Route path="/borrowing-request" element={<BorrowingRequest />} />
      <Route path="/borrowing-listing/:id" element={<BorrowingRequest />} />
      <Route path="/listing-detail" element={<ListingDetail />} />
      {/* <Route path="/login" element={<About />} /> */}
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Authentication />} />
    </Routes>
  );
}

export default App;
