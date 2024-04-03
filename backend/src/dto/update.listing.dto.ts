import { Prisma } from '@prisma/client';

class UpdateListingDTO {

    data: Prisma.ListingUpdateInput;

    constructor(data: any) {
        this.data = {
            listingType: data.listingType,
            itemName: data.itemName?.trim(),
            description: data.description?.trim(),
            condition: data.condition?.trim(),
            productCategory: data.productCategory,
            pricePerDay: data.pricePerDay,
            depositAmount: data.depositAmount,
            postalCode: data.postalCode,
            listingStatus: data.listingStatus,
        };
    }
}

export default UpdateListingDTO;
