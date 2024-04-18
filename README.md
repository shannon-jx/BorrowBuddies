# BorrowBuddies 
<img width="100%" alt="Logo (2)" src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/523f9d61-d1bf-4234-8457-98814e2ace19">

## Table of Contents
- [Team](#team)
- [Introduction](#introduction)
- [Problem / Pain Point](#problem--pain-point)
- [Solution](#solution)
- [Features](#features)
- [Target Audience](#target-audience)
- [Tech Stack](#tech-stack)
- [Project Timeline](#project-timeline)
- [Installation](#installation)
- [Usage](#usage)

## Team
- Bhojwani Yash Manoj
- Koh Yan Er
- Law Geok Ling
- Shannon Ng Jia Xuan

## Introduction
BorrowBuddies is a peer-to-peer item sharing platform designed to foster a sharing economy and reduce waste. Our platform connects individuals who need to borrow items with those in the community willing to lend them, promoting economic efficiency and environmental sustainability.

## Problem / Pain Point
Many individuals occasionally need items that they do not own. Acquiring these items for one-time or infrequent use is not economical and contributes to environmental waste. Traditional rental options can be expensive, have a limited selection, and be inconveniently located.

## Solution
BorrowBuddies addresses these issues by enabling community members to lend and borrow items with ease. Our platform includes:
- An interactive map to locate nearby items.
- User profiles for listing and requesting items.
- Advanced search and filter options to facilitate discovery.
- A chat system for price negotiation.
- A rating and review mechanism to ensure transparent and fair transactions.

## Features
<table>
    <tr>
        <td>
            <strong>User Authentication:</strong> Secure sign-up and login functionality.
            <br><br>
            <img src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/17ec69ad-6f60-46a6-aa79-a9eef7ed3e50"
                alt="Login" width="100%">
        </td>
        <td>
            <strong>Interactive Map:</strong> Visualize the location of available items.
            <br><br>
            <img src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/67098ff3-819d-4de2-b33e-b3124b3c3f70"
                alt="Homepage (AFTER LOGIN)" width="100%">
        </td>
    </tr>
    <tr>
        <td>
            <strong>Advanced Search:</strong> Filter items by category, distance, availability, and more.
            <br><br>
            <img src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/7d052447-b013-46a8-b26d-424c224e4f8f"
                alt="Items" width="100%">
        </td>
        <td>
            <strong>Wishlist Functionality:</strong> Never lose track of items you're interested in with our Wishlist
            feature.
            <br><br>
            <img src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/3daa2b9c-54b8-4fe4-8573-0c643657d3fd"
                alt="Wishlist" width="100%">
        </td>
    </tr>
    <tr>
        <td>
            <strong>User Profiles:</strong> Manage your lending listings, borrow requests, and transaction history.
            <br><br>
            <img src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/bb310e43-4299-4142-8042-2013f218e825"
                alt="Profile" width="100%">
        </td>
        <td>
            <strong>Price Negotiation:</strong> Communicate and agree on terms directly with lenders/borrowers.
            <br><br>
            <img src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/ef042d1e-6304-4151-a89e-d958b348bfbc"
                alt="Offer" width="100%">
        </td>
    </tr>
    <tr>
        <td>
            <strong>Order History Management:</strong> Easily access and review your past and current orders, including
            detailed information about each transaction.
            <br><br>
            <img src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/2ba1af68-a6db-4267-aa65-53cbd7f446e7"
                alt="Orders2" width="100%">
        </td>
        <td>
            <strong>Photo Verification System:</strong> Enhance trust and security with a built-in feature that allows
            users to upload photos of items before collection and after return.
            <br><br>
            <img src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/10afd4c2-aa42-42c3-a167-ee9885d8e3d3"
                alt="Listing Component" width="100%">
        </td>
    </tr>
    <tr>
        <td>
            <strong>Rating & Review System:</strong> Build trust within the community through user feedback.
            <br><br>
            <img src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/d8b0b686-8543-4d04-905d-b5b1d7fe1f30"
                alt="Profile Review" width="100%">
        </td>
        <td>
            <strong>Intuitive Listing Creation:</strong> Our platform offers a streamlined process for creating
            listings, catering
            to both lenders and borrowers.
            <br><br>
            <img src="https://github.com/yash-bhojwani/BorrowBuddies/assets/124962784/d8e65dcc-ab5a-4e38-ad3e-d479f47889bb"
                alt="borrowing req" width="100%">
        </td>
    </tr>
</table>

## Target Audience
- Individuals in need of temporary access to items.
- People wishing to lend out items to declutter and earn income.
- Eco-conscious citizens committed to reducing waste by sharing resources.

## Tech Stack
- **Front-End:** ReactJS, Tailwind CSS
- **Back-End:** ExpressJS, Node.js, Prisma
- **Database:** PostgreSQL

## Project Timeline
- Week 4: Wireframes & Proposal Presentation
- Week 5: Setup Database, Authentication, Navigation Bar
- Week 6: Search & Filter Page, Foundational CRUD
- Week 7: My Listings & Chat
- Week 8: My Profile
- Week 9: Debugging & Integration
- Week 10: Project Completion & Presentation

## Installation
The following only needs to be done once - unless new dependencies have been installed in the future.

### Cloning the Repository
First, clone the repository to your local machine and navigate to the project directory:
```bash
git clone https://github.com/yash-bhojwani/BorrowBuddies.git
cd BorrowBuddies
```

### Backend Setup
Navigate to the backend directory and install the necessary dependencies:
```bash
cd backend
npm install
```

### Frontend Setup
Navigate to the frontend directory and install the necessary dependencies:
```bash
cd ..
cd frontend
npm install
```

### Database Schema Creation
Make sure you have PostgreSQL installed. Create the PostgreSQL database using the following commands:
```bash
psql -U postgres
CREATE DATABASE borrowbuddies;
```

### Environment Configuration
Configure the .env file for Prisma in the backend folder.
Make sure to replace the placeholders for `USERNAME` and `PASSWORD` with the actual PostgreSQL credentials that the users should use:
```
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/borrowbuddies"
```
For example:
```
DATABASE_URL="postgresql://postgres:password@localhost:5432/borrowbuddies"
```

## Usage

### Updating the Database Schema
This command is used to generate new SQL migration files in the prisma/migrations folder. It automatically applies the new migration to your development database, updating the schema.
It only needs to be run when:
- You made changes to the `schema.prisma` file that require an update to your database schema.
```bash
npx prisma migrate dev
```

### Database Initialization
This command is used to apply database migrations in a production environment. It looks for new migrations (changes or updates to the database schema) in the Prisma migrations folder that have not been applied to the database yet and applies them in order.
It only needs to be run when:
- You are setting up your production database for the first time.
- You have made schema changes in development and need to update the production database schema to reflect these changes.
- You want to ensure that your database schema is up to date with the migrations you've defined.
```bash
npx prisma migrate deploy
```

### Initialize Data Points
This command is used to seed the database with initial data. Seeding a database is the process of populating it with initial data after the schema has been defined.
It only needs to be run when:
- You are initializing a new development, staging, or production environment and you need to populate it with data that your application can use right away.
- You have updated your seeding script to include more data or to change the data that's being seeded and you need to re-seed your database.
- You want to automate the process of setting up a new instance of your database with a predefined set of data.
```bash
npx prisma db seed
```

### Running the Project (Backend)

If there have been changes to the database:
```powershell
psql -U postgres
DROP DATABASE borrowbuddies;
CREATE DATABASE borrowbuddies;
```
```bash
cd backend
npx prisma migrate deploy
npm run build
npx prisma db seed
npm start
```
For a full reset:
```powershell
psql -U postgres
DROP DATABASE borrowbuddies;
CREATE DATABASE borrowbuddies;
```
Next, navigate to backend/prisma/migrations and delete all files in the folder. After doing ```npx prisma migrate dev```, you will be asked to enter a migration name - just press Enter and let it assign a default name.
```bash
cd backend
npx prisma migrate dev
npm run build
npx prisma db seed
npm start
```
If there have been changes to the backend but not the database:
```bash
cd backend
npm run build
npm start
```
Otherwise:
```bash
cd backend
npm start
```

### Running the Project (Frontend)

If there have been changes to the enums in the backend:
```bash
cd frontend
npm run generate:enums
npm start
```
Otherwise:
```bash
cd frontend
npm start
```
