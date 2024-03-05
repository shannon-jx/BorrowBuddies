import { Prisma } from "@prisma/client";

class CreateOrderDTO {

    data: Prisma.OrderCreateInput;

    constructor(data: any) {
        this.data = {
            orderStatus: data.orderStatus,
            collectionPhoto: data.collectionPhoto ?? null,
            returnPhoto: data.returnPhoto ?? null,
            listing : {
                connect: {
                    id: data.listingId,
                },
            },
            offer: {
                connect: {
                    id: data.offerId,
                },
            },
        }
    }
}

export default CreateOrderDTO;
