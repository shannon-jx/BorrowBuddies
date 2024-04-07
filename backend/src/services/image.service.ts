import prisma from "../utils/prismaclient.utils";

import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

import { BadRequestError, ConflictError, NotFoundError } from "../utils/error.utils";
import { OrderStatus } from "@prisma/client";

export const createUserImage = async (userId: number, imageName: string) => {
    try {
        const user = await prisma.user.update({
            where: {
                id: userId,
            },
            data: {
                profilePicture: imageName,
            },
        });
        return user;
    } catch (error) {
        console.error(`Error updating user with ID ${userId}:`, error);
        throw error;
    }
};

export const getUserImages = async () => {
    try {
        const users = await prisma.user.findMany({
            select: {
                profilePicture: true,
            },
        });
        return users.flatMap((user) => user.profilePicture);
    } catch (error) {
        console.error('Error retrieving images:', error);
        throw error;
    }
};

export const getUserImageByUserId = async (userId: number) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            },
            select: {
                profilePicture: true,
            },
        });
        if (!user) {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }
        return user.profilePicture;
    } catch (error) {
        console.error(`Error retrieving image for user with ID ${userId}:`, error);
        throw error;
    }
};

export const deleteUserImages = async () => {
    try {
        await prisma.user.updateMany({
            data: {
                profilePicture: null,
            },
        });
    } catch (error) {
        console.error('Error deleting images:', error);
        throw error;
    }
};

export const deleteUserImageByUserId = async (userId: number) => {
    try {
        await prisma.user.update({
            where: {
                id: userId,
            },
            data: {
                profilePicture: null,
            },
        });
    } catch (error) {
        console.error(`Error deleting image for user with ID ${userId}:`, error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }
        throw error;
    }
};

export const createListingImage = async (listingId: number, imageName: string) => {
    try {
        const listing = await prisma.listing.update({
            where: {
                id: listingId,
            },
            data: {
                images: {
                    push: imageName,
                }
            },
        });
        return listing;
    } catch (error) {
        console.error(`Error updating listing with ID ${listingId}:`, error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        throw error;
    }
};

export const getListingImages = async () => {
    try {
        const listings = await prisma.listing.findMany({
            select: {
                images: true,
            },
        });
        return listings.flatMap((listing) => listing.images);
    } catch (error) {
        console.error('Error retrieving images:', error);
        throw error;
    }
};

export const getListingImagesByListingId = async (listingId: number) => {
    try {
        const listing = await prisma.listing.findUnique({
            where: {
                id: listingId,
            },
            select: {
                images: true,
            },
        });
        if (!listing) {
            throw new NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        return listing.images;
    } catch (error) {
        console.error(`Error retrieving images for listing with ID ${listingId}:`, error);
        throw error;
    }
};

export const deleteListingImages = async () => {
    try {
        await prisma.listing.updateMany({
            data: {
                images: {
                    set: [],
                },
            },
        });
    } catch (error) {
        console.error('Error deleting images:', error);
        throw error;
    }
};

export const deleteListingImagesByListingId = async (listingId: number) => {
    try {
        await prisma.listing.update({
            where: {
                id: listingId,
            },
            data: {
                images: {
                    set: [],
                },
            },
        });
    } catch (error) {
        console.error(`Error deleting images for listing with ID ${listingId}:`, error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        throw error;
    }
};

export const createCollectionOrderImage = async (orderId: number, imageName: string) => {
    try {
        const order = await prisma.order.update({
            where: {
                id: orderId,
            },
            data: {
                collectionImages: {
                    push: imageName,
                },
            },
        });
        return order;
    } catch (error) {
        console.error(`Error updating order with ID ${orderId}:`, error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        throw error;
    }
};

export const getCollectionOrderImages = async () => {
    try {
        const orders = await prisma.order.findMany({
            select: {
                collectionImages: true,
            },
        });
        return orders.flatMap((order) => order.collectionImages);
    } catch (error) {
        console.error('Error retrieving images:', error);
        throw error;
    }
};

export const getCollectionOrderImagesByOrderId = async (orderId: number) => {
    try {
        const order = await prisma.order.findUnique({
            where: {
                id: orderId,
            },
            select: {
                collectionImages: true,
            },
        });
        if (!order) {
            throw new NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        return order.collectionImages;
    } catch (error) {
        console.error(`Error retrieving images for order with ID ${orderId}:`, error);
        throw error;
    }
};

export const deleteCollectionOrderImages = async () => {
    try {
        await prisma.order.updateMany({
            data: {
                collectionImages: {
                    set: [],
                },
            },
        });
    } catch (error) {
        console.error('Error deleting images:', error);
        throw error;
    }
};

export const deleteCollectionOrderImagesByOrderId = async (orderId: number) => {
    try {
        await prisma.order.update({
            where: {
                id: orderId,
            },
            data: {
                collectionImages: {
                    set: [],
                },
            },
        });
    } catch (error) {
        console.error(`Error deleting images for order with ID ${orderId}:`, error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        throw error;
    }
};

export const createReturnOrderImage = async (orderId: number, imageName: string) => {
    try {
        const order = await prisma.order.update({
            where: {
                id: orderId,
            },
            data: {
                returnImages: {
                    push: imageName,
                },
            },
        });
        return order;
    } catch (error) {
        console.error(`Error updating order with ID ${orderId}:`, error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        throw error;
    }
};

export const getReturnOrderImages = async () => {
    try {
        const orders = await prisma.order.findMany({
            select: {
                returnImages: true,
            },
        });
        return orders.flatMap((order) => order.returnImages);
    } catch (error) {
        console.error('Error retrieving images:', error);
        throw error;
    }
};

export const getReturnOrderImagesByOrderId = async (orderId: number) => {
    try {
        const order = await prisma.order.findUnique({
            where: {
                id: orderId,
            },
            select: {
                returnImages: true,
            },
        });
        if (!order) {
            throw new NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        return order.returnImages;
    } catch (error) {
        console.error(`Error retrieving images for order with ID ${orderId}:`, error);
        throw error;
    }
};

export const deleteReturnOrderImages = async () => {
    try {
        await prisma.order.updateMany({
            data: {
                returnImages: {
                    set: [],
                },
            },
        });
    } catch (error) {
        console.error('Error deleting images:', error);
        throw error;
    }
};

export const deleteReturnOrderImagesByOrderId = async (orderId: number) => {
    try {
        await prisma.order.update({
            where: {
                id: orderId,
            },
            data: {
                returnImages: {
                    set: [],
                },
            },
        });
    } catch (error) {
        console.error(`Error deleting images for order with ID ${orderId}:`, error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        throw error;
    }
};
