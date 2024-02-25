import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function ViewUsers() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/users');
                if (!response.ok) {
                    throw new Error('Something went wrong while fetching users.');
                }
                const data = await response.json();
                setUsers(data.users);
            } catch (error) {
                console.error('Request failed:', error);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="App">
            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        <br />
                        <p>First Name: {user.firstName}</p>
                        <p>Last Name: {user.lastName}</p>
                        <p>Username: {user.username}</p>
                        <p>Email: {user.email}</p>
                        <Link to={`/users/${user.id}`}>View Details</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ViewUsers;