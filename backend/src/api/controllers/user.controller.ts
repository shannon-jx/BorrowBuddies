import express, { Request, Response, NextFunction } from 'express';
import asyncWrapper from '../../utils/asyncWrapper';

import UserDTO from '../../dto/user.dto';
import { createUser, getListingsByUserId, getUserById, getUsers } from '../../services/user.service';

const router = express.Router();

router.post('/user', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const userDTO = new UserDTO(req.body);
    const user = await createUser(userDTO);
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

export default router;
