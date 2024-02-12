# BorrowBuddies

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
- **User Authentication:** Secure sign-up and login functionality.
- **Interactive Map:** Visualize the location of available items.
- **Advanced Search:** Filter items by category, distance, availability, and more.
- **User Profiles:** Manage your lending listings, borrow requests, and transaction history.
- **Rating & Review System:** Build trust within the community through user feedback.
- **Price Negotiation:** Communicate and agree on terms directly with lenders/borrowers.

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

### Running the Project
```bash
# In the backend directory:
npm start

# In a new terminal, in the frontend directory:
npm start
```
