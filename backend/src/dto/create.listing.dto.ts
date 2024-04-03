import { Prisma } from '@prisma/client';

class CreateListingDTO {

    data: Prisma.ListingCreateInput;

    constructor(data: any, latitude: number, longitude: number) {
        this.data = {
            listingType: data.listingType,
            itemName: data.itemName.trim(),
            description: data.description.trim(),
            condition: data.condition.trim(),
            productCategory: data.productCategory,
            pricePerDay: data.pricePerDay,
            depositAmount: data.depositAmount ?? null,
            postalCode: data.postalCode,
            latitude: latitude,
            longitude: longitude,
            listingStatus: data.listingStatus,
            user: {
                connect: {
                    id: data.userId,
                },
            },
        }
    }
}

export default CreateListingDTO;
