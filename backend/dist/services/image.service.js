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
exports.deleteListingImagesByListingId = exports.deleteListingImages = exports.getListingImagesByListingId = exports.getListingImages = exports.createListingImage = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const library_1 = require("@prisma/client/runtime/library");
const error_utils_1 = require("../utils/error.utils");
const createListingImage = (listingId, imageName) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const listing = yield prismaclient_utils_1.default.listing.update({
            where: {
                id: listingId,
            },
            data: {
                images: {
                    push: imageName,
                }
            },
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
exports.createListingImage = createListingImage;
const getListingImages = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const listings = yield prismaclient_utils_1.default.listing.findMany({
            select: {
                images: true,
            },
        });
        return listings.flatMap((listing) => listing.images);
    }
    catch (error) {
        console.error('Error retrieving images:', error);
        throw error;
    }
});
exports.getListingImages = getListingImages;
const getListingImagesByListingId = (listingId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const listing = yield prismaclient_utils_1.default.listing.findUnique({
            where: {
                id: listingId,
            },
            select: {
                images: true,
            },
        });
        if (!listing) {
            throw new error_utils_1.NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        return listing.images;
    }
    catch (error) {
        console.error(`Error retrieving images for listing with ID ${listingId}:`, error);
        throw error;
    }
});
exports.getListingImagesByListingId = getListingImagesByListingId;
const deleteListingImages = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield prismaclient_utils_1.default.listing.updateMany({
            data: {
                images: {
                    set: [],
                },
            },
        });
    }
    catch (error) {
        console.error('Error deleting images:', error);
        throw error;
    }
});
exports.deleteListingImages = deleteListingImages;
const deleteListingImagesByListingId = (listingId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield prismaclient_utils_1.default.listing.update({
            where: {
                id: listingId,
            },
            data: {
                images: {
                    set: [],
                },
            },
        });
    }
    catch (error) {
        console.error(`Error deleting images for listing with ID ${listingId}:`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new error_utils_1.NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        throw error;
    }
});
exports.deleteListingImagesByListingId = deleteListingImagesByListingId;
