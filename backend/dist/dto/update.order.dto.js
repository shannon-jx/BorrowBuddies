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
class UpdateOrderDTO {
    constructor(data) {
        this.data = Object.assign(Object.assign(Object.assign({}, data.orderStatus && { orderStatus: data.orderStatus.toUpperCase() }), data.collectionPhoto && { collectionPhoto: data.collectionPhoto }), data.returnPhoto && { returnPhoto: data.returnPhoto });
    }
    validate() {
        return __awaiter(this, void 0, void 0, function* () {
            const schema = joi_1.default.object({
                orderStatus: joi_1.default.string().valid(...Object.values(client_1.OrderStatus)).required(),
                collectionPhoto: joi_1.default.string().uri().optional(),
                returnPhoto: joi_1.default.string().uri().optional(),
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
exports.default = UpdateOrderDTO;
