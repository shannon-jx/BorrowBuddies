import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Authentication";
import ListingRequest from "./pages/ListingRequest";
import BorrowingRequest from "./pages/BorrowingRequest";
import ListingDetail from "./pages/ListingDetail";
import Authentication from "./pages/Authentication";
import Home from "./pages/Homepage";
import Wishlist from "./pages/Wishlist";
import OrderDetails from "./pages/OrderDetails";
import Listings from "./pages/Listings";
import ProfilePage from "./pages/Profile"

function App() {
  // const { user, login, logout, setUser } = useAuth();

  return (
    <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/login" element={<Login />} />
      <Route path="/listing-request" element={<ListingRequest />} />
      <Route path="/borrowing-request" element={<BorrowingRequest />} />
      <Route path="/listing-detail" element={<ListingDetail />} />
      {/* <Route path="/login" element={<About />} /> */}
      <Route path="/homepage" element={<Home />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/order-details" element={<OrderDetails />} />
      <Route path="/listings" element={<Listings />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Authentication />} />
    </Routes>
  );
}

export default App;
