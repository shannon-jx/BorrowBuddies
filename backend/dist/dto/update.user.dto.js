"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UpdateUserDTO {
    constructor(data) {
        var _a, _b, _c;
        this.data = {
            firstName: (_a = data.firstName) === null || _a === void 0 ? void 0 : _a.trim(),
            lastName: (_b = data.lastName) === null || _b === void 0 ? void 0 : _b.trim(),
            gender: data.gender,
            contactNumber: (_c = data.contactNumber) === null || _c === void 0 ? void 0 : _c.trim(),
            birthday: data.birthday,
        };
    }
}
exports.default = UpdateUserDTO;
