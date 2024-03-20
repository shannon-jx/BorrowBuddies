import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Authentication from "./pages/Authentication";
import Home from "./pages/Home";

function App() {
  // const { user, login, logout, setUser } = useAuth();

  return (
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Authentication />} />
      </Routes>
  );
}

export default App;
