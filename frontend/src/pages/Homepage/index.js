import React from 'react';
import Nav from '../../components/Nav';
import { AuthContext } from "../../context/AuthContext"
import { useAuth } from "../../context/AuthContext";

const Home = () => {
    const { user } = useAuth();
    console.log(user);

    return (
        <div>
            <Nav />

        </div>
    );
}

export default Home;