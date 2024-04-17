import prisma from "../utils/prismaclient.utils";

import { AccountStatus } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

import { ConflictError, NotFoundError } from "../utils/error.utils";

export const createWishlistItem = async (userId: number, listingId: number) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        } else if (user.accountStatus !== AccountStatus.ACTIVE) {
            throw new ConflictError(`User with ID ${userId} is banned.`);
        }

        const listing = await prisma.listing.findUnique({
            where: {
                id: listingId,
            },
        });
        if (!listing) {
            throw new NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }

        const wishlistItem = await prisma.wishlistItem.create({
            data: {
                user: {
                    connect: {
                        id: userId,
                    },
                },
                listing: {
                    connect: {
                        id: listingId,
                    },
                },
            },
            include: {
                listing: true,
            },
        });
        return wishlistItem;
    } catch (error) {
        console.error('Error creating wishlist item:', error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
            throw new ConflictError('User already has the listing in their wishlist.');
        }
        throw error;
    }
};

export const getWishlistByUserId = async (userId: number) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }

        const wishlist = await prisma.wishlistItem.findMany({
            where: {
                userId,
            },
            include: {
                listing: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                username: true,
                            },
                        },
                    }
                }
            },
        });
        return wishlist;
    } catch (error) {
        console.error(`Error fetching wishlist items for user with ID ${userId}:`, error);
        throw error;
    }
}

export const getItemInWishlist = async (userId: number, listingId: number) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }

        const listing = await prisma.listing.findUnique({
            where: {
                id: listingId,
            },
        });
        if (!listing) {
            throw new NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }

        const wishlistItem = await prisma.wishlistItem.findFirst({
            where: {
                userId,
                listingId,
            },
        });
        return wishlistItem !== null ? wishlistItem.id : -1;
    } catch (error) {
        console.error(`Error fetching wishlist item for user with ID ${userId} and listing with ID ${listingId}:`, error);
        throw error;
    }
}

export const deleteWishlistItem = async (wishlistItemId: number) => {
    try {
        const wishlistItem = await prisma.wishlistItem.findUnique({
            where: {
                id: wishlistItemId,
            },
        });
        if (!wishlistItem) {
            throw new NotFoundError(`Wishlist item with ID ${wishlistItemId} does not exist.`);
        }

        await prisma.wishlistItem.delete({
            where: {
                id: wishlistItemId,
            },
        });
        return wishlistItem;
    } catch (error) {
        console.error(`Error deleting wishlist item with ID ${wishlistItemId}:`, error);
        throw error;
    }
}
