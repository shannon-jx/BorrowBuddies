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
exports.deleteWishlistItem = exports.getItemInWishlist = exports.getWishlistByUserId = exports.createWishlistItem = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const client_1 = require("@prisma/client");
const library_1 = require("@prisma/client/runtime/library");
const error_utils_1 = require("../utils/error.utils");
const createWishlistItem = (userId, listingId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        else if (user.accountStatus !== client_1.AccountStatus.ACTIVE) {
            throw new error_utils_1.ConflictError(`User with ID ${userId} is banned.`);
        }
        const listing = yield prismaclient_utils_1.default.listing.findUnique({
            where: {
                id: listingId,
            },
        });
        if (!listing) {
            throw new error_utils_1.NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        const wishlistItem = yield prismaclient_utils_1.default.wishlistItem.create({
            data: {
                user: {
                    connect: {
                        id: userId,
                    },
                },
                listing: {
                    connect: {
                        id: listingId,
                    },
                },
            },
            include: {
                listing: true,
            },
        });
        return wishlistItem;
    }
    catch (error) {
        console.error('Error creating wishlist item:', error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2002') {
            throw new error_utils_1.ConflictError('User already has the listing in their wishlist.');
        }
        throw error;
    }
});
exports.createWishlistItem = createWishlistItem;
const getWishlistByUserId = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        const wishlist = yield prismaclient_utils_1.default.wishlistItem.findMany({
            where: {
                userId,
            },
            include: {
                listing: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                username: true,
                            },
                        },
                    }
                }
            },
        });
        return wishlist;
    }
    catch (error) {
        console.error(`Error fetching wishlist items for user with ID ${userId}:`, error);
        throw error;
    }
});
exports.getWishlistByUserId = getWishlistByUserId;
const getItemInWishlist = (userId, listingId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        const listing = yield prismaclient_utils_1.default.listing.findUnique({
            where: {
                id: listingId,
            },
        });
        if (!listing) {
            throw new error_utils_1.NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        const wishlistItem = yield prismaclient_utils_1.default.wishlistItem.findFirst({
            where: {
                userId,
                listingId,
            },
        });
        return wishlistItem !== null ? wishlistItem.id : -1;
    }
    catch (error) {
        console.error(`Error fetching wishlist item for user with ID ${userId} and listing with ID ${listingId}:`, error);
        throw error;
    }
});
exports.getItemInWishlist = getItemInWishlist;
const deleteWishlistItem = (wishlistItemId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const wishlistItem = yield prismaclient_utils_1.default.wishlistItem.findUnique({
            where: {
                id: wishlistItemId,
            },
        });
        if (!wishlistItem) {
            throw new error_utils_1.NotFoundError(`Wishlist item with ID ${wishlistItemId} does not exist.`);
        }
        yield prismaclient_utils_1.default.wishlistItem.delete({
            where: {
                id: wishlistItemId,
            },
        });
        return wishlistItem;
    }
    catch (error) {
        console.error(`Error deleting wishlist item with ID ${wishlistItemId}:`, error);
        throw error;
    }
});
exports.deleteWishlistItem = deleteWishlistItem;
