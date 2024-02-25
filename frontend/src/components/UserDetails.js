import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function UserDetails() {
    const [user, setUser] = useState(null);
    const [listings, setListings] = useState([]);
    const { userId } = useParams();
    const [listingForm, setListingForm] = useState({
        type: '',
        itemName: '',
        description: '',
        condition: '',
        productCategory: '',
        pricePerDay: 0,
        depositAmount: 0,
        postalCode: 0,
        listingStatus: '',
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const userResponse = await fetch(`http://localhost:3001/api/users/${userId}`);
                if (!userResponse.ok) throw new Error('Failed to fetch user details.');
                const userData = await userResponse.json();
                setUser(userData.user);

                const listingsResponse = await fetch(`http://localhost:3001/api/users/${userId}/listings`);
                if (!listingsResponse.ok) throw new Error('Failed to fetch listings.');
                const listingsData = await listingsResponse.json();
                setListings(listingsData);
            } catch (error) {
                console.error('Request failed:', error);
            }
        };
        fetchData();
    }, [userId]);

    const handleListingChange = (e) => {
        const { name, value } = e.target;
        setListingForm(prevState => ({ ...prevState, [name]: value }));
    };

    const handleListingSubmit = async (e) => {
        e.preventDefault();

        const formattedData = {
            ...listingForm,
            userId: parseInt(userId),
            pricePerDay: parseFloat(listingForm.pricePerDay),
            depositAmount: listingForm.depositAmount ? parseFloat(listingForm.depositAmount) : null,
            postalCode: parseInt(listingForm.postalCode),
        };

        try {
            const response = await fetch('http://localhost:3001/api/listing', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formattedData),
            });
            if (!response.ok) {
                throw new Error('Something went wrong with the request.');
            }
            const data = await response.json();
            console.log(data);
            alert('Listing created successfully!');
        } catch (error) {
            console.error('Request failed:', error);
            alert('Failed to create listing.');
        }
    };
    return (
        <div className="UserDetails">
            <h1>User Details</h1>
            {user ? (
                <div>
                    <p>First Name: {user.firstName}</p>
                    <p>Last Name: {user.lastName}</p>
                    <p>Username: {user.username}</p>
                    <p>Email: {user.email}</p>

                    <br />

                    <h2>Create a Listing</h2>
                    <form onSubmit={handleListingSubmit}>
                        <select name="type" value={listingForm.type} onChange={handleListingChange}>
                            <option value="">Select Type</option>
                            <option value="LENDER">Lender</option>
                            <option value="BORROWER">Borrower</option>
                        </select><br />
                        <input type="text" name="itemName" placeholder="Item Name" onChange={handleListingChange} value={listingForm.itemName} /><br />
                        <textarea name="description" placeholder="Description" onChange={handleListingChange} value={listingForm.description}></textarea><br />
                        <input type="text" name="condition" placeholder="Condition" onChange={handleListingChange} value={listingForm.condition} /><br />
                        <select name="productCategory" value={listingForm.productCategory} onChange={handleListingChange}>
                            <option value="">Select Product Category</option>
                            <option value="ELECTRONICS_GADGETS">Electronics & Gadgets</option>
                            <option value="WOMEN_FASHION">Women Fashion</option>
                            <option value="MEN_FASHION">Men Fashion</option>
                            <option value="LUXURY">Luxury</option>
                            <option value="AUDIO">Audio</option>
                            <option value="VIDEO_GAMING">Video Gaming</option>
                            <option value="FURNITURE_HOME_LIVING">Furniture & Home Living</option>
                            <option value="SPORTS_EQUIPMENT">Sports Equipment</option>
                            <option value="PET_SUPPLIES">Pet Supplies</option>
                            <option value="OTHERS">Others</option>
                        </select><br />
                        <input type="number" name="pricePerDay" placeholder="Price Per Day" onChange={handleListingChange} value={listingForm.pricePerDay} /><br />
                        <input type="number" name="depositAmount" placeholder="Deposit Amount" onChange={handleListingChange} value={listingForm.depositAmount} /><br />
                        <input type="number" name="postalCode" placeholder="Postal Code" onChange={handleListingChange} value={listingForm.postalCode} /><br />
                        <select name="listingStatus" value={listingForm.listingStatus} onChange={handleListingChange}>
                            <option value="">Select Listing Status</option>
                            <option value="AVAILABLE">Available</option>
                            <option value="LOOKING_FOR">Looking For</option>
                        </select><br />
                        <button type="submit">Create Listing</button>
                    </form>

                    <br />

                    <h2>User's Listings</h2>
                    <ul>
                        {listings.map(listing => (
                            <li key={listing.id}>
                                <p>Item Name: {listing.itemName}</p>
                                <p>Description: {listing.description}</p>
                                <p>Price Per Day: ${listing.pricePerDay}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
}

export default UserDetails;
