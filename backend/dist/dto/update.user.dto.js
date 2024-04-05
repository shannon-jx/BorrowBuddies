"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const client_1 = require("@prisma/client");
const error_utils_1 = require("../utils/error.utils");
class UpdateUserDTO {
    constructor(data) {
        this.data = Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, data.firstName && { firstName: data.firstName.trim() }), data.lastName && { lastName: data.lastName.trim() }), data.gender && { gender: data.gender }), data.contactNumber && { contactNumber: data.contactNumber.trim() }), data.birthday && { birthday: data.birthday }), data.accountStatus && { accountStatus: data.accountStatus });
    }
    validate() {
        return __awaiter(this, void 0, void 0, function* () {
            const schema = joi_1.default.object({
                firstName: joi_1.default.string().optional(),
                lastName: joi_1.default.string().optional(),
                gender: joi_1.default.string().valid(...Object.values(client_1.Gender)).optional(),
                contactNumber: joi_1.default.string().optional(),
                birthday: joi_1.default.date().iso().optional(),
                accountStatus: joi_1.default.string().valid(client_1.AccountStatus.ACTIVE, client_1.AccountStatus.BANNED).optional(),
            });
            try {
                yield schema.validateAsync(this.data, { abortEarly: false });
            }
            catch (error) {
                throw new error_utils_1.ValidationError("Validation failed", error.details.map(detail => detail.message));
            }
        });
    }
}
exports.default = UpdateUserDTO;
