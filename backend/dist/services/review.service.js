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
exports.getReviewsByRevieweeId = exports.getReviewById = exports.getReviews = exports.createReview = void 0;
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
            throw new error_utils_1.BadRequestError('Invalid order ID.');
        }
        else if (isNaN(reviewerId)) {
            throw new error_utils_1.BadRequestError('Invalid reviewer ID.');
        }
        const order = yield prismaclient_utils_1.default.order.findUnique({
            where: {
                id: data.orderId,
            },
        });
        if (!order) {
            throw new error_utils_1.NotFoundError(`Order with ID ${data.orderId} does not exist.`);
        }
        else if (order.orderStatus === client_1.OrderStatus.CONFIRMED) {
            throw new error_utils_1.BadRequestError(`Order with ID ${data.orderId} has not been collected yet.`);
        }
        const reviewer = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: data.reviewerId,
            },
        });
        if (!reviewer) {
            throw new error_utils_1.NotFoundError(`Reviewer with ID ${data.reviewerId} does not exist.`);
        }
        else if (reviewer.accountStatus !== 'ACTIVE') {
            throw new error_utils_1.ConflictError(`Reviewer with ID ${data.reviewerId} is banned.`);
        }
        else if (reviewer.id !== order.borrowerId && reviewer.id !== order.lenderId) {
            throw new error_utils_1.BadRequestError(`Reviewer with ID ${data.reviewerId} is not involved in order with ID ${data.orderId}.`);
        }
        const revieweeId = order.borrowerId === reviewer.id ? order.lenderId : order.borrowerId;
        const reviewee = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: revieweeId,
            },
        });
        if (!reviewee) {
            throw new error_utils_1.NotFoundError(`Reviewee with ID ${revieweeId} does not exist.`);
        }
        if (reviewer.id === reviewee.id) {
            throw new error_utils_1.BadRequestError(`Reviewer and reviewee cannot be the same user.`);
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
            throw new error_utils_1.ConflictError(`Review already exists for order with ID ${data.orderId} and reviewer with ID ${data.reviewerId}.`);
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
const getReviewsByRevieweeId = (revieweeId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userExists = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: revieweeId,
            },
        });
        if (!userExists) {
            throw new error_utils_1.NotFoundError(`User with ID ${revieweeId} does not exist.`);
        }
        const reviews = yield prismaclient_utils_1.default.review.findMany({
            where: {
                revieweeId: revieweeId,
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
        return reviews;
    }
    catch (error) {
        console.error(`Error fetching reviews with Reviewee ID ${revieweeId}:`, error);
        throw error;
    }
});
exports.getReviewsByRevieweeId = getReviewsByRevieweeId;
