import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {

    // Create Users
    const alice = await prisma.user.create({
        data: {
            username: 'AliceWonder',
            email: 'a@mail.com',
            password: 'password',
            firstName: 'Alice',
            lastName: 'Wonder',
            gender: 'WOMAN',
            contactNumber: '94567890',
            birthday: new Date('1990-01-01'),
            profileDescription: 'Lover of gadgets and technology.',
        },
    });

    const bob = await prisma.user.create({
        data: {
            username: 'BobBuilder',
            email: 'b@mail.com',
            password: 'password',
            firstName: 'Bob',
            lastName: 'Builder',
            gender: 'MAN',
            contactNumber: '97654321',
            birthday: new Date('1985-05-05'),
            profileDescription: 'DIY enthusiast and handyman.',
        },
    });

    const charlie = await prisma.user.create({
        data: {
            username: 'CharlieChap',
            email: 'c@mail.com',
            password: 'password123',
            firstName: 'Charlie',
            lastName: 'Chaplin',
            gender: 'MAN',
            contactNumber: '91121314',
            birthday: new Date('1980-12-10'),
            profileDescription: 'Film aficionado and vintage collector.',
        },
    });

    const diana = await prisma.user.create({
        data: {
            username: 'DianaDive',
            email: 'd@mail.com',
            password: 'pass1234',
            firstName: 'Diana',
            lastName: 'Dive',
            gender: 'WOMAN',
            contactNumber: '96171819',
            birthday: new Date('1995-07-15'),
            profileDescription: 'Marine biologist and scuba diver.',
        },
    });

    // Create Listings
    const listing1 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Drone DJI Mavic Air 2',
            description: 'A nearly new DJI Mavic Air 2. Comes with extra batteries and carrying case.',
            condition: 'Like New',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 15.0,
            postalCode: '416551',
            latitude: 1.3210381335934,
            longitude: 103.912947930851,
            listingStatus: 'AVAILABLE',
            userId: alice.id,
        },
    });

    const listing2 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Professional Hammer Drill',
            description: 'Robust professional hammer drill for construction or renovation work.',
            condition: 'Used',
            productCategory: 'FURNITURE_HOME_LIVING',
            images: [],
            pricePerDay: 10.0,
            postalCode: '577937',
            latitude: 1.35441643365401,
            longitude: 103.832898468504,
            listingStatus: 'AVAILABLE',
            userId: bob.id,
        },
    });

    const listing3 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Vintage Film Camera',
            description: 'Fully functional 35mm vintage film camera with lens and filters.',
            condition: 'Good',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 12.0,
            postalCode: '689810',
            latitude: 1.38536316540225,
            longitude: 103.744370779756,
            listingStatus: 'LOOKING_FOR',
            userId: charlie.id,
        },
    });

    const listing4 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Scuba Diving Gear Set',
            description: 'Complete scuba diving gear set including wetsuit, mask, fins, and tank.',
            condition: 'Excellent',
            productCategory: 'SPORTS_EQUIPMENT',
            images: [],
            pricePerDay: 20.0,
            postalCode: '048618',
            latitude: 1.28393326234538,
            longitude: 103.851463066212,
            listingStatus: 'LOOKING_FOR',
            userId: diana.id,
        },
    });

    // Create Offers
    const offer1 = await prisma.offer.create({
        data: {
            startDate: new Date('2024-04-17'),
            endDate: new Date('2024-04-21'),
            pricePerDay: 15.0,
            depositAmount: 150.0,
            rentalDuration: 5,
            rentalPrice: 75.0,
            offerStatus: 'PENDING',
            listingId: listing1.id,
            lenderId: alice.id,
            borrowerId: bob.id,
            offererId: alice.id,
            offereeId: bob.id,
        },
    });

    const offer2 = await prisma.offer.create({
        data: {
            startDate: new Date('2024-05-01'),
            endDate: new Date('2024-05-05'),
            pricePerDay: 12.0,
            depositAmount: 100.0,
            rentalDuration: 5,
            rentalPrice: 60.0,
            offerStatus: 'PENDING',
            listingId: listing3.id,
            lenderId: charlie.id,
            borrowerId: diana.id,
            offererId: charlie.id,
            offereeId: diana.id,
        },
    });

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
