import React from 'react';
import NewUser from '../../components/NewUser';
import ViewUsers from '../../components/ViewUsers';
import ViewListings from '../../components/ViewListings';

function CRUD() {
    return (
        <div>

            <h2><strong>Create New User</strong></h2>
            <NewUser />

            <br/><br/>

            <h2><strong>View Users</strong></h2>
            <ViewUsers />

            <br/><br/>

            <h2><strong>View Listings</strong></h2>
            <ViewListings />

            <br/><br/>

        </div>
    );
}

export default CRUD;
