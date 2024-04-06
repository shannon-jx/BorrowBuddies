import express, { Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncwrapper.utils';

import UpdateOrderDTO from '../../dto/update.order.dto';
import { deleteOrder, getOrderById, getOrders, updateOrder } from '../../services/order.service';
import { BadRequestError } from '../../utils/error.utils';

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
