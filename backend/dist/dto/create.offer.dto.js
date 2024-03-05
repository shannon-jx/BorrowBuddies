"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CreateOfferDTO {
    constructor(data) {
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
        };
    }
}
exports.default = CreateOfferDTO;
