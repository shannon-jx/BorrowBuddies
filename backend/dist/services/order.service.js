"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteOrder = exports.updateOrder = exports.getUserOrders = exports.getOrderById = exports.getOrders = exports.createOrder = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const client_1 = require("@prisma/client");
const library_1 = require("@prisma/client/runtime/library");
const error_utils_1 = require("../utils/error.utils");
const createOrder = (offerId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const offer = yield prismaclient_utils_1.default.offer.findUnique({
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
            throw new error_utils_1.NotFoundError(`Offer with ID ${offerId} does not exist.`);
        }
        else if (offer.offerStatus !== client_1.OfferStatus.ACCEPTED) {
            throw new error_utils_1.BadRequestError(`Offer with ID ${offerId} has offer status of ${offer.offerStatus}.`);
        }
        const existingOrder = yield prismaclient_utils_1.default.order.findFirst({
            where: {
                offerId: offerId,
            },
        });
        if (existingOrder) {
            throw new error_utils_1.ConflictError(`Order already exists for offer with ID ${offerId}.`);
        }
        const lender = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: offer.lender.id,
            },
        });
        if (!lender || lender.accountStatus !== client_1.AccountStatus.ACTIVE) {
            yield prismaclient_utils_1.default.offer.update({
                where: {
                    id: offerId
                },
                data: {
                    offerStatus: client_1.OfferStatus.BLOCKED,
                },
            });
            throw new error_utils_1.NotFoundError(`Lender with ID ${offer.id} does not exist or is banned. Offer has been blocked.`);
        }
        const borrower = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: offer.borrower.id,
            },
        });
        if (!borrower || borrower.accountStatus !== client_1.AccountStatus.ACTIVE) {
            yield prismaclient_utils_1.default.offer.update({
                where: {
                    id: offerId
                },
                data: {
                    offerStatus: client_1.OfferStatus.BLOCKED,
                },
            });
            throw new error_utils_1.NotFoundError(`Borrower with ID ${offer.id} does not exist or is banned. Offer has been blocked.`);
        }
        yield prismaclient_utils_1.default.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
            const order = yield tx.order.create({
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
            yield tx.offer.update({
                where: {
                    id: offerId
                },
                data: {
                    orderId: order.id,
                },
            });
            return order;
        }));
    }
    catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
});
exports.createOrder = createOrder;
const getOrders = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orders = yield prismaclient_utils_1.default.order.findMany({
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
    }
    catch (error) {
        console.error('Error fetching orders:', error);
        throw error;
    }
});
exports.getOrders = getOrders;
const getOrderById = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const order = yield prismaclient_utils_1.default.order.findUnique({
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
            throw new error_utils_1.NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        return order;
    }
    catch (error) {
        console.error(`Error fetching order with ID ${orderId}:`, error);
        throw error;
    }
});
exports.getOrderById = getOrderById;
const getUserOrders = (userId, role, orderStatus) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        let orders;
        if (role === 'lender') {
            orders = yield prismaclient_utils_1.default.order.findMany({
                where: Object.assign({ lenderId: userId }, (orderStatus && { orderStatus: orderStatus })),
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
        }
        else if (role === 'borrower') {
            orders = yield prismaclient_utils_1.default.order.findMany({
                where: Object.assign({ borrowerId: userId }, (orderStatus && { orderStatus: orderStatus })),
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
        }
        else {
            orders = yield prismaclient_utils_1.default.order.findMany({
                where: Object.assign({ OR: [
                        {
                            lenderId: userId,
                        },
                        {
                            borrowerId: userId,
                        },
                    ] }, (orderStatus && { orderStatus: orderStatus })),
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
    }
    catch (error) {
        console.error(`Error fetching ${role} orders for user with ID ${userId}:`, error);
        throw error;
    }
});
exports.getUserOrders = getUserOrders;
const updateOrder = (orderId, updatedOrder) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        let order;
        order = yield prismaclient_utils_1.default.order.findUnique({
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
            throw new error_utils_1.NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        else if (order.orderStatus === client_1.OrderStatus.COMPLETED) {
            throw new error_utils_1.BadRequestError(`Order with ID ${orderId} has already been completed.`);
        }
        else if (order.orderStatus === client_1.OrderStatus.CANCELLED) {
            throw new error_utils_1.BadRequestError(`Order with ID ${orderId} has already been cancelled.`);
        }
        if (updatedOrder.data.orderStatus === client_1.OrderStatus.COLLECTED) {
            if (order.orderStatus !== client_1.OrderStatus.CONFIRMED) {
                throw new error_utils_1.BadRequestError(`Order with ID ${orderId} has not been confirmed.`);
            }
            if (order.offer.startDate > new Date()) {
                throw new error_utils_1.BadRequestError(`Collection date for order with ID ${orderId} is not yet due.`);
            }
            if (order.offer.endDate < new Date()) {
                yield prismaclient_utils_1.default.order.update({
                    where: {
                        id: orderId
                    },
                    data: {
                        orderStatus: client_1.OrderStatus.CANCELLED,
                    },
                });
                throw new error_utils_1.BadRequestError(`Return date for order with ID ${orderId} has already passed.`);
            }
            if (order.offer.listing.listingStatus === client_1.ListingStatus.ON_LOAN) {
                throw new error_utils_1.BadRequestError(`Listing with ID ${order.offer.listing.id} is currently out on loan.`);
            }
            else if (order.offer.listing.listingStatus === client_1.ListingStatus.AVAILABLE) {
                yield prismaclient_utils_1.default.listing.update({
                    where: {
                        id: order.offer.listing.id,
                    },
                    data: {
                        listingStatus: client_1.ListingStatus.ON_LOAN,
                    },
                });
            }
            order = yield prismaclient_utils_1.default.order.update({
                where: {
                    id: orderId
                },
                data: {
                    collectionDate: new Date(),
                },
            });
        }
        else if (updatedOrder.data.orderStatus === client_1.OrderStatus.RETURNED) {
            if (order.orderStatus !== client_1.OrderStatus.COLLECTED) {
                throw new error_utils_1.BadRequestError(`Order with ID ${orderId} cannot be returned. Current status is ${order.orderStatus}.`);
            }
            if (order.offer.listing.listingStatus === client_1.ListingStatus.ON_LOAN) {
                yield prismaclient_utils_1.default.listing.update({
                    where: {
                        id: order.offer.listing.id,
                    },
                    data: {
                        listingStatus: client_1.ListingStatus.AVAILABLE,
                    },
                });
            }
            order = yield prismaclient_utils_1.default.order.update({
                where: {
                    id: orderId
                },
                data: {
                    returnDate: new Date(),
                },
            });
        }
        else if (updatedOrder.data.orderStatus === client_1.OrderStatus.COMPLETED) {
            if (order.orderStatus !== client_1.OrderStatus.RETURNED) {
                throw new error_utils_1.BadRequestError(`Order with ID ${orderId} cannot be completed. Current status is ${order.orderStatus}.`);
            }
        }
        yield updatedOrder.validate();
        order = yield prismaclient_utils_1.default.order.update({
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
    }
    catch (error) {
        console.error(`Error updating order with ID ${orderId}`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new error_utils_1.NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        throw error;
    }
});
exports.updateOrder = updateOrder;
const deleteOrder = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const existingOrder = yield prismaclient_utils_1.default.order.findUnique({
            where: {
                id: orderId,
            },
        });
        if (!existingOrder) {
            throw new error_utils_1.NotFoundError(`Order with ID ${orderId} does not exist.`);
        }
        else if (existingOrder.orderStatus !== client_1.OrderStatus.CONFIRMED) {
            throw new error_utils_1.BadRequestError(`Order with ID ${orderId} cannot be deleted. Current status is ${existingOrder.orderStatus}.`);
        }
        const order = yield prismaclient_utils_1.default.order.update({
            where: {
                id: orderId
            },
            data: {
                orderStatus: client_1.OrderStatus.CANCELLED,
            },
        });
        return order;
    }
    catch (error) {
        console.error(`Error deleting order with ID ${orderId}:`, error);
        throw error;
    }
});
exports.deleteOrder = deleteOrder;
