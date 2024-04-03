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
exports.deleteListing = exports.updateListing = exports.getListingById = exports.getAllBorrowerListings = exports.getAllLenderListings = exports.getListings = exports.createListing = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const client_1 = require("@prisma/client");
const createListing = (newListing) => __awaiter(void 0, void 0, void 0, function* () {
    try {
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
        return listing;
    }
    catch (error) {
        console.error(`Error fetching listing with ID ${listingId}:`, error);
        throw error;
    }
});
exports.getListingById = getListingById;
const updateListing = (listingId, updatedListing) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const listing = yield prismaclient_utils_1.default.listing.update({
            where: { id: listingId },
            data: updatedListing.data,
        });
        return listing;
    }
    catch (error) {
        console.error(`Error updating listing with ID ${listingId}:`, error);
        throw error;
    }
});
exports.updateListing = updateListing;
const deleteListing = (listingId) => __awaiter(void 0, void 0, void 0, function* () {
    yield prismaclient_utils_1.default.listing.delete({
        where: {
            id: listingId,
        },
    });
});
exports.deleteListing = deleteListing;
