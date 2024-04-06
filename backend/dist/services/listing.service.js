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
exports.deleteListing = exports.updateListing = exports.getUserListingsByListingStatus = exports.getListingsByUserId = exports.getListingById = exports.getAllBorrowerListings = exports.getAllLenderListings = exports.getListings = exports.createListing = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const client_1 = require("@prisma/client");
const library_1 = require("@prisma/client/runtime/library");
const error_utils_1 = require("../utils/error.utils");
const createListing = (newListing) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d;
    try {
        const user = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: (_a = newListing.data.user.connect) === null || _a === void 0 ? void 0 : _a.id,
            },
        });
        if (!user) {
            throw new error_utils_1.NotFoundError(`User with ID ${(_b = newListing.data.user.connect) === null || _b === void 0 ? void 0 : _b.id} does not exist.`);
        }
        else if (user.accountStatus !== client_1.AccountStatus.ACTIVE) {
            throw new error_utils_1.ConflictError(`User with ID ${(_c = newListing.data.user.connect) === null || _c === void 0 ? void 0 : _c.id} is banned.`);
        }
        const existingListing = yield prismaclient_utils_1.default.listing.findFirst({
            where: {
                itemName: newListing.data.itemName,
                listingType: newListing.data.listingType,
                userId: (_d = newListing.data.user.connect) === null || _d === void 0 ? void 0 : _d.id,
            },
        });
        if (existingListing) {
            throw new error_utils_1.ConflictError(`User already has a listing for the item "${newListing.data.itemName}" with the type "${newListing.data.listingType}".`);
        }
        yield newListing.validate();
        const listing = yield prismaclient_utils_1.default.listing.create({
            data: newListing.data,
        });
        return listing;
    }
    catch (error) {
        console.error('Error creating listing:', error);
        throw error;
    }
});
exports.createListing = createListing;
const getListings = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const listings = yield prismaclient_utils_1.default.listing.findMany({
            include: {
                user: true,
            },
        });
        return listings;
    }
    catch (error) {
        console.error('Error fetching listings:', error);
        throw error;
    }
});
exports.getListings = getListings;
const getAllLenderListings = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const listings = yield prismaclient_utils_1.default.listing.findMany({
            where: {
                listingType: client_1.ListingType.LENDER,
            },
            include: {
                user: true,
            },
        });
        return listings;
    }
    catch (error) {
        console.error('Error fetching lender listings:', error);
        throw error;
    }
});
exports.getAllLenderListings = getAllLenderListings;
const getAllBorrowerListings = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const listings = yield prismaclient_utils_1.default.listing.findMany({
            where: {
                listingType: client_1.ListingType.BORROWER,
            },
            include: {
                user: true,
            },
        });
        return listings;
    }
    catch (error) {
        console.error('Error fetching borrower listings:', error);
        throw error;
    }
});
exports.getAllBorrowerListings = getAllBorrowerListings;
const getListingById = (listingId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const listing = yield prismaclient_utils_1.default.listing.findUnique({
            where: {
                id: listingId,
            },
            include: {
                user: true,
            },
        });
        if (!listing) {
            throw new error_utils_1.NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        return listing;
    }
    catch (error) {
        console.error(`Error fetching listing with ID ${listingId}:`, error);
        throw error;
    }
});
exports.getListingById = getListingById;
const getListingsByUserId = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userExists = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!userExists) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        const listings = yield prismaclient_utils_1.default.listing.findMany({
            where: {
                userId: userId,
            },
        });
        return listings;
    }
    catch (error) {
        console.error(`Error fetching listings with User ID ${userId}:`, error);
        throw error;
    }
});
exports.getListingsByUserId = getListingsByUserId;
const getUserListingsByListingStatus = (userId, listingStatus) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userExists = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!userExists) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        const listings = yield prismaclient_utils_1.default.listing.findMany({
            where: {
                userId: userId,
                listingStatus: listingStatus,
            },
        });
        return listings;
    }
    catch (error) {
        console.error(`Error fetching listings with User ID ${userId} and Listing Status ${listingStatus}:`, error);
        throw error;
    }
});
exports.getUserListingsByListingStatus = getUserListingsByListingStatus;
const updateListing = (listingId, updatedListing) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield updatedListing.validate();
        const listing = yield prismaclient_utils_1.default.listing.update({
            where: {
                id: listingId
            },
            data: updatedListing.data,
        });
        return listing;
    }
    catch (error) {
        console.error(`Error updating listing with ID ${listingId}:`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new error_utils_1.NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        throw error;
    }
});
exports.updateListing = updateListing;
const deleteListing = (listingId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const existingListing = yield prismaclient_utils_1.default.listing.findUnique({
            where: {
                id: listingId,
            },
            include: {
                offers: true,
            },
        });
        if (!existingListing) {
            throw new error_utils_1.NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        if (existingListing.listingStatus === client_1.ListingStatus.ITEM_FOUND) {
            throw new error_utils_1.ConflictError('Listing cannot be deleted because the item has been found.');
        }
        const activeOffers = existingListing.offers.filter(offer => offer.offerStatus === client_1.OfferStatus.PENDING);
        if (activeOffers.length > 0) {
            throw new error_utils_1.ConflictError('Listing cannot be deleted because there are pending offers.');
        }
        const listing = yield prismaclient_utils_1.default.listing.update({
            where: {
                id: listingId,
            },
            data: {
                listingStatus: client_1.ListingStatus.DELETED,
            },
        });
        return listing;
    }
    catch (error) {
        console.error(`Error deleting listing with ID ${listingId}:`, error);
        throw error;
    }
});
exports.deleteListing = deleteListing;
