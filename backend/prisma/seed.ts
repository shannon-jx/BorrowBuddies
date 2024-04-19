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

    const eve = await prisma.user.create({
        data: {
            username: 'EveExplorer',
            email: 'eve@mail.com',
            password: 'password123',
            firstName: 'Eve',
            lastName: 'Explorer',
            gender: 'WOMAN',
            contactNumber: '98765432',
            birthday: new Date('1990-05-20'),
            profileDescription: 'Passionate traveler and outdoor enthusiast.',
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
            images: ["https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRgpRq-0nVG61tf9gdp7V5SM9YZSaLqD9bwxjiSSBeXsGQtFoYQVcY_yIMk_aiDHwe0mpxVg6DhvSi-iKRsps47pqA8yKeHRazwVrUa026UanOJYGbYLoS1RQMS&usqp=CAE"],
            pricePerDay: 15.0,
            postalCode: '038988',
            latitude: 1.2931,
            longitude: 103.8530,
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
            postalCode: '238859',
            latitude: 1.3047,
            longitude: 103.8380,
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
            postalCode: '168732',
            latitude: 1.3047,
            longitude: 103.8315,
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
            postalCode: '159013',
            latitude: 1.2927,
            longitude: 103.7956,
            listingStatus: 'LOOKING_FOR',
            userId: diana.id,
        },
    });

    const listing5 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Electric Guitar - Fender Stratocaster',
            description: 'Classic Fender Stratocaster electric guitar in sunburst finish. Great for rock and blues.',
            condition: 'Used',
            productCategory: 'OTHERS',
            images: [],
            pricePerDay: 25.0,
            postalCode: '149729',
            latitude: 1.3144,
            longitude: 103.7698,
            listingStatus: 'AVAILABLE',
            userId: bob.id,
        },
    });
    
    const listing6 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Portable Projector - Anker Nebula Capsule II',
            description: 'Compact and smart portable projector. Perfect for movie nights and presentations.',
            condition: 'Like New',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 18.0,
            postalCode: '529536',
            latitude: 1.3774,
            longitude: 103.9425,
            listingStatus: 'AVAILABLE',
            userId: alice.id,
        },
    });
    
    const listing7 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Professional Camera Lens',
            description: 'High-quality professional zoom lens compatible with Sony Alpha series cameras.',
            condition: 'Excellent',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 30.0,
            postalCode: '548984',
            latitude: 1.3732,
            longitude: 103.8918,
            listingStatus: 'LOOKING_FOR',
            userId: diana.id,
        },
    });
    
    const listing8 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Mountain Bike - Trek Remedy 8',
            description: 'Full-suspension mountain bike with top-notch components. Ready for trail adventures.',
            condition: 'Good',
            productCategory: 'SPORTS_EQUIPMENT',
            images: [],
            pricePerDay: 40.0,
            postalCode: '238872',
            latitude: 1.3033,
            longitude: 103.8352,
            listingStatus: 'AVAILABLE',
            userId: charlie.id,
        },
    });

    const listing9 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Designer Handbag - Gucci Crossbody',
            description: 'Stylish Gucci crossbody handbag in classic GG canvas and leather trim.',
            condition: 'Excellent',
            productCategory: 'WOMEN_FASHION',
            images: [],
            pricePerDay: 50.0,
            postalCode: '761680',
            latitude: 1.4421,
            longitude: 103.8119,
            listingStatus: 'LOOKING_FOR',
            userId: alice.id,
        },
    });

    const listing10 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Smart Home Speaker - Google Nest Hub',
            description: 'Google Nest Hub smart speaker with touchscreen display. Perfect for home automation.',
            condition: 'Like New',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 8.0,
            postalCode: '238801',
            latitude: 1.3022,
            longitude: 103.8374,
            listingStatus: 'AVAILABLE',
            userId: bob.id,
        },
    });

    const listing11 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Men\'s Luxury Watch - Rolex Submariner',
            description: 'Iconic Rolex Submariner stainless steel watch with black dial and ceramic bezel.',
            condition: 'Good',
            productCategory: 'LUXURY',
            images: [],
            pricePerDay: 100.0,
            postalCode: '758459',
            latitude: 1.4327,
            longitude: 103.8008,
            listingStatus: 'AVAILABLE',
            userId: bob.id,
        },
    });

    const listing12 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Pet Grooming Kit',
            description: 'Comprehensive pet grooming kit including clippers, brushes, and nail trimmers.',
            condition: 'Used',
            productCategory: 'PET_SUPPLIES',
            images: [],
            pricePerDay: 15.0,
            postalCode: '761451',
            latitude: 1.4418,
            longitude: 103.8163,
            listingStatus: 'LOOKING_FOR',
            userId: charlie.id,
        },
    });

    const listing13 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Gaming Console - PlayStation 5',
            description: 'Sony PlayStation 5 gaming console with DualSense controller. Next-gen gaming experience.',
            condition: 'Like New',
            productCategory: 'VIDEO_GAMING',
            images: [],
            pricePerDay: 30.0,
            postalCode: '760621',
            latitude: 1.4376,
            longitude: 103.8283,
            listingStatus: 'AVAILABLE',
            userId: diana.id,
        },
    });

    const listing14 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Modern Sofa Set',
            description: 'Contemporary sofa set with matching coffee table. Perfect for a stylish living room.',
            condition: 'Good',
            productCategory: 'FURNITURE_HOME_LIVING',
            images: [],
            pricePerDay: 25.0,
            postalCode: '188504',
            latitude: 1.3009,
            longitude: 103.8567,
            listingStatus: 'LOOKING_FOR',
            userId: eve.id,
        },
    });

    const listing15 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Wireless Headphones - Bose Noise Cancelling 700',
            description: 'Premium Bose wireless headphones with industry-leading noise cancellation technology.',
            condition: 'Excellent',
            productCategory: 'AUDIO',
            images: [],
            pricePerDay: 20.0,
            postalCode: '189681',
            latitude: 1.2995,
            longitude: 103.8554,
            listingStatus: 'AVAILABLE',
            userId: alice.id,
        },
    });

    const listing16 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Portable Pet Carrier',
            description: 'Sturdy and lightweight pet carrier for small to medium-sized pets.',
            condition: 'Used',
            productCategory: 'PET_SUPPLIES',
            images: [],
            pricePerDay: 12.0,
            postalCode: '118548',
            latitude: 1.3005,
            longitude: 103.7758,
            listingStatus: 'AVAILABLE',
            userId: bob.id,
        },
    });

    const listing17 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Home Office Desk',
            description: 'Modern home office desk with ample storage and sleek design.',
            condition: 'Good',
            productCategory: 'FURNITURE_HOME_LIVING',
            images: [],
            pricePerDay: 18.0,
            postalCode: '189561',
            latitude: 1.2990,
            longitude: 103.8572,
            listingStatus: 'AVAILABLE',
            userId: charlie.id,
        },
    });

    const listing18 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Dining Set - 6-Seater Table and Chairs',
            description: 'Large dining set with a solid wood table and six matching chairs.',
            condition: 'Excellent',
            productCategory: 'FURNITURE_HOME_LIVING',
            images: [],
            pricePerDay: 30.0,
            postalCode: '128805',
            latitude: 1.3074,
            longitude: 103.7725,
            listingStatus: 'LOOKING_FOR',
            userId: diana.id,
        },
    });

    const listing19 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Wireless Router - ASUS ROG Rapture GT-AX11000',
            description: 'Powerful ASUS wireless router optimized for gaming and streaming.',
            condition: 'Like New',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 15.0,
            postalCode: '188720',
            latitude: 1.3006,
            longitude: 103.8551,
            listingStatus: 'AVAILABLE',
            userId: eve.id,
        },
    });

    const listing20 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Fitness Tracker - Fitbit Charge 5',
            description: 'Fitbit Charge 5 fitness tracker with advanced health and fitness features.',
            condition: 'Good',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 10.0,
            postalCode: '648926',
            latitude: 1.3417,
            longitude: 103.6946,
            listingStatus: 'AVAILABLE',
            userId: alice.id,
        },
    });

    const listing21 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Camping Tent - Coleman Sundome',
            description: 'Spacious camping tent for family outdoor adventures. Easy setup and durable construction.',
            condition: 'Used',
            productCategory: 'SPORTS_EQUIPMENT',
            images: [],
            pricePerDay: 20.0,
            postalCode: '648886',
            latitude: 1.3458,
            longitude: 103.6882,
            listingStatus: 'LOOKING_FOR',
            userId: bob.id,
        },
    });

    const listing22 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Professional Hair Dryer - Dyson Supersonic',
            description: 'Dyson Supersonic hair dryer with intelligent heat control for precise styling.',
            condition: 'Excellent',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 25.0,
            postalCode: '649812',
            latitude: 1.3493,
            longitude: 103.6867,
            listingStatus: 'AVAILABLE',
            userId: charlie.id,
        },
    });

    const listing23 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Outdoor Gas Grill - Weber Genesis II',
            description: 'Weber Genesis II gas grill for outdoor cooking. Premium features and durable design.',
            condition: 'Good',
            productCategory: 'FURNITURE_HOME_LIVING',
            images: [],
            pricePerDay: 40.0,
            postalCode: '189561',
            latitude: 1.2990,
            longitude: 103.8572,
            listingStatus: 'AVAILABLE',
            userId: diana.id,
        },
    });

    const listing24 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Artificial Indoor Plants',
            description: 'Set of realistic artificial indoor plants for home decoration.',
            condition: 'Like New',
            productCategory: 'FURNITURE_HOME_LIVING',
            images: [],
            pricePerDay: 12.0,
            postalCode: '238837',
            latitude: 1.3055,
            longitude: 103.8374,
            listingStatus: 'LOOKING_FOR',
            userId: eve.id,
        },
    });

    const listing25 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'High-End Laptop - MacBook Pro 16"',
            description: 'Apple MacBook Pro 16" with powerful specifications for creative professionals.',
            condition: 'Excellent',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 60.0,
            postalCode: '536208',
            latitude: 1.3852,
            longitude: 103.9168,
            listingStatus: 'AVAILABLE',
            userId: alice.id,
        },
    });

    const listing26 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Diamond Bracelet',
            description: 'Exquisite diamond bracelet in 18k white gold setting. Timeless elegance.',
            condition: 'Like New',
            productCategory: 'LUXURY',
            images: [],
            pricePerDay: 150.0,
            postalCode: '548984',
            latitude: 1.3736,
            longitude: 103.8937,
            listingStatus: 'AVAILABLE',
            userId: bob.id,
        },
    });

    const listing27 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Children\'s Bicycle - Schwinn Balance Bike',
            description: 'Schwinn balance bike for young children learning to ride. Lightweight and safe design.',
            condition: 'Good',
            productCategory: 'SPORTS_EQUIPMENT',
            images: [],
            pricePerDay: 8.0,
            postalCode: '068808',
            latitude: 1.2785,
            longitude: 103.8501,
            listingStatus: 'LOOKING_FOR',
            userId: charlie.id,
        },
    });

    const listing28 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Designer Sunglasses - Ray-Ban Aviators',
            description: 'Classic Ray-Ban Aviator sunglasses with polarized lenses. Timeless style.',
            condition: 'Excellent',
            productCategory: 'MEN_FASHION',
            images: [],
            pricePerDay: 20.0,
            postalCode: '078880',
            latitude: 1.2794,
            longitude: 103.8423,
            listingStatus: 'AVAILABLE',
            userId: diana.id,
        },
    });

    const listing29 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Digital Piano - Yamaha P-125',
            description: 'Yamaha P-125 digital piano with weighted keys. Ideal for practice and performance.',
            condition: 'Used',
            productCategory: 'AUDIO',
            images: [],
            pricePerDay: 25.0,
            postalCode: '088541',
            latitude: 1.2806,
            longitude: 103.8377,
            listingStatus: 'AVAILABLE',
            userId: eve.id,
        },
    });

    const listing30 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Camping Backpack - Osprey Atmos AG 65',
            description: 'Osprey Atmos AG 65 hiking backpack with Anti-Gravity suspension system.',
            condition: 'Like New',
            productCategory: 'SPORTS_EQUIPMENT',
            images: [],
            pricePerDay: 15.0,
            postalCode: '109939',
            latitude: 1.2920,
            longitude: 103.7936,
            listingStatus: 'LOOKING_FOR',
            userId: alice.id,
        },
    });

    const listing31 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Vintage Vinyl Record Player',
            description: 'Fully restored vintage vinyl record player with Bluetooth connectivity.',
            condition: 'Good',
            productCategory: 'AUDIO',
            images: [],
            pricePerDay: 35.0,
            postalCode: '149728',
            latitude: 1.3158,
            longitude: 103.7642,
            listingStatus: 'AVAILABLE',
            userId: bob.id,
        },
    });

    const listing32 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Digital Camera - Canon EOS R',
            description: 'Canon EOS R full-frame mirrorless camera kit with RF lens. Great for photography enthusiasts.',
            condition: 'Excellent',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 40.0,
            postalCode: '437899',
            latitude: 1.313104,
            longitude: 103.893616,
            listingStatus: 'LOOKING_FOR',
            userId: charlie.id,
        },
    });

    const listing33 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Pet Food Dispenser',
            description: 'Automatic pet food dispenser with programmable feeding schedules.',
            condition: 'Like New',
            productCategory: 'PET_SUPPLIES',
            images: [],
            pricePerDay: 10.0,
            postalCode: '529536',
            latitude: 1.3809,
            longitude: 103.9483,
            listingStatus: 'AVAILABLE',
            userId: diana.id,
        },
    });

    const listing34 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Electric Scooter - Xiaomi Mi Electric Scooter 3',
            description: 'Xiaomi Mi Electric Scooter 3 with improved range and performance. Great for urban commuting.',
            condition: 'Excellent',
            productCategory: 'OTHERS',
            images: [],
            pricePerDay: 20.0,
            postalCode: '038987',
            latitude: 1.2956,
            longitude: 103.8555,
            listingStatus: 'LOOKING_FOR',
            userId: eve.id,
        },
    });

    const listing35 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Smart Thermostat - Nest Learning Thermostat',
            description: 'Nest Learning Thermostat for efficient home climate control and energy savings.',
            condition: 'Good',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 12.0,
            postalCode: '149729',
            latitude: 1.3078,
            longitude: 103.7665,
            listingStatus: 'AVAILABLE',
            userId: alice.id,
        },
    });

    const listing36 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Barbecue Grill Set',
            description: 'Complete barbecue grill set with tools and accessories for outdoor cooking.',
            condition: 'Used',
            productCategory: 'OTHERS',
            images: [],
            pricePerDay: 15.0,
            postalCode: '238888',
            latitude: 1.299492,
            longitude: 103.848960,
            listingStatus: 'LOOKING_FOR',
            userId: bob.id,
        },
    });

    const listing37 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Wireless Earbuds - Apple AirPods Pro',
            description: 'Apple AirPods Pro with active noise cancellation and sweat resistance. Ideal for workouts.',
            condition: 'Like New',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 18.0,
            postalCode: '159013',
            latitude: 1.3017,
            longitude: 103.7884,
            listingStatus: 'AVAILABLE',
            userId: charlie.id,
        },
    });

    const listing38 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Golf Clubs Set',
            description: 'Complete set of golf clubs including driver, irons, and putter. Ready for the golf course!',
            condition: 'Good',
            productCategory: 'SPORTS_EQUIPMENT',
            images: [],
            pricePerDay: 30.0,
            postalCode: '437922',
            latitude: 1.316367,
            longitude: 103.893918,
            listingStatus: 'LOOKING_FOR',
            userId: diana.id,
        },
    });
    
    const listing39 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Robot Vacuum Cleaner - iRobot Roomba i7+',
            description: 'iRobot Roomba i7+ robot vacuum cleaner with self-emptying bin. Effortless cleaning for your home.',
            condition: 'Excellent',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 25.0,
            postalCode: '088542',
            latitude: 1.2803,
            longitude: 103.8444,
            listingStatus: 'AVAILABLE',
            userId: eve.id,
        },
    });
    
    const listing40 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Outdoor Hammock',
            description: 'Relaxing outdoor hammock for lounging in the garden or by the beach.',
            condition: 'Like New',
            productCategory: 'FURNITURE_HOME_LIVING',
            images: [],
            pricePerDay: 15.0,
            postalCode: '109940',
            latitude: 1.2666,
            longitude: 103.7910,
            listingStatus: 'AVAILABLE',
            userId: alice.id,
        },
    });

    const listing41 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Electric Skateboard - Boosted Mini X',
            description: 'Boosted Mini X electric skateboard with extended range and powerful motor.',
            condition: 'Used',
            productCategory: 'SPORTS_EQUIPMENT',
            images: [],
            pricePerDay: 25.0,
            postalCode: '238859',
            latitude: 1.3033,
            longitude: 103.8304,
            listingStatus: 'LOOKING_FOR',
            userId: bob.id,
        },
    });
    
    const listing42 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Smartphone - iPhone 13 Pro Max',
            description: 'Apple iPhone 13 Pro Max with Super Retina XDR display and A15 Bionic chip.',
            condition: 'Excellent',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 45.0,
            postalCode: '038988',
            latitude: 1.2958,
            longitude: 103.8541,
            listingStatus: 'AVAILABLE',
            userId: charlie.id,
        },
    });
    
    const listing43 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Home Espresso Machine - Breville Barista Pro',
            description: 'Breville Barista Pro espresso machine for cafe-quality coffee at home.',
            condition: 'Like New',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 20.0,
            postalCode: '038988',
            latitude: 1.2931,
            longitude: 103.8530,
            listingStatus: 'AVAILABLE',
            userId: diana.id,
        },
    });

    const listing44 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Children\'s Playhouse',
            description: 'Colorful children\'s playhouse with slide and swing. Hours of fun for kids!',
            condition: 'Good',
            productCategory: 'FURNITURE_HOME_LIVING',
            images: [],
            pricePerDay: 18.0,
            postalCode: '819666',
            latitude: 1.2645,
            longitude: 103.8165,
            listingStatus: 'LOOKING_FOR',
            userId: eve.id,
        },
    });
    
    const listing45 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Camping Cookware Set',
            description: 'Compact camping cookware set for outdoor cooking adventures.',
            condition: 'Excellent',
            productCategory: 'SPORTS_EQUIPMENT',
            images: [],
            pricePerDay: 12.0,
            postalCode: '718910',
            latitude: 1.3804,
            longitude: 103.7452,
            listingStatus: 'AVAILABLE',
            userId: alice.id,
        },
    });
    
    const listing46 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Baby Stroller - UPPAbaby Vista V2',
            description: 'UPPAbaby Vista V2 baby stroller with multiple configurations and accessories.',
            condition: 'Like New',
            productCategory: 'OTHERS',
            images: [],
            pricePerDay: 15.0,
            postalCode: '569634',
            latitude: 1.3735,
            longitude: 103.8798,
            listingStatus: 'AVAILABLE',
            userId: bob.id,
        },
    });
    
    const listing47 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Home Theater System',
            description: 'Complete home theater system with surround sound speakers and receiver.',
            condition: 'Good',
            productCategory: 'AUDIO',
            images: [],
            pricePerDay: 40.0,
            postalCode: '437919',
            latitude: 1.314302,
            longitude: 103.893448,
            listingStatus: 'LOOKING_FOR',
            userId: charlie.id,
        },
    });
    
    const listing48 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Designer Men\'s Suit - Hugo Boss',
            description: 'Hugo Boss men\'s suit in classic tailored fit. Perfect for formal occasions.',
            condition: 'Excellent',
            productCategory: 'MEN_FASHION',
            images: [],
            pricePerDay: 50.0,
            postalCode: '469001',
            latitude: 1.3124,
            longitude: 103.9265,
            listingStatus: 'AVAILABLE',
            userId: diana.id,
        },
    });
    
    const listing49 = await prisma.listing.create({
        data: {
            listingType: 'BORROWER',
            itemName: 'Yoga Mat and Accessories',
            description: 'Complete yoga mat set with blocks, straps, and towels. Ideal for yoga enthusiasts.',
            condition: 'Like New',
            productCategory: 'SPORTS_EQUIPMENT',
            images: [],
            pricePerDay: 10.0,
            postalCode: '388410',
            latitude: 1.3144,
            longitude: 103.8832,
            listingStatus: 'LOOKING_FOR',
            userId: eve.id,
        },
    });
    
    const listing50 = await prisma.listing.create({
        data: {
            listingType: 'LENDER',
            itemName: 'Smart Doorbell - Ring Video Doorbell Pro 2',
            description: 'Ring Video Doorbell Pro 2 with advanced motion detection and 1080p video quality.',
            condition: 'Good',
            productCategory: 'ELECTRONICS_GADGETS',
            images: [],
            pricePerDay: 15.0,
            postalCode: '437930',
            latitude: 1.319938,
            longitude: 103.894122,
            listingStatus: 'AVAILABLE',
            userId: alice.id,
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
