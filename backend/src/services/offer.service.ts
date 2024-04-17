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
            throw new NotFoundError(`The listing with ID ${newOffer.data.listing.connect?.id} does not exist or has been deleted.`);
        } else if (listing.listingStatus === ListingStatus.ITEM_FOUND) {
            throw new ConflictError(`The listing with ID ${newOffer.data.listing.connect?.id} has already been found.`);
        }

        const lender = await prisma.user.findUnique({
            where: {
                id: newOffer.data.lender.connect?.id,
            },
        });
        if (!lender) {
            throw new NotFoundError(`Lender with ID ${newOffer.data.lender.connect?.id} does not exist.`);
        } else if (lender.accountStatus !== AccountStatus.ACTIVE) {
            throw new ConflictError(`Lender with ID ${newOffer.data.lender.connect?.id} is banned.`);
        } else if (listing.user.id !== newOffer.data.lender.connect?.id) {
            throw new ConflictError(`Lender with ID ${newOffer.data.lender.connect?.id} is not the owner of the listing with ID ${newOffer.data.listing.connect?.id}.`);
        }

        const borrower = await prisma.user.findUnique({
            where: {
                id: newOffer.data.borrower.connect?.id,
            },
        });
        if (!borrower) {
            throw new NotFoundError(`Borrower with ID ${newOffer.data.borrower.connect?.id} does not exist.`);
        } else if (borrower.accountStatus !== AccountStatus.ACTIVE) {
            throw new ConflictError(`Borrower with ID ${newOffer.data.borrower.connect?.id} is banned.`);
        } else if (lender.id === borrower.id) {
            throw new ConflictError(`Lender and borrower cannot be the same user.`);
        }

        if (newOffer.data.offererId !== lender.id && newOffer.data.offererId !== borrower.id) {
            throw new ConflictError(`Offerer with ID ${newOffer.data.offererId} is neither the lender nor borrower.`);
        } else if (newOffer.data.offereeId !== lender.id && newOffer.data.offereeId !== borrower.id) {
            throw new ConflictError(`Offeree with ID ${newOffer.data.offereeId} is neither the lender nor borrower.`);
        } else if (newOffer.data.offererId === newOffer.data.offereeId) {
            throw new ConflictError(`Offerer and offeree cannot be the same user.`);
        }

        const existingOffer = await prisma.offer.findFirst({
            where: {
                listingId: newOffer.data.listing.connect?.id,
                borrowerId: newOffer.data.borrower.connect?.id,
                offerStatus: OfferStatus.PENDING,
            },
        });
        if (existingOffer) {
            throw new ConflictError(`User already has a pending offer for the listing with ID ${newOffer.data.listing.connect?.id}.`);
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
            throw new ConflictError(`There are overlapping orders for the listing within the requested date range.`);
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
            });
        } else {
            offers = await prisma.offer.findMany({
                where: {
                    borrowerId: userId,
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
