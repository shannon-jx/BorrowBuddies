import express, { Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncwrapper.utils';

import { createReview, getReviewById, getReviews, getReviewsByRevieweeId } from '../../services/review.service';
import { BadRequestError } from '../../utils/error.utils';

const router = express.Router();

router.post('/reviews', asyncWrapper(async (req: Request, res: Response) => {
    const review = await createReview(req.body);
    res.status(201).json({ review });
}));

router.get('/reviews', asyncWrapper(async (req: Request, res: Response) => {
    const reviews = await getReviews();
    res.status(200).json({ reviews });
}));

router.get('/reviews/:reviewId', asyncWrapper(async (req: Request, res: Response) => {
    const reviewId = parseInt(req.params.reviewId);
    try {
        if (isNaN(reviewId)) {
            throw new BadRequestError('Invalid review ID.');
        }
    } catch (error) {
        console.error('Error parsing review ID:', error);
        throw error;
    }
    const review = await getReviewById(reviewId);
    res.status(200).json({ review });
}));

router.get('/users/:revieweeId/reviews', asyncWrapper(async (req: Request, res: Response) => {
    const revieweeId = parseInt(req.params.revieweeId);
    try {
        if (isNaN(revieweeId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const reviews = await getReviewsByRevieweeId(revieweeId);
    res.status(200).json({ reviews });
}));

export default router;
