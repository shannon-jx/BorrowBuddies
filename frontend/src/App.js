import { Route, Routes } from "react-router-dom";
import "./App.css";
import { default as Authentication, default as Login } from "./pages/Authentication";
import BorrowingRequest from "./pages/BorrowingRequest";
import Home from "./pages/Homepage";
import ListingDetail from "./pages/ListingDetail";
import ListingRequest from "./pages/ListingRequest";
import Listings from "./pages/Listings";
import OrderDetails from "./pages/OrderDetails";
import ProfilePage from "./pages/Profile";
import Wishlist from "./pages/Wishlist";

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
