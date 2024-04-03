import prisma from '../utils/prismaclient.utils';

import { ListingStatus } from '@prisma/client';
import CreateUserDTO from '../dto/create.user.dto';
import UpdateUserDTO from '../dto/update.user.dto';

import { NotFoundError } from '../utils/error.utils';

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
        throw error;
    }
};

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
            throw new NotFoundError(`User with ID ${userId} not found`);
        }
        return user;
    } catch (error) {
        console.error(`Error fetching user with ID ${userId}:`, error);
        throw error;
    }
};

export const updateUser = async (userId: number, updatedUser: UpdateUserDTO) => {
    try {
        const user = await prisma.user.update({
            where: { id: userId },
            data: updatedUser.data,
        });
        return user;
    } catch (error) {
        console.error(`Error updating user with ID ${userId}:`, error);
        throw error;
    }
};

export const getListingsByUserId = async (userId: number) => {
    try {
        const listings = await prisma.listing.findMany({
            where: {
                userId: userId,
            },
        });
        return listings;
    } catch (error) {
        console.error(`Error fetching listings with User ID ${userId}:`, error);
        throw error;
    }
};

export const getUserListingsByListingStatus = async (userId: number, listingStatus: ListingStatus) => {
    try {
        const listings = await prisma.listing.findMany({
            where: {
                userId: userId,
                listingStatus: listingStatus,
            },
        });
        return listings;
    } catch (error) {
        console.error(`Error fetching listings with User ID ${userId} and Listing Status ${listingStatus}:`, error);
        throw error;
    }
};

export const getReviewsByRevieweeId = async (revieweeId: number) => {
    try {
        const reviews = await prisma.review.findMany({
            where: {
                revieweeId: revieweeId,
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
        console.error(`Error fetching reviews with Reviewee ID ${revieweeId}:`, error);
        throw error;
    }
}
