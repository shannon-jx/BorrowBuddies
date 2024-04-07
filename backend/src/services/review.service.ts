import prisma from "../utils/prismaclient.utils";

import { OrderStatus } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

import CreateReviewDTO from "../dto/create.review.dto";
import { BadRequestError, ConflictError, NotFoundError } from "../utils/error.utils";

export const createReview = async (data: any) => {
    try {
        const orderId = parseInt(data.orderId);
        const reviewerId = parseInt(data.reviewerId);
        if (isNaN(orderId)) {
            throw new BadRequestError('Invalid order ID.');
        } else if (isNaN(reviewerId)) {
            throw new BadRequestError('Invalid reviewer ID.');
        }

        const order = await prisma.order.findUnique({
            where: {
                id: data.orderId,
            },
        });
        if (!order) {
            throw new NotFoundError(`Order with ID ${data.orderId} does not exist.`);
        } else if (order.orderStatus === OrderStatus.CONFIRMED) {
            throw new BadRequestError(`Order with ID ${data.orderId} has not been collected yet.`);
        }

        const reviewer = await prisma.user.findUnique({
            where: {
                id: data.reviewerId,
            },
        });
        if (!reviewer) {
            throw new NotFoundError(`Reviewer with ID ${data.reviewerId} does not exist.`);
        } else if (reviewer.accountStatus !== 'ACTIVE') {
            throw new ConflictError(`Reviewer with ID ${data.reviewerId} is banned.`);
        } else if (reviewer.id !== order.borrowerId && reviewer.id !== order.lenderId) {
            throw new BadRequestError(`Reviewer with ID ${data.reviewerId} is not involved in order with ID ${data.orderId}.`);
        }

        const revieweeId = order.borrowerId === reviewer.id ? order.lenderId : order.borrowerId;
        const reviewee = await prisma.user.findUnique({
            where: {
                id: revieweeId,
            },
        });
        if (!reviewee) {
            throw new NotFoundError(`Reviewee with ID ${revieweeId} does not exist.`);
        }

        if (reviewer.id === reviewee.id) {
            throw new BadRequestError(`Reviewer and reviewee cannot be the same user.`);
        }

        const newReview = new CreateReviewDTO({
            ...data,
            revieweeId,
        });
        await newReview.validate();
        const review = await prisma.review.create({
            data: newReview.data,
        });
        return review;
    } catch (error) {
        console.error('Error creating review:', error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
            throw new ConflictError(`Review already exists for order with ID ${data.orderId} and reviewer with ID ${data.reviewerId}.`);
        }
        throw error;
    };
};

export const getReviews = async () => {
    try {
        const reviews = await prisma.review.findMany({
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
    } catch (error) {
        console.error('Error fetching reviews:', error);
        throw error;
    }
};

export const getReviewById = async (reviewId: number) => {
    try {
        const review = await prisma.review.findUnique({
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
            throw new NotFoundError(`Review with ID ${reviewId} does not exist.`);
        }
        return review;
    } catch (error) {
        console.error(`Error fetching review with ID ${reviewId}:`, error);
        throw error;
    }
};

export const getUserReviews = async (userId: number, role: 'reviewee' | 'reviewer') => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }

        const reviews = await prisma.review.findMany({
            where: {
                [role === 'reviewee' ? 'revieweeId' : 'reviewerId']: userId,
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
    } catch (error) {
        console.error(`Error fetching ${role} reviews for user with ID ${userId}:`, error);
        throw error;
    }
};
