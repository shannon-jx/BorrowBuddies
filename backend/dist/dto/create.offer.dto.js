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
const error_utils_1 = require("../utils/error.utils");
class CreateOfferDTO {
    constructor(data) {
        const startDate = new Date(data.startDate);
        const endDate = new Date(data.endDate);
        const rentalDuration = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 3600 * 24));
        const pricePerDay = parseInt(data.pricePerDay);
        const rentalPrice = rentalDuration * pricePerDay;
        this.data = {
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
            pricePerDay: pricePerDay,
            depositAmount: parseInt(data.depositAmount),
            rentalDuration: rentalDuration,
            rentalPrice: rentalPrice,
            listing: {
                connect: {
                    id: parseInt(data.listingId),
                },
            },
            lender: {
                connect: {
                    id: parseInt(data.lenderId),
                },
            },
            borrower: {
                connect: {
                    id: parseInt(data.borrowerId),
                },
            },
            offererId: parseInt(data.offererId),
            offereeId: parseInt(data.offereeId),
        };
    }
    validate() {
        return __awaiter(this, void 0, void 0, function* () {
            const schema = joi_1.default.object({
                startDate: joi_1.default.date().iso().required(),
                endDate: joi_1.default.date().iso().min(joi_1.default.ref('startDate')).required(),
                pricePerDay: joi_1.default.number().positive().required(),
                depositAmount: joi_1.default.number().positive().required(),
                rentalDuration: joi_1.default.number().positive().required(),
                rentalPrice: joi_1.default.number().positive().required(),
                listing: joi_1.default.object({
                    connect: joi_1.default.object({
                        id: joi_1.default.number().positive().required()
                    })
                }).required(),
                lender: joi_1.default.object({
                    connect: joi_1.default.object({
                        id: joi_1.default.number().positive().required()
                    })
                }).required(),
                borrower: joi_1.default.object({
                    connect: joi_1.default.object({
                        id: joi_1.default.number().positive().required()
                    })
                }).required(),
                offererId: joi_1.default.number().positive().required(),
                offereeId: joi_1.default.number().positive().required(),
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
exports.default = CreateOfferDTO;
