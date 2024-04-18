import prisma from "../utils/prismaclient.utils";

import { AccountStatus, ListingStatus, OfferStatus, OrderStatus } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

import UpdateOrderDTO from "../dto/update.order.dto";
import { BadRequestError, ConflictError, NotFoundError } from "../utils/error.utils";

export const createOrder = async (offerId: number) => {
    try {
        const offer = await prisma.offer.findUnique({
            where: {
                id: offerId,
            },
            include: {
                listing: true,
                lender: true,
                borrower: true,
            },
        });
        if (!offer) {
            throw new NotFoundError(`Offer with ID ${offerId} does not exist.`);
        } else if (offer.offerStatus !== OfferStatus.ACCEPTED) {
            throw new BadRequestError(`Offer with ID ${offerId} has offer status of ${offer.offerStatus}.`);
        }

        const existingOrder = await prisma.order.findFirst({
            where: {
                offerId: offerId,
            },
        });
        if (existingOrder) {
            throw new ConflictError(`Order already exists for offer with ID ${offerId}.`);
        }

        const lender = await prisma.user.findUnique({
            where: {
                id: offer.lender.id,
            },
        });
        if (!lender || lender.accountStatus !== AccountStatus.ACTIVE) {
            await prisma.offer.update({
                where: {
                    id: offerId
                },
                data: {
                    offerStatus: OfferStatus.BLOCKED,
                },
            });
            throw new NotFoundError(`Lender with ID ${offer.id} does not exist or is banned. Offer has been blocked.`);
        }

        const borrower = await prisma.user.findUnique({
            where: {
                id: offer.borrower.id,
            },
        });
        if (!borrower || borrower.accountStatus !== AccountStatus.ACTIVE) {
            await prisma.offer.update({
                where: {
                    id: offerId
                },
                data: {
                    offerStatus: OfferStatus.BLOCKED,
                },
            });
            throw new NotFoundError(`Borrower with ID ${offer.id} does not exist or is banned. Offer has been blocked.`);
        }

        await prisma.$transaction(async (tx) => {
            const order = await tx.order.create({
                data: {
                    collectionDate: offer.startDate,
                    returnDate: offer.endDate,
                    listing: {
                        connect: {
                            id: offer.listing.id,
                        },
                    },
                    offer: {
                        connect: {
                            id: offer.id,
                        },
                    },
                    lender: {
                        connect: {
                            id: offer.lender.id,
                        },
                    },
                    borrower: {
                        connect: {
                            id: offer.borrower.id,
                        },
                    },
                },
            });
            await tx.offer.update({
                where: {
                    id: offerId
                },
                data: {
                    orderId: order.id,
                },
            });
            return order;
        });
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

export const getOrders = async () => {
    try {
        const orders = await prisma.order.findMany({
            include: {
                offer: {
                    include: {
                        lender: {
                            select: {
                                id: true,
                                email: true,
                                firstName: true,
                                lastName: true,
                                gender: true,
                                contactNumber: true,
                                profilePicture: true,
                            },
                        },
                        borrower: {
                            select: {
                                id: true,
                                email: true,
                                firstName: true,
                                lastName: true,
                                gender: true,
                                contactNumber: true,
                                profilePicture: true,
                            },
                        },
                    },
                },
            },
        });
        return orders;
    } catch (error) {
        console.error('Error fetching orders:', error);
        throw error;
    }
};

export const getOrderById = async (orderId: number) => {
    try {
        const order = await prisma.order.findUnique({
            where: {
                id: orderId,
            },
            include: {
                offer: {
                    include: {
                        lender: {
                            select: {
                                id: true,
                                email: true,
                                username: true,
                                firstName: true,
                                lastName: true,
                                gender: true,
                                contactNumber: true,
                                profilePicture: true,
                            },
                        },
                        borrower: {
                            select: {
                                id: true,
                                email: true,
                                username: true,
                                firstName: true,
                                lastName: true,
                                gender: true,
                                contactNumber: true,
                                profilePicture: true,
                            },
                        },
                    },
                },
                listing: true,
            },
        });
        if (!order) {
            throw new NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        return order;
    } catch (error) {
        console.error(`Error fetching order with ID ${orderId}:`, error);
        throw error;
    }
};

export const getUserOrders = async (userId: number, role?: | 'lender' | 'borrower', orderStatus?: OrderStatus) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new NotFoundError(`User with ID ${userId} does not exist.`);
        }

        let orders;
        if (role === 'lender') {
            orders = await prisma.order.findMany({
                where: {
                    lenderId: userId,
                    ...(orderStatus && { orderStatus: orderStatus }),
                },
                include: {
                    offer: {
                        include: {
                            borrower: {
                                select: {
                                    id: true,
                                    email: true,
                                    firstName: true,
                                    lastName: true,
                                    contactNumber: true,
                                },
                            },
                        },
                    },
                    listing: true,
                },
            });
        } else if (role === 'borrower') {
            orders = await prisma.order.findMany({
                where: {
                    borrowerId: userId,
                    ...(orderStatus && { orderStatus: orderStatus }),
                },
                include: {
                    offer: {
                        include: {
                            lender: {
                                select: {
                                    id: true,
                                    email: true,
                                    firstName: true,
                                    lastName: true,
                                    contactNumber: true,
                                },
                            },
                        },
                    },
                    listing: true,
                },
            });
        } else {
            orders = await prisma.order.findMany({
                where: {
                    OR: [
                        {
                            lenderId: userId,
                        },
                        {
                            borrowerId: userId,
                        },
                    ],
                    ...(orderStatus && { orderStatus: orderStatus }),
                },
                include: {
                    offer: {
                        include: {
                            lender: {
                                select: {
                                    id: true,
                                    email: true,
                                    firstName: true,
                                    lastName: true,
                                    contactNumber: true,
                                },
                            },
                            borrower: {
                                select: {
                                    id: true,
                                    email: true,
                                    firstName: true,
                                    lastName: true,
                                    contactNumber: true,
                                },
                            },
                        },
                    },
                },
            });
        }
        return orders;
    } catch (error) {
        console.error(`Error fetching ${role} orders for user with ID ${userId}:`, error);
        throw error;
    }
};

