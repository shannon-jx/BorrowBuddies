import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LendingRequest from "./pages/LendingRequest";
import BorrowingRequest from "./pages/BorrowingRequest";
import Home from "./pages/Homepage";

function App() {
  return (
    <Routes>
      <Route path="/lending-request" element={<LendingRequest />} />
      <Route path="/lending-listing/:id" element={<LendingRequest />} />
      <Route path="/borrowing-request" element={<BorrowingRequest />} />
      <Route path="/borrowing-listing/:id" element={<BorrowingRequest />} />
      <Route path="/homepage" element={<Home />} />
    </Routes>
  );
}

export default App;
