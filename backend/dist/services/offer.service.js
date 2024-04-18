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
exports.deleteOffer = exports.updateOffer = exports.getUserOffers = exports.getOfferById = exports.getOffers = exports.createOffer = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const client_1 = require("@prisma/client");
const library_1 = require("@prisma/client/runtime/library");
const error_utils_1 = require("../utils/error.utils");
const order_service_1 = require("./order.service");
const createOffer = (newOffer) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e, _f;
    try {
        const listing = yield prismaclient_utils_1.default.listing.findUnique({
            where: {
                id: (_a = newOffer.data.listing.connect) === null || _a === void 0 ? void 0 : _a.id,
            },
            include: {
                user: true,
            },
        });
        if (!listing || listing.listingStatus === client_1.ListingStatus.DELETED) {
            throw new error_utils_1.NotFoundError('Unable to create offer. Listing no longer exists.');
        }
        else if (listing.listingStatus === client_1.ListingStatus.ITEM_FOUND) {
            throw new error_utils_1.ConflictError('Unable to create offer. Item has already been found.');
        }
        const lender = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: (_b = newOffer.data.lender.connect) === null || _b === void 0 ? void 0 : _b.id,
            },
        });
        if (!lender) {
            throw new error_utils_1.NotFoundError('Unable to create offer. Lender\'s account does not exist.');
        }
        else if (lender.accountStatus !== client_1.AccountStatus.ACTIVE) {
            throw new error_utils_1.ConflictError('Unable to create offer. Lender is banned.');
        }
        const borrower = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: (_c = newOffer.data.borrower.connect) === null || _c === void 0 ? void 0 : _c.id,
            },
        });
        if (!borrower) {
            throw new error_utils_1.NotFoundError('Unable to create offer. Borrower\'s account does not exist.');
        }
        else if (borrower.accountStatus !== client_1.AccountStatus.ACTIVE) {
            throw new error_utils_1.ConflictError('');
        }
        else if (lender.id === borrower.id) {
            throw new error_utils_1.ConflictError('Unable to create offer. Lender and borrower cannot be the same user.');
        }
        if (newOffer.data.offererId !== lender.id && newOffer.data.offererId !== borrower.id) {
            throw new error_utils_1.ConflictError('Unable to create offer. Offerer is neither the lender nor borrower.');
        }
        else if (newOffer.data.offereeId !== lender.id && newOffer.data.offereeId !== borrower.id) {
            throw new error_utils_1.ConflictError('Unable to create offer. Offeree is neither the lender nor borrower.');
        }
        else if (newOffer.data.offererId === newOffer.data.offereeId) {
            throw new error_utils_1.ConflictError('Unable to create offer. Offerer and offeree cannot be the same user.');
        }
        const existingOffer = yield prismaclient_utils_1.default.offer.findFirst({
            where: {
                listingId: (_d = newOffer.data.listing.connect) === null || _d === void 0 ? void 0 : _d.id,
                borrowerId: (_e = newOffer.data.borrower.connect) === null || _e === void 0 ? void 0 : _e.id,
                offerStatus: client_1.OfferStatus.PENDING,
            },
        });
        if (existingOffer) {
            throw new error_utils_1.ConflictError('Unable to create offer. You still have a pending offer for this listing.');
        }
        const overlappingOrders = yield prismaclient_utils_1.default.order.findMany({
            where: {
                listingId: (_f = newOffer.data.listing.connect) === null || _f === void 0 ? void 0 : _f.id,
                orderStatus: {
                    in: [client_1.OrderStatus.CONFIRMED, client_1.OrderStatus.COLLECTED],
                },
                NOT: [
                    {
                        collectionDate: { lte: newOffer.data.startDate },
                    },
                    {
                        returnDate: { gte: newOffer.data.endDate },
                    },
                ],
            },
        });
        if (overlappingOrders.length > 0) {
            throw new error_utils_1.ConflictError('Unable to create offer. Listing is already booked during the selected dates.');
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
            throw new error_utils_1.NotFoundError(`Offer with ID ${offerId} does not exist.`);
        }
        return offer;
    }
    catch (error) {
        console.error(`Error fetching offer with ID ${offerId}:`, error);
        throw error;
    }
});
exports.getOfferById = getOfferById;
const getUserOffers = (userId, role) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            }
        });
        if (!user) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        let offers;
        if (role === 'lender') {
            offers = yield prismaclient_utils_1.default.offer.findMany({
                where: {
                    lenderId: userId,
                },
                include: {
                    listing: true,
                },
            });
        }
        else {
            offers = yield prismaclient_utils_1.default.offer.findMany({
                where: {
                    borrowerId: userId,
                },
                include: {
                    listing: true,
                },
            });
        }
        return offers;
    }
    catch (error) {
        console.error(`Error fetching ${role} offers for user with ID ${userId}:`, error);
        throw error;
    }
});
exports.getUserOffers = getUserOffers;
const updateOffer = (offerId, updatedOffer) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const existingOffer = yield prismaclient_utils_1.default.offer.findUnique({
            where: {
                id: offerId,
            }
        });
        if (!existingOffer) {
            throw new error_utils_1.NotFoundError(`Offer with ID ${offerId} does not exist.`);
        }
        else if (existingOffer.offerStatus !== client_1.OfferStatus.PENDING) {
            throw new error_utils_1.ConflictError(`Cannot update offer with status ${existingOffer.offerStatus}.`);
        }
        yield updatedOffer.validate();
        let offer;
        offer = yield prismaclient_utils_1.default.offer.update({
            where: {
                id: offerId
            },
            data: updatedOffer.data,
        });
        if (offer.offerStatus === client_1.OfferStatus.ACCEPTED) {
            yield (0, order_service_1.createOrder)(offerId);
            offer = yield prismaclient_utils_1.default.offer.findUnique({
                where: {
                    id: offerId,
                },
                include: {
                    listing: true,
                    order: true,
                },
            });
            if ((offer === null || offer === void 0 ? void 0 : offer.listing.listingStatus) === client_1.ListingStatus.LOOKING_FOR) {
                yield prismaclient_utils_1.default.listing.update({
                    where: {
                        id: offer.listingId,
                    },
                    data: {
                        listingStatus: client_1.ListingStatus.ITEM_FOUND,
                    },
                });
            }
        }
        return offer;
    }
    catch (error) {
        console.error(`Error updating offer with ID ${offerId}:`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new error_utils_1.NotFoundError(`Offer with ID ${offerId} does not exist.`);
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
            throw new error_utils_1.NotFoundError(`Offer with ID ${offerId} does not exist.`);
        }
        if (existingOffer.offerStatus !== client_1.OfferStatus.PENDING) {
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