export const updateOrder = async (orderId: number, updatedOrder: UpdateOrderDTO) => {
    try {
        let order;
        order = await prisma.order.findUnique({
            where: {
                id: orderId,
            },
            include: {
                offer: {
                    include: {
                        listing: true,
                    },
                },
            },
        });
        if (!order) {
            throw new NotFoundError(`Order with ID ${orderId} does not exist.`);
        } else if (order.orderStatus === OrderStatus.COMPLETED) {
            throw new BadRequestError(`Order with ID ${orderId} has already been completed.`);
        } else if (order.orderStatus === OrderStatus.CANCELLED) {
            throw new BadRequestError(`Order with ID ${orderId} has already been cancelled.`);
        }

        if (updatedOrder.data.orderStatus === OrderStatus.COLLECTED) {
            if (order.orderStatus !== OrderStatus.CONFIRMED) {
                throw new BadRequestError(`Order with ID ${orderId} has not been confirmed.`);
            }
            if (order.offer.startDate > new Date()) {
                throw new BadRequestError(`Collection date for order with ID ${orderId} is not yet due.`);
            }
            if (order.offer.endDate < new Date()) {
                await prisma.order.update({
                    where: {
                        id: orderId
                    },
                    data: {
                        orderStatus: OrderStatus.CANCELLED,
                    },
                });
                throw new BadRequestError(`Return date for order with ID ${orderId} has already passed.`);
            }
            if (order.offer.listing.listingStatus === ListingStatus.ON_LOAN) {
                throw new BadRequestError(`Listing with ID ${order.offer.listing.id} is currently out on loan.`);
            } else if (order.offer.listing.listingStatus === ListingStatus.AVAILABLE) {
                await prisma.listing.update({
                    where: {
                        id: order.offer.listing.id,
                    },
                    data: {
                        listingStatus: ListingStatus.ON_LOAN,
                    },
                });
            }
            order = await prisma.order.update({
                where: {
                    id: orderId
                },
                data: {
                    collectionDate: new Date(),
                },
            });
        } else if (updatedOrder.data.orderStatus === OrderStatus.RETURNED) {
            if (order.orderStatus !== OrderStatus.COLLECTED) {
                throw new BadRequestError(`Order with ID ${orderId} cannot be returned. Current status is ${order.orderStatus}.`);
            }
            if (order.offer.listing.listingStatus === ListingStatus.ON_LOAN) {
                await prisma.listing.update({
                    where: {
                        id: order.offer.listing.id,
                    },
                    data: {
                        listingStatus: ListingStatus.AVAILABLE,
                    },
                });
            }
            order = await prisma.order.update({
                where: {
                    id: orderId
                },
                data: {
                    returnDate: new Date(),
                },
            });
        } else if (updatedOrder.data.orderStatus === OrderStatus.COMPLETED) {
            if (order.orderStatus !== OrderStatus.RETURNED) {
                throw new BadRequestError(`Order with ID ${orderId} cannot be completed. Current status is ${order.orderStatus}.`);
            }
        }

        await updatedOrder.validate();
        order = await prisma.order.update({
            where: {
                id: orderId
            },
            data: updatedOrder.data,
            include: {
                offer: {
                    include: {
                        listing: true,
                    },
                },
            },
        });
        return order;
    } catch (error) {
        console.error(`Error updating order with ID ${orderId}`, error);
        if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        throw error;
    }
};

export const deleteOrder = async (orderId: number) => {
    try {
        const existingOrder = await prisma.order.findUnique({
            where: {
                id: orderId,
            },
        });
        if (!existingOrder) {
            throw new NotFoundError(`Order with ID ${orderId} does not exist.`);
        } else if (existingOrder.orderStatus !== OrderStatus.CONFIRMED) {
            throw new BadRequestError(`Order with ID ${orderId} cannot be deleted. Current status is ${existingOrder.orderStatus}.`);
        }

        const order = await prisma.order.update({
            where: {
                id: orderId
            },
            data: {
                orderStatus: OrderStatus.CANCELLED,
            },
        });
        return order;
    } catch (error) {
        console.error(`Error deleting order with ID ${orderId}:`, error);
        throw error;
    }
};
