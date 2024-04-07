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
const review_service_1 = require("../../services/review.service");
const error_utils_1 = require("../../utils/error.utils");
const router = express_1.default.Router();
router.post('/reviews', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const review = yield (0, review_service_1.createReview)(req.body);
    res.status(201).json({ review });
})));
router.get('/reviews', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const reviews = yield (0, review_service_1.getReviews)();
    res.status(200).json({ reviews });
})));
router.get('/reviews/:reviewId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const reviewId = parseInt(req.params.reviewId);
    try {
        if (isNaN(reviewId)) {
            throw new error_utils_1.BadRequestError('Invalid review ID.');
        }
    }
    catch (error) {
        console.error('Error parsing review ID:', error);
        throw error;
    }
    const review = yield (0, review_service_1.getReviewById)(reviewId);
    res.status(200).json({ review });
})));
router.get('/users/:userId/reviews/reviewee', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const reviews = yield (0, review_service_1.getUserReviews)(userId, 'reviewee');
    res.status(200).json({ reviews });
})));
router.get('/users/:userId/reviews/reviewee', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const reviews = yield (0, review_service_1.getUserReviews)(userId, 'reviewee');
    res.status(200).json({ reviews });
})));
router.get('/users/:userId/reviews/reviewer', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const reviews = yield (0, review_service_1.getUserReviews)(userId, 'reviewer');
    res.status(200).json({ reviews });
})));
exports.default = router;
