import { OfferStatus } from "@prisma/client";

class UpdateOfferDTO {

    offerStatus: OfferStatus;

    constructor(data: any) {
        this.offerStatus = data.offerStatus;
    }
}

export default UpdateOfferDTO;
