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
const client_1 = require("@prisma/client");
const create_user_dto_1 = __importDefault(require("../../dto/create.user.dto"));
const update_user_dto_1 = __importDefault(require("../../dto/update.user.dto"));
const user_service_1 = require("../../services/user.service");
const error_utils_1 = require("../../utils/error.utils");
const router = express_1.default.Router();
router.post('/users', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const createUserDTO = new create_user_dto_1.default(req.body);
    const user = yield (0, user_service_1.createUser)(createUserDTO);
    res.status(201).json({ user });
})));
router.get('/users', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const users = yield (0, user_service_1.getUsers)();
    res.status(200).json({ users });
})));
router.get('/users/:userId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const user = yield (0, user_service_1.getUserById)(userId);
    res.status(200).json({ user });
})));
router.put('/users/:userId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const updateUserDTO = new update_user_dto_1.default(req.body);
    const updatedUser = yield (0, user_service_1.updateUser)(userId, updateUserDTO);
    res.status(200).json({ user: updatedUser });
})));
router.delete('/users/:userId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const deletedUser = yield (0, user_service_1.deleteUser)(userId);
    res.status(200).json({ user: deletedUser });
})));
router.get('/users/:userId/listings', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const listings = yield (0, user_service_1.getListingsByUserId)(userId);
    res.status(200).json({ listings });
})));
router.get('/users/:userId/listings/:listingStatus', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    const listingStatus = req.params.listingStatus.toUpperCase();
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
        else if (!Object.values(client_1.ListingStatus).includes(listingStatus)) {
            throw new error_utils_1.BadRequestError('Invalid listing status. Listing status must be one of [AVAILABLE, ON_LOAN, LOOKING_FOR, ITEM_FOUND, EXPIRED, HIDDEN]');
        }
    }
    catch (error) {
        console.error('Error parsing user ID or listing status:', error);
        throw error;
    }
    const listings = yield (0, user_service_1.getUserListingsByListingStatus)(userId, listingStatus);
    res.status(200).json({ listings });
})));
router.get('/users/:revieweeId/reviews', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const revieweeId = parseInt(req.params.revieweeId);
    try {
        if (isNaN(revieweeId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
    }
    catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const reviews = yield (0, user_service_1.getReviewsByRevieweeId)(revieweeId);
    res.status(200).json({ reviews });
})));
exports.default = router;
