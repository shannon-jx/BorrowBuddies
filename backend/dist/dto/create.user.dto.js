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
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const joi_1 = __importDefault(require("joi"));
const client_1 = require("@prisma/client");
const error_utils_1 = require("../utils/error.utils");
class CreateUserDTO {
    constructor(data) {
        this.data = {
            username: data.username.trim(),
            email: data.email.trim(),
            password: data.password.trim(),
            firstName: data.firstName.trim(),
            lastName: data.lastName.trim(),
            gender: data.gender,
            contactNumber: data.contactNumber.trim(),
            birthday: data.birthday,
        };
    }
    validate() {
        return __awaiter(this, void 0, void 0, function* () {
            const schema = joi_1.default.object({
                username: joi_1.default.string().alphanum().min(3).max(30).required(),
                email: joi_1.default.string().email().required(),
                password: joi_1.default.string().min(6).required(),
                firstName: joi_1.default.string().required(),
                lastName: joi_1.default.string().required(),
                gender: joi_1.default.string().valid(...Object.values(client_1.Gender)).required(),
                contactNumber: joi_1.default.string().required(),
                birthday: joi_1.default.date().iso().required()
            });
            try {
                yield schema.validateAsync(this.data, { abortEarly: false });
            }
            catch (error) {
                throw new error_utils_1.ValidationError("Validation failed", error.details.map(detail => detail.message));
            }
        });
    }
    hashPassword() {
        return __awaiter(this, void 0, void 0, function* () {
            this.data.password = yield bcryptjs_1.default.hash(this.data.password, 10);
        });
    }
}
exports.default = CreateUserDTO;
