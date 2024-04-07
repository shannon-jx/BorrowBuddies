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
const express_1 = __importDefault(require("express"));
const asyncwrapper_utils_1 = __importDefault(require("../../utils/asyncwrapper.utils"));
const update_order_dto_1 = __importDefault(require("../../dto/update.order.dto"));
const order_service_1 = require("../../services/order.service");
const error_utils_1 = require("../../utils/error.utils");
const client_1 = require("@prisma/client");
const router = express_1.default.Router();
router.get('/orders', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const orders = yield (0, order_service_1.getOrders)();
    res.status(200).json({ orders });
})));
router.get('/orders/:orderId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const orderId = parseInt(req.params.orderId);
    try {
        if (isNaN(orderId)) {
            throw new error_utils_1.BadRequestError('Invalid order ID.');
        }
    }
    catch (error) {
        console.error('Error parsing order ID:', error);
        throw error;
    }
    const order = yield (0, order_service_1.getOrderById)(orderId);
    res.status(200).json({ order });
})));
router.get('/users/:userId/orders/lender', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
    }
    catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const orders = yield (0, order_service_1.getUserOrders)(userId, 'lender');
    res.status(200).json({ orders });
})));
router.get('/users/:userId/orders/borrower', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
    }
    catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const orders = yield (0, order_service_1.getUserOrders)(userId, 'borrower');
    res.status(200).json({ orders });
})));
router.get('/users/:userId/orders/lender/:orderStatus', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    const orderStatus = req.params.orderStatus.toUpperCase();
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
        else if (!Object.values(client_1.OrderStatus).includes(orderStatus)) {
            throw new error_utils_1.BadRequestError(`Invalid order status. Order status must be one of ${Object.values(client_1.OrderStatus)}`);
        }
    }
    catch (error) {
        console.error('Error parsing user ID or order status:', error);
        throw error;
    }
    const orders = yield (0, order_service_1.getUserOrders)(userId, 'lender', orderStatus);
    res.status(200).json({ orders });
})));
router.get('/users/:userId/orders/borrower/:orderStatus', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    const orderStatus = req.params.orderStatus.toUpperCase();
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
        else if (!Object.values(client_1.OrderStatus).includes(orderStatus)) {
            throw new error_utils_1.BadRequestError(`Invalid order status. Order status must be one of ${Object.values(client_1.OrderStatus)}`);
        }
    }
    catch (error) {
        console.error('Error parsing user ID or order status:', error);
        throw error;
    }
    const orders = yield (0, order_service_1.getUserOrders)(userId, 'borrower', orderStatus);
    res.status(200).json({ orders });
})));
router.get('/users/:userId/orders/:orderStatus', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    const orderStatus = req.params.orderStatus.toUpperCase();
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
        else if (!Object.values(client_1.OrderStatus).includes(orderStatus)) {
            throw new error_utils_1.BadRequestError(`Invalid order status. Order status must be one of ${Object.values(client_1.OrderStatus)}`);
        }
    }
    catch (error) {
        console.error('Error parsing user ID or order status:', error);
        throw error;
    }
    const orders = yield (0, order_service_1.getUserOrders)(userId, undefined, orderStatus);
    res.status(200).json({ orders });
})));
router.get('/users/:userId/orders', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new error_utils_1.BadRequestError('Invalid user ID.');
        }
    }
    catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const orders = yield (0, order_service_1.getUserOrders)(userId);
    res.status(200).json({ orders });
})));
router.put('/orders/:orderId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const orderId = parseInt(req.params.orderId);
    try {
        if (isNaN(orderId)) {
            throw new error_utils_1.BadRequestError('Invalid order ID.');
        }
    }
    catch (error) {
        console.error('Error parsing order ID:', error);
        throw error;
    }
    const updateOrderDTO = new update_order_dto_1.default(req.body);
    const updatedOrder = yield (0, order_service_1.updateOrder)(orderId, updateOrderDTO);
    res.status(200).json({ order: updatedOrder });
})));
router.delete('/orders/:orderId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const orderId = parseInt(req.params.orderId);
    try {
        if (isNaN(orderId)) {
            throw new error_utils_1.BadRequestError('Invalid order ID.');
        }
    }
    catch (error) {
        console.error('Error parsing order ID:', error);
        throw error;
    }
    const cancelledOrder = yield (0, order_service_1.deleteOrder)(orderId);
    res.status(200).json({ order: cancelledOrder });
})));
exports.default = router;
