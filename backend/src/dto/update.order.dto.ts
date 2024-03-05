import { Prisma } from "@prisma/client";

class UpdateOrderDTO {

    data: Prisma.OrderUpdateInput;

    constructor(data: any) {
        this.data = {
            orderStatus: data.orderStatus,
            collectionPhoto: data.collectionPhoto ?? null,
            returnPhoto: data.returnPhoto ?? null,
        };
    }
}

export default UpdateOrderDTO;
