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
exports.updateOffer = exports.getOfferById = exports.getOffers = exports.createOffer = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const createOffer = (newOffer) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const offer = yield prismaclient_utils_1.default.offer.create({
            data: newOffer.data,
        });
        return offer;
    }
    catch (error) {
        console.error('Error creating offer:', error);
        throw error;
    }
});
exports.createOffer = createOffer;
const getOffers = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const offers = yield prismaclient_utils_1.default.offer.findMany();
        return offers;
    }
    catch (error) {
        console.error('Error fetching offers:', error);
        throw error;
    }
});
exports.getOffers = getOffers;
const getOfferById = (offerId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const offer = yield prismaclient_utils_1.default.offer.findUnique({
            where: {
                id: offerId,
            }
        });
        return offer;
    }
    catch (error) {
        console.error(`Error fetching offer with ID ${offerId}:`, error);
        throw error;
    }
});
exports.getOfferById = getOfferById;
const updateOffer = (offerId, updatedOffer) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const offer = yield prismaclient_utils_1.default.offer.update({
            where: { id: offerId },
            data: {
                offerStatus: updatedOffer.offerStatus,
            },
        });
        return offer;
    }
    catch (error) {
        console.error(`Error updating offer with ID ${offerId}:`, error);
        throw error;
    }
});
exports.updateOffer = updateOffer;
