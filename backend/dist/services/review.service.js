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
exports.getReviewById = exports.getReviews = exports.createReview = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const createReview = (newReview) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const review = yield prismaclient_utils_1.default.review.create({
            data: newReview.data,
        });
        return review;
    }
    catch (error) {
        console.error('Error creating review:', error);
        throw error;
    }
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
        return review;
    }
    catch (error) {
        console.error(`Error fetching review with ID ${reviewId}:`, error);
        throw error;
    }
});
exports.getReviewById = getReviewById;
