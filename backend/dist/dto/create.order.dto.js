"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CreateOrderDTO {
    constructor(data) {
        var _a, _b;
        this.data = {
            orderStatus: data.orderStatus,
            collectionPhoto: (_a = data.collectionPhoto) !== null && _a !== void 0 ? _a : null,
            returnPhoto: (_b = data.returnPhoto) !== null && _b !== void 0 ? _b : null,
            listing: {
                connect: {
                    id: data.listingId,
                },
            },
            offer: {
                connect: {
                    id: data.offerId,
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
exports.default = CreateOrderDTO;
