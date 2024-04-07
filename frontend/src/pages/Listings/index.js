import React, { useEffect, useState } from 'react';
import axios from '../../api/axios';

function Listings() {
    const [listings, setListings] = useState([]);

    const fetchListings = () => {
        return axios.get('/listings');
    };

    useEffect(() => {
        fetchListings().then(response => {
            setListings(response.data.listings);
        }).catch(error => console.error("Fetching listings failed: ", error));
    }, []);

    return (
        <div>
            <h1>Listings</h1>
            <ul>
                {listings.map(listing => (
                    <li key={listing.id}>{listing.itemName}</li>
                ))}
            </ul>
        </div>
    );
}

export default Listings;
