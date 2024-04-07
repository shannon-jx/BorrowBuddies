import express, { Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncwrapper.utils';

import UpdateOrderDTO from '../../dto/update.order.dto';
import { deleteOrder, getOrderById, getOrders, getUserOrders, updateOrder } from '../../services/order.service';
import { BadRequestError } from '../../utils/error.utils';
import { OrderStatus } from '@prisma/client';

const router = express.Router();

router.get('/orders', asyncWrapper(async (req: Request, res: Response) => {
    const orders = await getOrders();
    res.status(200).json({ orders });
}));

router.get('/orders/:orderId', asyncWrapper(async (req: Request, res: Response) => {
    const orderId = parseInt(req.params.orderId);
    try {
        if (isNaN(orderId)) {
            throw new BadRequestError('Invalid order ID.');
        }
    } catch (error) {
        console.error('Error parsing order ID:', error);
        throw error;
    }
    const order = await getOrderById(orderId);
    res.status(200).json({ order });
}));

router.get('/users/:userId/orders/lender', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const orders = await getUserOrders(userId, 'lender');
    res.status(200).json({ orders });
}));

router.get('/users/:userId/orders/borrower', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const orders = await getUserOrders(userId, 'borrower');
    res.status(200).json({ orders });
}));

router.get('/users/:userId/orders/lender/:orderStatus', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    const orderStatus = req.params.orderStatus.toUpperCase();
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        } else if (!Object.values(OrderStatus).includes(orderStatus as any)) {
            throw new BadRequestError(`Invalid order status. Order status must be one of ${Object.values(OrderStatus)}`);
        }
    } catch (error) {
        console.error('Error parsing user ID or order status:', error);
        throw error;
    }
    const orders = await getUserOrders(userId, 'lender', orderStatus as OrderStatus);
    res.status(200).json({ orders });
}));

router.get('/users/:userId/orders/borrower/:orderStatus', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    const orderStatus = req.params.orderStatus.toUpperCase();
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        } else if (!Object.values(OrderStatus).includes(orderStatus as any)) {
            throw new BadRequestError(`Invalid order status. Order status must be one of ${Object.values(OrderStatus)}`);
        }
    } catch (error) {
        console.error('Error parsing user ID or order status:', error);
        throw error;
    }
    const orders = await getUserOrders(userId, 'borrower', orderStatus as OrderStatus);
    res.status(200).json({ orders });
}));

router.get('/users/:userId/orders/:orderStatus', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    const orderStatus = req.params.orderStatus.toUpperCase();
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        } else if (!Object.values(OrderStatus).includes(orderStatus as any)) {
            throw new BadRequestError(`Invalid order status. Order status must be one of ${Object.values(OrderStatus)}`);
        }
    } catch (error) {
        console.error('Error parsing user ID or order status:', error);
        throw error;
    }
    const orders = await getUserOrders(userId, undefined, orderStatus as OrderStatus);
    res.status(200).json({ orders });
}));

router.get('/users/:userId/orders', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const orders = await getUserOrders(userId);
    res.status(200).json({ orders });
}));

router.put('/orders/:orderId', asyncWrapper(async (req: Request, res: Response) => {
    const orderId = parseInt(req.params.orderId);
    try {
        if (isNaN(orderId)) {
            throw new BadRequestError('Invalid order ID.');
        }
    } catch (error) {
        console.error('Error parsing order ID:', error);
        throw error;
    }
    const updateOrderDTO = new UpdateOrderDTO(req.body);
    const updatedOrder = await updateOrder(orderId, updateOrderDTO);
    res.status(200).json({ order: updatedOrder });
}));

router.delete('/orders/:orderId', asyncWrapper(async (req: Request, res: Response) => {
    const orderId = parseInt(req.params.orderId);
    try {
        if (isNaN(orderId)) {
            throw new BadRequestError('Invalid order ID.');
        }
    } catch (error) {
        console.error('Error parsing order ID:', error);
        throw error;
    }
    const cancelledOrder = await deleteOrder(orderId);
    res.status(200).json({ order: cancelledOrder });
}));

export default router;
