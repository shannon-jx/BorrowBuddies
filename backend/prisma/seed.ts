import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {

    const alice = await prisma.user.create({
        data: {
            username: 'AliceWonder',
            email: 'alice@example.com',
            password: 'password',
            firstName: 'Alice',
            lastName: 'Wonder',
            gender: 'WOMAN',
            contactNumber: '1234567890',
            birthday: new Date('1990-01-01'),
            profileDescription: 'Lover of gadgets and technology.',
        },
    });

    const bob = await prisma.user.create({
        data: {
            username: 'BobBuilder',
            email: 'bob@example.com',
            password: 'password',
            firstName: 'Bob',
            lastName: 'Builder',
            gender: 'MAN',
            contactNumber: '0987654321',
            birthday: new Date('1985-05-05'),
            profileDescription: 'DIY enthusiast and handyman.',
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
            depositAmount: 150.0,
            postalCode: '12345',
            latitude: 37.7749,
            longitude: -122.4194,
            listingStatus: 'AVAILABLE',
            userId: alice.id,
        },
    });

    // Create Offer
    const offer1 = await prisma.offer.create({
        data: {
            startDate: new Date('2024-04-10'),
            endDate: new Date('2024-04-15'),
            pricePerDay: 15.0,
            depositAmount: 150.0,
            offerStatus: 'PENDING',
            listingId: listing1.id,
            lenderId: alice.id,
            borrowerId: bob.id,
            offererId: alice.id,
            offereeId: bob.id,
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
