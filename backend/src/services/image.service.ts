import prisma from "../utils/prismaclient.utils";

import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

import { NotFoundError } from "../utils/error.utils";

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
