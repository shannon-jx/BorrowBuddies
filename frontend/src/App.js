import { Route, Routes } from "react-router-dom";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LendingRequest from "./pages/LendingRequest";
import { default as Authentication, default as Login } from "./pages/Authentication";
import BorrowingRequest from "./pages/BorrowingRequest";
import Home from "./pages/Homepage";
import Map from "./components/Map/Map.js";
import ListingDetail from "./pages/ListingDetail";
import ListingRequest from "./pages/ListingRequest";
import Listings from "./pages/Listings";
import OrderDetails from "./pages/OrderDetails";
import ProfilePage from "./pages/Profile";
import Wishlist from "./pages/Wishlist";
import Orders from "./pages/Orders";

function App() {
  // const { user, login, logout, setUser } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Authentication />} />
      <Route path="/home" element={<Home />} />
      <Route path="/lending-request" element={<LendingRequest />} />
      <Route path="/lending-listing/:id" element={<LendingRequest />} />
      <Route path="/borrowing-request" element={<BorrowingRequest />} />
      <Route path="/borrowing-listing/:id" element={<BorrowingRequest />} />
      <Route path="/listing-detail/:id" element={<ListingDetail />} />
      <Route path="/categories/:category" element={<Home />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/order-details" element={<OrderDetails />} />
      <Route path="/listings" element={<Listings />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/orders" element={<Orders />} />
    </Routes>
  );
}

export default App;
