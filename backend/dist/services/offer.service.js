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
exports.deleteOffer = exports.updateOffer = exports.getOfferById = exports.getOffers = exports.createOffer = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const library_1 = require("@prisma/client/runtime/library");
const error_utils_1 = require("../utils/error.utils");
const client_1 = require("@prisma/client");
const createOffer = (newOffer) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    try {
        const existingOffer = yield prismaclient_utils_1.default.offer.findFirst({
            where: {
                listingId: (_a = newOffer.data.listing.connect) === null || _a === void 0 ? void 0 : _a.id,
                borrowerId: (_b = newOffer.data.borrower.connect) === null || _b === void 0 ? void 0 : _b.id,
                offerStatus: 'PENDING',
            },
        });
        if (existingOffer) {
            throw new error_utils_1.ConflictError(`User already has a pending offer for the listing with ID ${(_c = newOffer.data.listing.connect) === null || _c === void 0 ? void 0 : _c.id}.`);
        }
        yield newOffer.validate();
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
        if (!offer) {
            throw new error_utils_1.NotFoundError(`Offer with ID ${offerId} not found.`);
        }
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
        yield updatedOffer.validate();
        const offer = yield prismaclient_utils_1.default.offer.update({
            where: { id: offerId },
            data: updatedOffer.data,
        });
        return offer;
    }
    catch (error) {
        console.error(`Error updating offer with ID ${offerId}:`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError) {
            if (error.code === 'P2025') {
                throw new error_utils_1.NotFoundError(`Offer with ID ${offerId} not found.`);
            }
        }
        throw error;
    }
});
exports.updateOffer = updateOffer;
const deleteOffer = (offerId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const existingOffer = yield prismaclient_utils_1.default.offer.findUnique({
            where: {
                id: offerId,
            }
        });
        if (!existingOffer) {
            throw new error_utils_1.NotFoundError(`Offer with ID ${offerId} not found.`);
        }
        if (existingOffer.offerStatus !== 'PENDING') {
            throw new error_utils_1.ConflictError(`Cannot delete offer with status ${existingOffer.offerStatus}.`);
        }
        const offer = yield prismaclient_utils_1.default.offer.update({
            where: {
                id: offerId
            },
            data: {
                offerStatus: client_1.OfferStatus.WITHDRAWN,
            },
        });
        return offer;
    }
    catch (error) {
        console.error(`Error deleting offer with ID ${offerId}:`, error);
        throw error;
    }
});
exports.deleteOffer = deleteOffer;
