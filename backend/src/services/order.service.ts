import prisma from "../utils/prismaclient.utils";

import CreateOrderDTO from "../dto/create.order.dto";
import UpdateOrderDTO from "../dto/update.order.dto";

export const createOrder = async (newOrder: CreateOrderDTO) => {
    try {
        const order = await prisma.order.create({
            data: newOrder.data,
        });
        return order;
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
                        lender: true,
                        borrower: true,
                    }
                }
            }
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
            }
        });
        return order;
    } catch (error) {
        console.error(`Error fetching order with ID ${orderId}:`, error);
        throw error;
    }
};

export const updateOrder = async (orderId: number, updatedOrder: UpdateOrderDTO) => {
    try {
        const order = await prisma.order.update({
            where: { id: orderId },
            data: updatedOrder.data,
        });
        return order;
    } catch (error) {
        console.error(`Error updating order with ID ${orderId}`, error);
        throw error;
    }
};