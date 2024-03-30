import express, { Request, Response, NextFunction } from 'express';
import asyncWrapper from '../../utils/asyncWrapper';

import { createUser, getUserById, getUsers, getListingsByUserId, getReviewsByRevieweeId } from '../../services/user.service';
import CreateUserDTO from '../../dto/create.user.dto';

const router = express.Router();

router.post('/users', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const createUserDTO = new CreateUserDTO(req.body);
    const user = await createUser(createUserDTO);
    res.status(201).json({ user });
}));

router.get('/users', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const users = await getUsers();
    res.status(200).json({ users });
}));

router.get('/users/:userId', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const userId = parseInt(req.params.userId);
    const user = await getUserById(userId);
    if (user) {
        res.status(200).json({ user });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
}));

router.get('/users/:userId/listings', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    const listings = await getListingsByUserId(userId);
    res.json(listings);
}));

router.get('/users/:revieweeId/reviews', asyncWrapper(async (req: Request, res: Response) => {
    const revieweeId = parseInt(req.params.revieweeId);
    const reviews = await getReviewsByRevieweeId(revieweeId);
    res.json(reviews);
}));

export default router;
