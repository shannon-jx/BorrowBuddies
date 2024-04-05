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
class UpdateListingDTO {
    constructor(data, latitude, longitude) {
        this.data = Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, data.itemName && { itemName: data.itemName.trim() }), data.description && { description: data.description.trim() }), data.condition && { condition: data.condition.trim().toUpperCase() }), data.productCategory && { productCategory: data.productCategory.toUpperCase() }), data.pricePerDay && { pricePerDay: data.pricePerDay }), data.depositAmount && { depositAmount: data.depositAmount }), data.postalCode && { postalCode: data.postalCode }), data.latitude && { latitude }), data.longitude && { longitude }), data.listingStatus && { listingStatus: data.listingStatus.toUpperCase() });
    }
    validate() {
        return __awaiter(this, void 0, void 0, function* () {
            const schema = joi_1.default.object({
                itemName: joi_1.default.string().min(1).optional(),
                description: joi_1.default.string().min(1).optional(),
                condition: joi_1.default.string().valid('NEW', 'USED').optional(),
                productCategory: joi_1.default.string().valid('ELECTRONICS_GADGETS', 'WOMEN_FASHION', 'MEN_FASHION', 'LUXURY', 'AUDIO', 'VIDEO_GAMING', 'FURNITURE_HOME_LIVING', 'SPORTS_EQUIPMENT', 'PET_SUPPLIES', 'OTHERS').optional(),
                pricePerDay: joi_1.default.number().positive().optional(),
                depositAmount: joi_1.default.number().positive().allow(null),
                postalCode: joi_1.default.string().min(1).optional(),
                latitude: joi_1.default.number().min(-90).max(90).optional(),
                longitude: joi_1.default.number().min(-180).max(180).optional(),
                listingStatus: joi_1.default.string().valid('AVAILABLE', 'ON_LOAN', 'LOOKING_FOR', 'ITEM_FOUND', 'EXPIRED', 'HIDDEN').optional(),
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
exports.default = UpdateListingDTO;
