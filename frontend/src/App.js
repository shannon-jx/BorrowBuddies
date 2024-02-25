import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'; // Import 'Routes' instead of 'Switch'

import NewUser from './components/NewUser';
import ViewUsers from './components/ViewUsers';
import UserDetails from './components/UserDetails';
import ViewListings from './components/ViewListings';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes> 
          <Route path="/" element={
            <div>
              <h1 className="text-3xl font-bold underline">CREATE A NEW USER:</h1>
              <NewUser />
              <br />
              <h1 className="text-3xl font-bold underline">VIEW ALL USERS:</h1>
              <ViewUsers />
              <br />
              <h1 className="text-3xl font-bold underline">VIEW ALL LISTINGS:</h1>
              <ViewListings />
            </div>
          } exact />
          <Route path="/users/:userId" element={<UserDetails />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
