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
const create_order_dto_1 = __importDefault(require("../../dto/create.order.dto"));
const update_order_dto_1 = __importDefault(require("../../dto/update.order.dto"));
const order_service_1 = require("../../services/order.service");
const router = express_1.default.Router();
router.post('/orders', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const createOrderDTO = new create_order_dto_1.default(req.body);
    const order = yield (0, order_service_1.createOrder)(createOrderDTO);
    res.status(201).json({ order });
})));
router.get('/orders', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const orders = yield (0, order_service_1.getOrders)();
    res.status(200).json({ orders });
})));
router.get('/orders/:orderId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const orderId = parseInt(req.params.orderId);
    const order = yield (0, order_service_1.getOrderById)(orderId);
    if (order) {
        res.status(200).json({ order });
    }
    else {
        res.status(404).json({ message: 'Order not found' });
    }
})));
router.put('/orders/:orderId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const orderId = parseInt(req.params.orderId);
    const updateOrderDTO = new update_order_dto_1.default(req.body);
    const updatedOrder = yield (0, order_service_1.updateOrder)(orderId, updateOrderDTO);
    res.status(200).json({ order: updatedOrder });
})));
exports.default = router;
