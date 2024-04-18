import prisma from "../utils/prismaclient.utils";

import { AccountStatus, ListingStatus, OfferStatus, OrderStatus } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

import CreateOfferDTO from "../dto/create.offer.dto";
import UpdateOfferDTO from "../dto/update.offer.dto";
import { ConflictError, NotFoundError } from "../utils/error.utils";
import { createOrder } from "./order.service";

export const createOffer = async (newOffer: CreateOfferDTO) => {
    try {
        const listing = await prisma.listing.findUnique({
            where: {
                id: newOffer.data.listing.connect?.id,
            },
            include: {
                user: true,
            },
        });
        if (!listing || listing.listingStatus === ListingStatus.DELETED) {
            throw new NotFoundError('Unable to create offer. Listing no longer exists.');
        } else if (listing.listingStatus === ListingStatus.ITEM_FOUND) {
            throw new ConflictError('Unable to create offer. Item has already been found.');
        }

        const lender = await prisma.user.findUnique({
            where: {
                id: newOffer.data.lender.connect?.id,
            },
        });
        if (!lender) {
            throw new NotFoundError('Unable to create offer. Lender\'s account does not exist.');
        } else if (lender.accountStatus !== AccountStatus.ACTIVE) {
            throw new ConflictError('Unable to create offer. Lender is banned.');
        }

        const borrower = await prisma.user.findUnique({
            where: {
                id: newOffer.data.borrower.connect?.id,
            },
        });
        if (!borrower) {
            throw new NotFoundError('Unable to create offer. Borrower\'s account does not exist.');
        } else if (borrower.accountStatus !== AccountStatus.ACTIVE) {
            throw new ConflictError('');
        } else if (lender.id === borrower.id) {
            throw new ConflictError('Unable to create offer. Lender and borrower cannot be the same user.');
        }

        if (newOffer.data.offererId !== lender.id && newOffer.data.offererId !== borrower.id) {
            throw new ConflictError('Unable to create offer. Offerer is neither the lender nor borrower.');
        } else if (newOffer.data.offereeId !== lender.id && newOffer.data.offereeId !== borrower.id) {
            throw new ConflictError('Unable to create offer. Offeree is neither the lender nor borrower.');
        } else if (newOffer.data.offererId === newOffer.data.offereeId) {
            throw new ConflictError('Unable to create offer. Offerer and offeree cannot be the same user.');
        }

        const existingOffer = await prisma.offer.findFirst({
            where: {
                listingId: newOffer.data.listing.connect?.id,
                borrowerId: newOffer.data.borrower.connect?.id,
                offerStatus: OfferStatus.PENDING,
            },
        });
        if (existingOffer) {
            throw new ConflictError('Unable to create offer. You still have a pending offer for this listing.');
        }

        const overlappingOrders = await prisma.order.findMany({
            where: {
                listingId: newOffer.data.listing.connect?.id,
                orderStatus: {
                    in: [OrderStatus.CONFIRMED, OrderStatus.COLLECTED],
                },
                NOT: [
                    {
                        collectionDate: { lte: newOffer.data.startDate },
                    },
                    {
                        returnDate: { gte: newOffer.data.endDate },
                    },
                ],
            },
        });
        if (overlappingOrders.length > 0) {
            throw new ConflictError('Unable to create offer. Listing is already booked during the selected dates.');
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
            throw new NotFoundError(`Offer with ID ${offerId} does not exist.`);
        }
        return offer;
    } catch (error) {
        console.error(`Error fetching offer with ID ${offerId}:`, error);
        throw error;
    }
};

export const getUserOffers = async (userId: number, role: 'lender' | 'borrower') => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            }
        });
        if (!user) {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }

        let offers;
        if (role === 'lender') {
            offers = await prisma.offer.findMany({
                where: {
                    lenderId: userId,
                },
                include: {
                    listing: true,
                },
            });
        } else {
            offers = await prisma.offer.findMany({
                where: {
                    borrowerId: userId,
                },
                include: {
                    listing: true,
                },
            });
        }
        return offers;
    } catch (error) {
        console.error(`Error fetching ${role} offers for user with ID ${userId}:`, error);
        throw error;
    }
};

export const updateOffer = async (offerId: number, updatedOffer: UpdateOfferDTO) => {
    try {
        const existingOffer = await prisma.offer.findUnique({
            where: {
                id: offerId,
            }
        });
        if (!existingOffer) {
            throw new NotFoundError(`Offer with ID ${offerId} does not exist.`);
        } else if (existingOffer.offerStatus !== OfferStatus.PENDING) {
            throw new ConflictError(`Cannot update offer with status ${existingOffer.offerStatus}.`);
        }

        await updatedOffer.validate();
        let offer;
        offer = await prisma.offer.update({
            where: {
                id: offerId
            },
            data: updatedOffer.data,
        });
        if (offer.offerStatus === OfferStatus.ACCEPTED) {
            await createOrder(offerId);
            offer = await prisma.offer.findUnique({
                where: {
                    id: offerId,
                },
                include: {
                    listing: true,
                    order: true,
                },
            });
            if (offer?.listing.listingStatus === ListingStatus.LOOKING_FOR) {
                await prisma.listing.update({
                    where: {
                        id: offer.listingId,
                    },
                    data: {
                        listingStatus: ListingStatus.ITEM_FOUND,
                    },
                });
            }
        }
        return offer;
    } catch (error) {
        console.error(`Error updating offer with ID ${offerId}:`, error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new NotFoundError(`Offer with ID ${offerId} does not exist.`);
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
            throw new NotFoundError(`Offer with ID ${offerId} does not exist.`);
        }
        if (existingOffer.offerStatus !== OfferStatus.PENDING) {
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
