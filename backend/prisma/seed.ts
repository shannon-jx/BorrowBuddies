import { PrismaClient, ListingType, ListingStatus, ProductCategory, OfferStatus, OrderStatus, Gender } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {

    // Users
    const alice = await prisma.user.create({
        data: {
            firstName: 'Alice',
            lastName: 'Doe',
            gender: Gender.WOMAN,
            username: 'alice123',
            email: 'alice@example.com',
            password: 'password',
        },
    });

    const bob = await prisma.user.create({
        data: {
            firstName: 'Bob',
            lastName: 'Smith',
            gender: Gender.PREFER_NOT_TO_SAY,
            username: 'bob456',
            email: 'bob@example.com',
            password: 'password',
        },
    });

    
    // Listings
    const listing1 = await prisma.listing.create({
        data: {
            type: ListingType.LENDER,
            itemName: 'Drone',
            description: 'A high-quality drone.',
            condition: 'Like New',
            productCategory: ProductCategory.ELECTRONICS_GADGETS,
            images: [],
            pricePerDay: 20.0,
            postalCode: 12345,
            listingStatus: ListingStatus.AVAILABLE,
            userId: alice.id,
        },
    });

    const listing2 = await prisma.listing.create({
        data: {
            type: ListingType.LENDER,
            itemName: 'Mountain Bike',
            description: 'Perfect for off-road adventures.',
            condition: 'Used',
            productCategory: ProductCategory.SPORTS_EQUIPMENT,
            images: [],
            pricePerDay: 15.0,
            postalCode: 12345,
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
