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
exports.getUserReviews = exports.getReviewById = exports.getReviews = exports.createReview = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const client_1 = require("@prisma/client");
const library_1 = require("@prisma/client/runtime/library");
const create_review_dto_1 = __importDefault(require("../dto/create.review.dto"));
const error_utils_1 = require("../utils/error.utils");
const createReview = (data) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orderId = parseInt(data.orderId);
        const reviewerId = parseInt(data.reviewerId);
        if (isNaN(orderId)) {
            throw new error_utils_1.BadRequestError('Failed to submit review. Invalid order ID.');
            ;
        }
        else if (isNaN(reviewerId)) {
            throw new error_utils_1.BadRequestError('Failed to submit review. Invalid reviewer ID.');
        }
        const order = yield prismaclient_utils_1.default.order.findUnique({
            where: {
                id: data.orderId,
            },
        });
        if (!order) {
            throw new error_utils_1.NotFoundError('Failed to submit review. Order does not exist.');
        }
        else if (order.orderStatus === client_1.OrderStatus.CONFIRMED) {
            throw new error_utils_1.BadRequestError('Failed to submit review. Order is not yet completed.');
        }
        const reviewer = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: data.reviewerId,
            },
        });
        if (!reviewer) {
            throw new error_utils_1.NotFoundError('Failed to submit review. Reviewer\'s account does not exist.');
        }
        else if (reviewer.accountStatus !== 'ACTIVE') {
            throw new error_utils_1.ConflictError('Failed to submit review. Reviewer\'s account is not active.');
        }
        else if (reviewer.id !== order.borrowerId && reviewer.id !== order.lenderId) {
            throw new error_utils_1.BadRequestError('Failed to submit review. You are not involved in this order.');
        }
        const revieweeId = order.borrowerId === reviewer.id ? order.lenderId : order.borrowerId;
        const reviewee = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: revieweeId,
            },
        });
        if (!reviewee) {
            throw new error_utils_1.NotFoundError('Failed to submit review. Reviewee\'s account does not exist.');
        }
        if (reviewer.id === reviewee.id) {
            throw new error_utils_1.BadRequestError('Failed to submit review. You cannot review yourself.');
        }
        const newReview = new create_review_dto_1.default(Object.assign(Object.assign({}, data), { revieweeId }));
        yield newReview.validate();
        const review = yield prismaclient_utils_1.default.review.create({
            data: newReview.data,
        });
        return review;
    }
    catch (error) {
        console.error('Error creating review:', error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2002') {
            throw new error_utils_1.ConflictError('Failed to submit review. You\'ve already submitted a review for this order.');
        }
        throw error;
    }
    ;
});
exports.createReview = createReview;
const getReviews = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const reviews = yield prismaclient_utils_1.default.review.findMany({
            include: {
                order: true,
                reviewer: {
                    select: {
                        firstName: true,
                        lastName: true,
                    }
                },
            },
        });
        return reviews;
    }
    catch (error) {
        console.error('Error fetching reviews:', error);
        throw error;
    }
});
exports.getReviews = getReviews;
const getReviewById = (reviewId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const review = yield prismaclient_utils_1.default.review.findUnique({
            where: {
                id: reviewId,
            },
            include: {
                order: true,
                reviewer: {
                    select: {
                        firstName: true,
                        lastName: true,
                    }
                },
            },
        });
        if (!review) {
            throw new error_utils_1.NotFoundError(`Review with ID ${reviewId} does not exist.`);
        }
        return review;
    }
    catch (error) {
        console.error(`Error fetching review with ID ${reviewId}:`, error);
        throw error;
    }
});
exports.getReviewById = getReviewById;
const getUserReviews = (userId, role) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        const reviews = yield prismaclient_utils_1.default.review.findMany({
            where: {
                [role === 'reviewee' ? 'revieweeId' : 'reviewerId']: userId,
            },
            include: {
                reviewer: {
                    select: {
                        id: true,
                        username: true,
                    }
                },
            },
        });
        return reviews;
    }
    catch (error) {
        console.error(`Error fetching ${role} reviews for user with ID ${userId}:`, error);
        throw error;
    }
});
exports.getUserReviews = getUserReviews;
