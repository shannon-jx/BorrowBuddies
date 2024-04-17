import bcrypt from 'bcryptjs';
import prisma from '../utils/prismaclient.utils';

import { AccountStatus, ListingStatus, OrderStatus } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

import CreateUserDTO from '../dto/create.user.dto';
import UpdateUserDTO from '../dto/update.user.dto';
import { BadRequestError, ConflictError, NotFoundError } from '../utils/error.utils';

export const createUser = async (newUser: CreateUserDTO) => {
    try {
        await newUser.validate();
        await newUser.hashPassword();
        const user = await prisma.user.create({
            data: newUser.data,
            select: {
                id: true,
                username: true,
                email: true,
                firstName: true,
                lastName: true,
            }
        });
        return user;
    } catch (error) {
        console.error('Error creating user:', error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
            let message = 'A user with the given details already exists.';
            if (error.meta && typeof error.meta.target === 'string') {
                message = `A user with that ${error.meta.target} already exists.`;
            } else if (error.meta && Array.isArray(error.meta.target)) {
                const fields = error.meta.target.join(', ');
                message = `A user with that ${fields} already exists.`;
            }
            throw new ConflictError(message);
        }
        throw error;
    }
};

export const loginUser = async (email: string, password: string) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                email: email,
            },
        });
        if (!user) {
            throw new NotFoundError('User with that email does not exist.');
        }
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch && password !== user.password) {
            throw new BadRequestError('Incorrect password.');
        }
        return {
            id: user.id,
            username: user.username,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            profilePicture: user.profilePicture,
            accountStatus: user.accountStatus,
        };
    } catch (error) {
        console.error('Error logging in user:', error);
        throw error;
    }
}

export const getUsers = async () => {
    try {
        const users = await prisma.user.findMany();
        return users;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};

export const getUserById = async (userId: number) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new NotFoundError(`User with ID ${userId} does not exist`);
        }
        return user;
    } catch (error) {
        console.error(`Error fetching user with ID ${userId}:`, error);
        throw error;
    }
};

export const updateUser = async (userId: number, updatedUser: UpdateUserDTO) => {
    try {
        await updatedUser.validate();
        const user = await prisma.user.update({
            where: {
                id: userId
            },
            data: updatedUser.data,
        });
        return user;
    } catch (error) {
        console.error(`Error updating user with ID ${userId}:`, error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }
        throw error;
    }
};

export const deleteUser = async (userId: number) => {
    try {
        const existingUser = await prisma.user.findUnique({
            where: {
                id: userId,
            },
            include: {
                ordersAsLender: true,
                ordersAsBorrower: true,
            },
        });
        if (!existingUser) {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }
        if (existingUser.accountStatus === AccountStatus.BANNED) {
            throw new ConflictError(`User with ID ${userId} is banned and cannot be deleted.`);
        }

        const activeOrders = [...existingUser.ordersAsLender, ...existingUser.ordersAsBorrower].some(order =>
            order.orderStatus !== OrderStatus.COMPLETED && order.orderStatus !== OrderStatus.CANCELLED
        );
        if (activeOrders) {
            throw new ConflictError(`User with ID ${userId} has active orders and cannot be deleted.`);
        }

        const user = await prisma.user.update({
            where: {
                id: userId,
            },
            data: {
                accountStatus: AccountStatus.INACTIVE,
            },
        });

        await prisma.listing.updateMany({
            where: {
                userId: userId,
            },
            data: {
                listingStatus: ListingStatus.DELETED,
            },
        });
        return user;
    } catch (error) {
        console.error(`Error deleting user with ID ${userId}:`, error);
        throw error;
    }
};
