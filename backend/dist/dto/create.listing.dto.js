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
class CreateListingDTO {
    constructor(data, latitude, longitude) {
        this.data = {
            listingType: data.listingType.toUpperCase(),
            itemName: data.itemName.trim(),
            description: data.description.trim(),
            condition: data.condition.trim().toUpperCase(),
            productCategory: data.productCategory.toUpperCase(),
            pricePerDay: data.pricePerDay,
            depositAmount: data.depositAmount,
            postalCode: data.postalCode,
            latitude: latitude,
            longitude: longitude,
            listingStatus: data.listingStatus.toUpperCase(),
            user: {
                connect: {
                    id: data.userId,
                },
            },
        };
    }
    validate() {
        return __awaiter(this, void 0, void 0, function* () {
            const schema = joi_1.default.object({
                listingType: joi_1.default.string().valid('LENDER', 'BORROWER').required(),
                itemName: joi_1.default.string().min(1).required(),
                description: joi_1.default.string().min(1).required(),
                condition: joi_1.default.string().valid('NEW', 'USED').required(),
                productCategory: joi_1.default.string().valid('ELECTRONICS_GADGETS', 'WOMEN_FASHION', 'MEN_FASHION', 'LUXURY', 'AUDIO', 'VIDEO_GAMING', 'FURNITURE_HOME_LIVING', 'SPORTS_EQUIPMENT', 'PET_SUPPLIES', 'OTHERS').required(),
                pricePerDay: joi_1.default.number().positive().required(),
                depositAmount: joi_1.default.number().positive().allow(null),
                postalCode: joi_1.default.string().min(1).required(),
                latitude: joi_1.default.number().min(-90).max(90).required(),
                longitude: joi_1.default.number().min(-180).max(180).required(),
                listingStatus: joi_1.default.string().valid('AVAILABLE', 'ON_LOAN', 'LOOKING_FOR', 'ITEM_FOUND', 'EXPIRED', 'HIDDEN').required(),
                user: joi_1.default.object({
                    connect: joi_1.default.object({
                        id: joi_1.default.number().positive().required()
                    })
                }).required(),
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
exports.default = CreateListingDTO;
