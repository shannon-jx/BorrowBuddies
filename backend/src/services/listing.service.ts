import prisma from '../utils/prismaclient.utils';

import { AccountStatus, ListingStatus, ListingType, OfferStatus } from '@prisma/client';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

import CreateListingDTO from '../dto/create.listing.dto';
import UpdateListingDTO from '../dto/update.listing.dto';
import { ConflictError, NotFoundError } from '../utils/error.utils';

export const createListing = async (newListing: CreateListingDTO) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: newListing.data.user.connect?.id,
            },
        });
        if (!user) {
            throw new NotFoundError(`User with ID ${newListing.data.user.connect?.id} does not exist.`);
        } else if (user.accountStatus !== AccountStatus.ACTIVE) {
            throw new ConflictError(`User with ID ${newListing.data.user.connect?.id} is banned.`);
        }

        const existingListing = await prisma.listing.findFirst({
            where: {
                itemName: newListing.data.itemName,
                listingType: newListing.data.listingType,
                userId: newListing.data.user.connect?.id,
            },
        });
        if (existingListing) {
            throw new ConflictError(`User already has a listing for the item "${newListing.data.itemName}" with the type "${newListing.data.listingType}".`);
        }

        await newListing.validate();
        const listing = await prisma.listing.create({
            data: newListing.data,
        });
        return listing;
    } catch (error) {
        console.error('Error creating listing:', error);
        throw error;
    }
};

export const getListings = async () => {
    try {
        const listings = await prisma.listing.findMany({
            include: {
                user: true,
            },
        });
        return listings;
    } catch (error) {
        console.error('Error fetching listings:', error);
        throw error;
    }
};

export const getAllLenderListings = async () => {
    try {
        const listings = await prisma.listing.findMany({
            where: {
                listingType: ListingType.LENDER,
            },
            include: {
                user: true,
            },
        });
        return listings;
    } catch (error) {
        console.error('Error fetching lender listings:', error);
        throw error;
    }
};

export const getAllBorrowerListings = async () => {
    try {
        const listings = await prisma.listing.findMany({
            where: {
                listingType: ListingType.BORROWER,
            },
            include: {
                user: true,
            },
        });
        return listings;
    } catch (error) {
        console.error('Error fetching borrower listings:', error);
        throw error;
    }
};

export const getListingById = async (listingId: number) => {
    try {
        const listing = await prisma.listing.findUnique({
            where: {
                id: listingId,
            },
            include: {
                user: true,
            },
        });
        if (!listing) {
            throw new NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        return listing;
    } catch (error) {
        console.error(`Error fetching listing with ID ${listingId}:`, error);
        throw error;
    }
};

export const getListingsByUserId = async (userId: number) => {
    try {
        const userExists = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!userExists) {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }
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
        const userExists = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!userExists) {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }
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

export const updateListing = async (listingId: number, updatedListing: UpdateListingDTO) => {
    try {
        await updatedListing.validate();
        const listing = await prisma.listing.update({
            where: {
                id: listingId
            },
            data: updatedListing.data,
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

export const deleteListing = async (listingId: number) => {
    try {
        const existingListing = await prisma.listing.findUnique({
            where: {
                id: listingId,
            },
            include: {
                offers: true,
            },
        });
        if (!existingListing) {
            throw new NotFoundError(`Listing with ID ${listingId} does not exist.`);
        }
        if (existingListing.listingStatus === ListingStatus.ITEM_FOUND) {
            throw new ConflictError('Listing cannot be deleted because the item has been found.');
        }

        const activeOffers = existingListing.offers.filter(offer => offer.offerStatus === OfferStatus.PENDING);
        if (activeOffers.length > 0) {
            throw new ConflictError('Listing cannot be deleted because there are pending offers.');
        }

        const listing = await prisma.listing.update({
            where: {
                id: listingId,
            },
            data: {
                listingStatus: ListingStatus.DELETED,
            },
        });
        return listing;
    } catch (error) {
        console.error(`Error deleting listing with ID ${listingId}:`, error);
        throw error;
    }
};
