import express, { Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncwrapper.utils';

import { ListingStatus } from '@prisma/client';

import CreateUserDTO from '../../dto/create.user.dto';
import UpdateUserDTO from '../../dto/update.user.dto';
import { createUser, getListingsByUserId, getReviewsByRevieweeId, getUserById, getUserListingsByListingStatus, getUsers, updateUser } from '../../services/user.service';
import { BadRequestError } from '../../utils/error.utils';

const router = express.Router();

router.post('/users', asyncWrapper(async (req: Request, res: Response) => {
    const createUserDTO = new CreateUserDTO(req.body);
    const user = await createUser(createUserDTO);
    res.status(201).json({ user });
}));

router.get('/users', asyncWrapper(async (req: Request, res: Response) => {
    const users = await getUsers();
    res.status(200).json({ users });
}));

router.get('/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    if (isNaN(userId)) {
        throw new BadRequestError('Invalid user ID.');
    }
    const user = await getUserById(userId);
    res.status(200).json({ user });
}));

router.put('/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    if (isNaN(userId)) {
        throw new BadRequestError('Invalid user ID.');
    }
    const updateUserDTO = new UpdateUserDTO(req.body);
    const updatedUser = await updateUser(userId, updateUserDTO);
    res.status(200).json({ user: updatedUser });
}));

router.get('/users/:userId/listings', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    if (isNaN(userId)) {
        throw new BadRequestError('Invalid user ID.');
    }
    const listings = await getListingsByUserId(userId);
    res.json({ listings });
}));

router.get('/users/:userId/listings/:listingStatus', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    if (isNaN(userId)) {
        throw new BadRequestError('Invalid user ID.');
    }
    const listingStatus = req.params.listingStatus.toUpperCase();
    if (!Object.values(ListingStatus).includes(listingStatus as any)) {
        throw new BadRequestError('Invalid listing status. Listing status must be one of [AVAILABLE, ON_LOAN, LOOKING_FOR, ITEM_FOUND, EXPIRED, HIDDEN]');
    }
    const listings = await getUserListingsByListingStatus(userId, listingStatus as ListingStatus);
    res.json({ listings });
}));

router.get('/users/:revieweeId/reviews', asyncWrapper(async (req: Request, res: Response) => {
    const revieweeId = parseInt(req.params.revieweeId);
    if (isNaN(revieweeId)) {
        throw new BadRequestError('Invalid user ID.');
    }
    const reviews = await getReviewsByRevieweeId(revieweeId);
    res.json({ reviews });
}));

export default router;
