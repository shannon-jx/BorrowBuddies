import prisma from '../utils/prismaclient.utils';

import { ListingType } from '@prisma/client';
import CreateListingDTO from '../dto/create.listing.dto';
import UpdateListingDTO from '../dto/update.listing.dto';

export const createListing = async (newListing: CreateListingDTO) => {
    try {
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
        return listing;
    } catch (error) {
        console.error(`Error fetching listing with ID ${listingId}:`, error);
        throw error;
    }
};

export const updateListing = async (listingId: number, updatedListing: UpdateListingDTO) => {
    try {
        const listing = await prisma.listing.update({
            where: { id: listingId },
            data: updatedListing.data,
        });
        return listing;
    } catch (error) {
        console.error(`Error updating listing with ID ${listingId}:`, error);
        throw error;
    }
};

export const deleteListing = async (listingId: number) => {
    await prisma.listing.delete({
        where: {
            id: listingId,
        },
    });
};
