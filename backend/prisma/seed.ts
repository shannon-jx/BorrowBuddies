import { PrismaClient, ListingType, ListingStatus, ProductCategory, OfferStatus, OrderStatus, Gender } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {

    // Users
    const alice = await prisma.user.create({
        data: {
            username: 'alice123',
            email: 'alice@example.com',
            password: 'password',
            firstName: 'Alice',
            lastName: 'Doe',
            gender: Gender.WOMAN,
            contactNumber: '91234567',
            birthday: new Date('1990-01-01T00:00:00Z'),
        },
    });

    const bob = await prisma.user.create({
        data: {
            username: 'bob456',
            email: 'bob@example.com',
            password: 'password',
            firstName: 'Bob',
            lastName: 'Smith',
            gender: Gender.PREFER_NOT_TO_SAY,
            contactNumber: '98765432',
            birthday: new Date('1995-01-01T00:00:00Z'),
        },
    });

    
    // Listings
    const listing1 = await prisma.listing.create({
        data: {
            listingType: ListingType.LENDER,
            itemName: 'Drone',
            description: 'A high-quality drone.',
            condition: 'Like New',
            productCategory: ProductCategory.ELECTRONICS_GADGETS,
            images: [],
            pricePerDay: 20.0,
            postalCode: "569933",
            latitude: 1.36919317898919,
            longitude: 103.848464775629,
            listingStatus: ListingStatus.AVAILABLE,
            userId: alice.id,
        },
    });

    const listing2 = await prisma.listing.create({
        data: {
            listingType: ListingType.LENDER,
            itemName: 'Mountain Bike',
            description: 'Perfect for off-road adventures.',
            condition: 'Used',
            productCategory: ProductCategory.SPORTS_EQUIPMENT,
            images: [],
            pricePerDay: 15.0,
            postalCode: "138609",
            latitude: 1.3055311451546,
            longitude: 103.772048529232,
            listingStatus: ListingStatus.AVAILABLE,
            userId: bob.id,
        },
    });

    
    // Offers
    const offer1 = await prisma.offer.create({
        data: {
            startDate: new Date(),
            endDate: new Date(),
            pricePerDay: 20.0,
            depositAmount: 100.0,
            offerStatus: OfferStatus.PENDING,
            listingId: listing1.id,
            lenderId: alice.id,
            borrowerId: bob.id,
        },
    });

    
    // Orders
    const order1 = await prisma.order.create({
        data: {
            orderStatus: OrderStatus.CONFIRMED,
            listingId: listing1.id,
            offerId: offer1.id,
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
