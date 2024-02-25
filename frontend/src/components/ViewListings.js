import { useState, useEffect } from 'react';

function ViewListings() {
    const [listings, setListings] = useState([]);

    useEffect(() => {
        const fetchListings = async () => {
            try {
                const response = await fetch('http://localhost:3001/api/listings');
                if (!response.ok) {
                    throw new Error('Something went wrong while fetching listings.');
                }
                const data = await response.json();
                setListings(data.listings);
            } catch (error) {
                console.error('Request failed:', error);
            }
        };

        fetchListings();
    }, []);

    return (
        <div className="App">
            <ul>
                {listings.map(listing => (
                    <li key={listing.id}>
                        <br />
                        <p>Item Name: {listing.itemName}</p>
                        <p>Description: {listing.description}</p>
                        <p>Price Per Day: ${listing.pricePerDay}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ViewListings;