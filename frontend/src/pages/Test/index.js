import React, { useEffect, useState } from 'react';
import axios from '../../api/axios';
import { ListingStatus } from '../../types/enums.ts';

function ListingsTest() {
    const [listings, setListings] = useState([]);

    const fetchListings = () => {
        return axios.get('/listings');
    };

    useEffect(() => {
        fetchListings().then(response => {
            const availableListings = response.data.listings.filter(listing => listing.listingStatus === ListingStatus.AVAILABLE);
            setListings(availableListings);
        }).catch(error => console.error("Fetching listings failed: ", error));
    }, []);

    return (
        <div>
            <h1>Available Listings</h1>
            <ul>
                {listings.map(listing => (
                    <li key={listing.id}>
                        {listing.itemname} - Status: {ListingStatus[listing.listingStatus]}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ListingsTest;
