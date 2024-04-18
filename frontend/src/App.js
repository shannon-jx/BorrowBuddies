import "./App.css";

import { Route, Routes } from "react-router-dom";

import { default as Authentication } from "./pages/Authentication";
import BorrowerRequest from "./pages/BorrowerRequest";
import Home from "./pages/Homepage";
import LenderRequest from "./pages/LenderRequest";
import ListingDetail from "./pages/ListingDetail";
import Listings from "./pages/Listings";
import OrderDetails from "./pages/OrderDetails";
import Orders from "./pages/Orders";
import ProfilePage from "./pages/Profile";
import Wishlist from "./pages/Wishlist";
import Chat from "./pages/Chat/Chat";

function App() {

    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Authentication />} />
            <Route path="/lender-request" element={<LenderRequest />} />
            <Route path="/lender-listing/:id" element={<LenderRequest />} />
            <Route path="/borrower-request" element={<BorrowerRequest />} />
            <Route path="/borrower-listing/:id" element={<BorrowerRequest />} />
            <Route path="/listing-detail/:id" element={<ListingDetail />} />
            <Route path="/categories/:category" element={<Home />} />
            <Route path="/my-wishlist" element={<Wishlist />} />
            <Route path="/order-details/:id" element={<OrderDetails />} />
            <Route path="/user/:id" element={<Listings />} />
            <Route path="/my-profile" element={<ProfilePage />} />
            <Route path="/my-orders" element={<Orders />} />
            <Route path="/chat/:id/:orderId" element={<Chat />} />
        </Routes>
    );
}

export default App;
