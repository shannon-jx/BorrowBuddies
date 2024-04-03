import prisma from "../utils/prismaclient.utils";

import CreateOfferDTO from "../dto/create.offer.dto";
import UpdateOfferDTO from "../dto/update.offer.dto";

export const createOffer = async (newOffer: CreateOfferDTO) => {
    try {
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
        return offer;
    } catch (error) {
        console.error(`Error fetching offer with ID ${offerId}:`, error);
        throw error;
    }
};

export const updateOffer = async (offerId: number, updatedOffer: UpdateOfferDTO) => {
    try {
        const offer = await prisma.offer.update({
            where: { id: offerId },
            data: {
                offerStatus: updatedOffer.offerStatus,
            },
        });
        return offer;
    } catch (error) {
        console.error(`Error updating offer with ID ${offerId}:`, error);
        throw error;
    }
};