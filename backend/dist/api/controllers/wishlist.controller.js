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
const express_1 = __importDefault(require("express"));
const asyncwrapper_utils_1 = __importDefault(require("../../utils/asyncwrapper.utils"));
const wishlist_service_1 = require("../../services/wishlist.service");
const error_utils_1 = require("../../utils/error.utils");
const router = express_1.default.Router();
router.post('/wishlists', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.body.userId);
    const listingId = parseInt(req.body.listingId);
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
        else if (isNaN(listingId)) {
            throw new error_utils_1.BadRequestError('Invalid listing ID.');
        }
    }
    catch (error) {
        console.error('Error parsing user ID or listing ID:', error);
        throw error;
    }
    const wishlistItem = yield (0, wishlist_service_1.createWishlistItem)(userId, listingId);
    res.status(201).json({ wishlistItem });
})));
router.get('/users/:userId/wishlists', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
    }
    catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const wishlist = yield (0, wishlist_service_1.getWishlistByUserId)(userId);
    res.status(200).json({ wishlist });
})));
router.get('/wishlists/:userId/:listingId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
        else if (isNaN(listingId)) {
            throw new error_utils_1.BadRequestError('Invalid listing ID.');
        }
    }
    catch (error) {
        console.error('Error parsing user ID or listing ID:', error);
        throw error;
    }
    const wishlistItemId = yield (0, wishlist_service_1.getItemInWishlist)(userId, listingId);
    res.status(200).json({ wishlistItemId });
})));
router.delete('/wishlists/:wishlistItemId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const wishlistItemId = parseInt(req.params.wishlistItemId);
    try {
        if (isNaN(wishlistItemId)) {
            throw new error_utils_1.BadRequestError('Invalid wishlist item ID.');
        }
    }
    catch (error) {
        console.error('Error parsing wishlist item ID:', error);
        throw error;
    }
    yield (0, wishlist_service_1.deleteWishlistItem)(wishlistItemId);
    res.status(204).end();
})));
exports.default = router;
