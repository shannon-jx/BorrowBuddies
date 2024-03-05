import { Prisma } from "@prisma/client";

class CreateOfferDTO {

    data: Prisma.OfferCreateInput;

    constructor(data: any) {
        this.data = {
            startDate: data.startDate,
            endDate: data.endDate,
            pricePerDay: data.pricePerDay,
            depositAmount: data.depositAmount,
            offerStatus: data.offerStatus,
            listing: {
                connect: {
                    id: data.listingId,
                },
            },
            lender: {
                connect: {
                    id: data.lenderId,
                },
            },
            borrower: {
                connect: {
                    id: data.borrowerId,
                },
            },
        }
    }
}

export default CreateOfferDTO;
