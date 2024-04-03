"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CreateListingDTO {
    constructor(data, latitude, longitude) {
        var _a;
        this.data = {
            listingType: data.listingType,
            itemName: data.itemName.trim(),
            description: data.description.trim(),
            condition: data.condition.trim(),
            productCategory: data.productCategory,
            pricePerDay: data.pricePerDay,
            depositAmount: (_a = data.depositAmount) !== null && _a !== void 0 ? _a : null,
            postalCode: data.postalCode,
            latitude: latitude,
            longitude: longitude,
            listingStatus: data.listingStatus,
            user: {
                connect: {
                    id: data.userId,
                },
            },
        };
    }
}
exports.default = CreateListingDTO;
