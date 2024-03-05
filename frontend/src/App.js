import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import CRUD from './pages/CRUD';
import Login from './pages/Login';
import ViewUsers from './components/ViewUsers';
import UserDetails from './components/UserDetails';
import ViewListings from './components/ViewListings';
import Home from "./pages/Homepage";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<CRUD />} />
          <Route path="/login" element={<Login />} />
          <Route path="/users/:userId" element={<UserDetails />} />
          <Route path="/view-users" element={<ViewUsers />} />
          <Route path="/view-listings" element={<ViewListings />} />
          <Route path="/homepage" element={<Home />} />
    </Routes>
      </Router>
    </div>
  );
}

export default App;
