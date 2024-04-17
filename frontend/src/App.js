import "./App.css";

import { Route, Routes } from "react-router-dom";

import { default as Authentication } from "./pages/Authentication";
import BorrowerRequest from "./pages/BorrowerRequest.js";
import Home from "./pages/Homepage";
import LenderRequest from "./pages/LenderRequest.js";
import ListingDetail from "./pages/ListingDetail";
import Listings from "./pages/Listings";
import OrderDetails from "./pages/OrderDetails";
import ProfilePage from "./pages/Profile";
import Wishlist from "./pages/Wishlist";

function App() {

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories/:category" element={<Home />} />
            <Route path="/login" element={<Authentication />} />
            <Route path="/lender-request" element={<LenderRequest />} />
            <Route path="/borrower-request" element={<BorrowerRequest />} />
            <Route path="/listing-detail/:id" element={<ListingDetail />} />
            <Route path="/order-details/:id" element={<OrderDetails />} />
            <Route path="/my-wishlist" element={<Wishlist />} />
            <Route path="/my-listings" element={<Listings />} />
            <Route path="/my-profile" element={<ProfilePage />} />
        </Routes>
    );
}

export default App;
