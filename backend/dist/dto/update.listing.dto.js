"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UpdateListingDTO {
    constructor(data) {
        var _a, _b, _c;
        this.data = {
            listingType: data.listingType,
            itemName: (_a = data.itemName) === null || _a === void 0 ? void 0 : _a.trim(),
            description: (_b = data.description) === null || _b === void 0 ? void 0 : _b.trim(),
            condition: (_c = data.condition) === null || _c === void 0 ? void 0 : _c.trim(),
            productCategory: data.productCategory,
            pricePerDay: data.pricePerDay,
            depositAmount: data.depositAmount,
            postalCode: data.postalCode,
            listingStatus: data.listingStatus,
        };
    }
}
exports.default = UpdateListingDTO;
