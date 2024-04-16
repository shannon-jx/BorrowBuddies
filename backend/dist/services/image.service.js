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
exports.deleteReturnOrderImagesByOrderId = exports.deleteReturnOrderImages = exports.getReturnOrderImagesByOrderId = exports.getReturnOrderImages = exports.createReturnOrderImage = exports.deleteCollectionOrderImagesByOrderId = exports.deleteCollectionOrderImages = exports.getCollectionOrderImagesByOrderId = exports.getCollectionOrderImages = exports.createCollectionOrderImage = exports.deleteListingImagesByListingId = exports.deleteListingImages = exports.getListingImagesByListingId = exports.getListingImages = exports.createListingImage = exports.deleteUserImageByUserId = exports.deleteUserImages = exports.getUserImageByUserId = exports.getUserImages = exports.createUserImage = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const library_1 = require("@prisma/client/runtime/library");
const error_utils_1 = require("../utils/error.utils");
const createUserImage = (userId, imageName) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaclient_utils_1.default.user.update({
            where: {
                id: userId,
            },
            data: {
                profilePicture: imageName,
            },
        });
        return user;
    }
    catch (error) {
        console.error(`Error updating user with ID ${userId}:`, error);
        throw error;
    }
});
exports.createUserImage = createUserImage;
const getUserImages = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield prismaclient_utils_1.default.user.findMany({
            select: {
                profilePicture: true,
            },
        });
        return users.flatMap((user) => user.profilePicture);
    }
    catch (error) {
        console.error('Error retrieving images:', error);
        throw error;
    }
});
exports.getUserImages = getUserImages;
const getUserImageByUserId = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            },
            select: {
                profilePicture: true,
            },
        });
        if (!user) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        return user.profilePicture;
    }
    catch (error) {
        console.error(`Error retrieving image for user with ID ${userId}:`, error);
        throw error;
    }
});
exports.getUserImageByUserId = getUserImageByUserId;
const deleteUserImages = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield prismaclient_utils_1.default.user.updateMany({
            data: {
                profilePicture: null,
            },
        });
    }
    catch (error) {
        console.error('Error deleting images:', error);
        throw error;
    }
});
exports.deleteUserImages = deleteUserImages;
const deleteUserImageByUserId = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield prismaclient_utils_1.default.user.update({
            where: {
                id: userId,
            },
            data: {
                profilePicture: null,
            },
        });
    }
    catch (error) {
        console.error(`Error deleting image for user with ID ${userId}:`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        throw error;
    }
});
exports.deleteUserImageByUserId = deleteUserImageByUserId;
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
const createCollectionOrderImage = (orderId, imageName) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const order = yield prismaclient_utils_1.default.order.update({
            where: {
                id: orderId,
            },
            data: {
                collectionImages: {
                    push: imageName,
                },
            },
        });
        return order;
    }
    catch (error) {
        console.error(`Error updating order with ID ${orderId}:`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new error_utils_1.NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        throw error;
    }
});
exports.createCollectionOrderImage = createCollectionOrderImage;
const getCollectionOrderImages = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orders = yield prismaclient_utils_1.default.order.findMany({
            select: {
                collectionImages: true,
            },
        });
        return orders.flatMap((order) => order.collectionImages);
    }
    catch (error) {
        console.error('Error retrieving images:', error);
        throw error;
    }
});
exports.getCollectionOrderImages = getCollectionOrderImages;
const getCollectionOrderImagesByOrderId = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const order = yield prismaclient_utils_1.default.order.findUnique({
            where: {
                id: orderId,
            },
            select: {
                collectionImages: true,
            },
        });
        if (!order) {
            throw new error_utils_1.NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        return order.collectionImages;
    }
    catch (error) {
        console.error(`Error retrieving images for order with ID ${orderId}:`, error);
        throw error;
    }
});
exports.getCollectionOrderImagesByOrderId = getCollectionOrderImagesByOrderId;
const deleteCollectionOrderImages = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield prismaclient_utils_1.default.order.updateMany({
            data: {
                collectionImages: {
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
exports.deleteCollectionOrderImages = deleteCollectionOrderImages;
const deleteCollectionOrderImagesByOrderId = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield prismaclient_utils_1.default.order.update({
            where: {
                id: orderId,
            },
            data: {
                collectionImages: {
                    set: [],
                },
            },
        });
    }
    catch (error) {
        console.error(`Error deleting images for order with ID ${orderId}:`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new error_utils_1.NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        throw error;
    }
});
exports.deleteCollectionOrderImagesByOrderId = deleteCollectionOrderImagesByOrderId;
const createReturnOrderImage = (orderId, imageName) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const order = yield prismaclient_utils_1.default.order.update({
            where: {
                id: orderId,
            },
            data: {
                returnImages: {
                    push: imageName,
                },
            },
        });
        return order;
    }
    catch (error) {
        console.error(`Error updating order with ID ${orderId}:`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new error_utils_1.NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        throw error;
    }
});
exports.createReturnOrderImage = createReturnOrderImage;
const getReturnOrderImages = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orders = yield prismaclient_utils_1.default.order.findMany({
            select: {
                returnImages: true,
            },
        });
        return orders.flatMap((order) => order.returnImages);
    }
    catch (error) {
        console.error('Error retrieving images:', error);
        throw error;
    }
});
exports.getReturnOrderImages = getReturnOrderImages;
const getReturnOrderImagesByOrderId = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const order = yield prismaclient_utils_1.default.order.findUnique({
            where: {
                id: orderId,
            },
            select: {
                returnImages: true,
            },
        });
        if (!order) {
            throw new error_utils_1.NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        return order.returnImages;
    }
    catch (error) {
        console.error(`Error retrieving images for order with ID ${orderId}:`, error);
        throw error;
    }
});
exports.getReturnOrderImagesByOrderId = getReturnOrderImagesByOrderId;
const deleteReturnOrderImages = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield prismaclient_utils_1.default.order.updateMany({
            data: {
                returnImages: {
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
exports.deleteReturnOrderImages = deleteReturnOrderImages;
const deleteReturnOrderImagesByOrderId = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield prismaclient_utils_1.default.order.update({
            where: {
                id: orderId,
            },
            data: {
                returnImages: {
                    set: [],
                },
            },
        });
    }
    catch (error) {
        console.error(`Error deleting images for order with ID ${orderId}:`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new error_utils_1.NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        throw error;
    }
});
exports.deleteReturnOrderImagesByOrderId = deleteReturnOrderImagesByOrderId;
