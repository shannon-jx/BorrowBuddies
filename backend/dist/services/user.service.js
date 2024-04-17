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
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getUsers = exports.loginUser = exports.createUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prismaclient_utils_1 = __importDefault(require("../utils/prismaclient.utils"));
const client_1 = require("@prisma/client");
const library_1 = require("@prisma/client/runtime/library");
const error_utils_1 = require("../utils/error.utils");
const createUser = (newUser) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield newUser.validate();
        yield newUser.hashPassword();
        const user = yield prismaclient_utils_1.default.user.create({
            data: newUser.data,
            select: {
                id: true,
                username: true,
                email: true,
                firstName: true,
                lastName: true,
            }
        });
        return user;
    }
    catch (error) {
        console.error('Error creating user:', error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2002') {
            let message = 'A user with the given details already exists.';
            if (error.meta && typeof error.meta.target === 'string') {
                message = `A user with that ${error.meta.target} already exists.`;
            }
            else if (error.meta && Array.isArray(error.meta.target)) {
                const fields = error.meta.target.join(', ');
                message = `A user with that ${fields} already exists.`;
            }
            throw new error_utils_1.ConflictError(message);
        }
        throw error;
    }
});
exports.createUser = createUser;
const loginUser = (email, password) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                email: email,
            },
        });
        if (!user) {
            throw new error_utils_1.NotFoundError('User with that email does not exist.');
        }
        const passwordMatch = yield bcryptjs_1.default.compare(password, user.password);
        if (!passwordMatch && password !== user.password) {
            throw new error_utils_1.BadRequestError('Incorrect password.');
        }
        return {
            id: user.id,
            username: user.username,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            profilePicture: user.profilePicture,
            accountStatus: user.accountStatus,
        };
    }
    catch (error) {
        console.error('Error logging in user:', error);
        throw error;
    }
});
exports.loginUser = loginUser;
const getUsers = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield prismaclient_utils_1.default.user.findMany();
        return users;
    }
    catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
});
exports.getUsers = getUsers;
const getUserById = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist`);
        }
        return user;
    }
    catch (error) {
        console.error(`Error fetching user with ID ${userId}:`, error);
        throw error;
    }
});
exports.getUserById = getUserById;
const updateUser = (userId, updatedUser) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield updatedUser.validate();
        const user = yield prismaclient_utils_1.default.user.update({
            where: {
                id: userId
            },
            data: updatedUser.data,
        });
        return user;
    }
    catch (error) {
        console.error(`Error updating user with ID ${userId}:`, error);
        if (error instanceof library_1.PrismaClientKnownRequestError && error.code === 'P2025') {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        throw error;
    }
});
exports.updateUser = updateUser;
const deleteUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const existingUser = yield prismaclient_utils_1.default.user.findUnique({
            where: {
                id: userId,
            },
            include: {
                ordersAsLender: true,
                ordersAsBorrower: true,
            },
        });
        if (!existingUser) {
            throw new error_utils_1.NotFoundError(`User with ID ${userId} does not exist.`);
        }
        if (existingUser.accountStatus === client_1.AccountStatus.BANNED) {
            throw new error_utils_1.ConflictError(`User with ID ${userId} is banned and cannot be deleted.`);
        }
        const activeOrders = [...existingUser.ordersAsLender, ...existingUser.ordersAsBorrower].some(order => order.orderStatus !== client_1.OrderStatus.COMPLETED && order.orderStatus !== client_1.OrderStatus.CANCELLED);
        if (activeOrders) {
            throw new error_utils_1.ConflictError(`User with ID ${userId} has active orders and cannot be deleted.`);
        }
        const user = yield prismaclient_utils_1.default.user.update({
            where: {
                id: userId,
            },
            data: {
                accountStatus: client_1.AccountStatus.INACTIVE,
            },
        });
        yield prismaclient_utils_1.default.listing.updateMany({
            where: {
                userId: userId,
            },
            data: {
                listingStatus: client_1.ListingStatus.DELETED,
            },
        });
        return user;
    }
    catch (error) {
        console.error(`Error deleting user with ID ${userId}:`, error);
        throw error;
    }
});
exports.deleteUser = deleteUser;
