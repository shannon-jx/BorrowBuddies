import express, { Request, Response, NextFunction } from 'express';
import asyncWrapper from '../../utils/asyncWrapper';

import { createOrder, getOrderById, getOrders, updateOrder } from '../../services/order.service';
import CreateOrderDTO from '../../dto/create.order.dto';
import UpdateOrderDTO from '../../dto/update.order.dto';

const router = express.Router();

router.post('/orders', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const createOrderDTO = new CreateOrderDTO(req.body);
    const order = await createOrder(createOrderDTO);
    res.status(201).json({ order });
}));

router.get('/orders', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const orders = await getOrders();
    res.status(200).json({ orders });
}));

router.get('/orders/:orderId', asyncWrapper(async (req: Request, res: Response, next: NextFunction) => {
    const orderId = parseInt(req.params.orderId);
    const order = await getOrderById(orderId);
    if (order) {
        res.status(200).json({ order });
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
}));

router.put('/orders/:orderId', asyncWrapper(async (req: Request, res: Response) => {
    const orderId = parseInt(req.params.orderId);
    const updateOrderDTO = new UpdateOrderDTO(req.body);
    const updatedOrder = await updateOrder(orderId, updateOrderDTO);
    res.status(200).json({ order: updatedOrder });
}));

export default router;
