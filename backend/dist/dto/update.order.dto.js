"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UpdateOrderDTO {
    constructor(data) {
        var _a, _b;
        this.data = {
            orderStatus: data.orderStatus,
            collectionPhoto: (_a = data.collectionPhoto) !== null && _a !== void 0 ? _a : null,
            returnPhoto: (_b = data.returnPhoto) !== null && _b !== void 0 ? _b : null,
        };
    }
}
exports.default = UpdateOrderDTO;
