import express, { Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncwrapper.utils';


import CreateUserDTO from '../../dto/create.user.dto';
import UpdateUserDTO from '../../dto/update.user.dto';
import { createUser, deleteUser, getUserById, getUsers, loginUser, updateUser } from '../../services/user.service';
import { BadRequestError } from '../../utils/error.utils';

const router = express.Router();

router.post('/users', asyncWrapper(async (req: Request, res: Response) => {
    const createUserDTO = new CreateUserDTO(req.body);
    const user = await createUser(createUserDTO);
    res.status(201).json({ user });
}));

router.post('/users/login', asyncWrapper(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const userId = await loginUser(email, password);
    res.status(200).json({ userId });
}));

router.get('/users', asyncWrapper(async (req: Request, res: Response) => {
    const users = await getUsers();
    res.status(200).json({ users });
}));

router.get('/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const user = await getUserById(userId);
    res.status(200).json({ user });
}));

router.put('/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const updateUserDTO = new UpdateUserDTO(req.body);
    const updatedUser = await updateUser(userId, updateUserDTO);
    res.status(200).json({ user: updatedUser });
}));

router.delete('/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const deletedUser = await deleteUser(userId);
    res.status(200).json({ user: deletedUser });
}));

export default router;
