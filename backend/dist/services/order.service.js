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
exports.updateOrder = exports.getOrderById = exports.getOrders = exports.createOrder = void 0;
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const createOrder = (newOrder) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const order = yield prismaclient_utils_1.default.order.create({
            data: newOrder.data,
        });
        return order;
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
                        lender: true,
                        borrower: true,
                    }
                }
            }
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
            }
        });
        return order;
    }
    catch (error) {
        console.error(`Error fetching order with ID ${orderId}:`, error);
        throw error;
    }
});
exports.getOrderById = getOrderById;
const updateOrder = (orderId, updatedOrder) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const order = yield prismaclient_utils_1.default.order.update({
            where: { id: orderId },
            data: updatedOrder.data,
        });
        return order;
    }
    catch (error) {
        console.error(`Error updating order with ID ${orderId}`, error);
        throw error;
    }
});
exports.updateOrder = updateOrder;
