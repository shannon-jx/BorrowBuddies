import prisma from "../utils/prismaclient.utils";

import CreateReviewDTO from "../dto/create.review.dto";

export const createReview = async (newReview: CreateReviewDTO) => {
    try {
        const review = await prisma.review.create({
            data: newReview.data,
        });
        return review;
    } catch (error) {
        console.error('Error creating review:', error);
        throw error;
    }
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
        return review;
    } catch (error) {
        console.error(`Error fetching review with ID ${reviewId}:`, error);
        throw error;
    }
};
