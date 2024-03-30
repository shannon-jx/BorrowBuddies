import express, { Request, Response, NextFunction } from 'express';
import asyncWrapper from '../../utils/asyncWrapper';

import { createReview, getReviews, getReviewById } from '../../services/review.service';
import CreateReviewDTO from '../../dto/create.review.dto';

const router = express.Router();

router.post('/reviews', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const createReviewDTO = new CreateReviewDTO(req.body);
    const review = await createReview(createReviewDTO);
    res.status(201).json({ review });
}));

router.get('/reviews', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const reviews = await getReviews();
    res.status(200).json({ reviews });
}));

router.get('/reviews/:reviewId', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const reviewId = parseInt(req.params.reviewId);
    const review = await getReviewById(reviewId);
    if (review) {
        res.status(200).json({ review });
    } else {
        res.status(404).json({ message: 'Review not found' });
    }
}));

export default router;
