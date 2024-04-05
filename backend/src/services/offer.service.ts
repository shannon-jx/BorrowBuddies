import prisma from "../utils/prismaclient.utils";

import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

import CreateOfferDTO from "../dto/create.offer.dto";
import UpdateOfferDTO from "../dto/update.offer.dto";

import { ConflictError, NotFoundError } from "../utils/error.utils";
import { OfferStatus } from "@prisma/client";

export const createOffer = async (newOffer: CreateOfferDTO) => {
    try {
        const existingOffer = await prisma.offer.findFirst({
            where: {
                listingId: newOffer.data.listing.connect?.id,
                borrowerId: newOffer.data.borrower.connect?.id,
                offerStatus: 'PENDING',
            },
        });
        if (existingOffer) {
            throw new ConflictError(`User already has a pending offer for the listing with ID ${newOffer.data.listing.connect?.id}.`);
        }
        await newOffer.validate();
        const offer = await prisma.offer.create({
            data: newOffer.data,
        });
        return offer;
    } catch (error) {
        console.error('Error creating offer:', error);
        throw error;
    }
};

export const getOffers = async () => {
    try {
        const offers = await prisma.offer.findMany();
        return offers;
    } catch (error) {
        console.error('Error fetching offers:', error);
        throw error;
    }
};

export const getOfferById = async (offerId: number) => {
    try {
        const offer = await prisma.offer.findUnique({
            where: {
                id: offerId,
            }
        });
        if (!offer) {
            throw new NotFoundError(`Offer with ID ${offerId} not found.`);
        }
        return offer;
    } catch (error) {
        console.error(`Error fetching offer with ID ${offerId}:`, error);
        throw error;
    }
};

export const updateOffer = async (offerId: number, updatedOffer: UpdateOfferDTO) => {
    try {
        await updatedOffer.validate();
        const offer = await prisma.offer.update({
            where: { id: offerId },
            data: updatedOffer.data,
        });
        return offer;
    } catch (error) {
        console.error(`Error updating offer with ID ${offerId}:`, error);
        if (error instanceof PrismaClientKnownRequestError) {
            if (error.code === 'P2025') {
                throw new NotFoundError(`Offer with ID ${offerId} not found.`);
            }
        }
        throw error;
    }
};

export const deleteOffer = async (offerId: number) => {
    try {
        const existingOffer = await prisma.offer.findUnique({
            where: {
                id: offerId,
            }
        });
        if (!existingOffer) {
            throw new NotFoundError(`Offer with ID ${offerId} not found.`);
        }
        if (existingOffer.offerStatus !== 'PENDING') {
            throw new ConflictError(`Cannot delete offer with status ${existingOffer.offerStatus}.`);
        }
        const offer = await prisma.offer.update({
            where: {
                id: offerId
            },
            data: {
                offerStatus: OfferStatus.WITHDRAWN,
            },
        });
        return offer;
    } catch (error) {
        console.error(`Error deleting offer with ID ${offerId}:`, error);
        throw error;
    }
};
