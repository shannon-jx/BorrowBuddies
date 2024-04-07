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
var _a, _b;
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const asyncwrapper_utils_1 = __importDefault(require("../../utils/asyncwrapper.utils"));
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const crypto_1 = __importDefault(require("crypto"));
const multer_1 = __importDefault(require("multer"));
const image_service_1 = require("../../services/image.service");
const error_utils_1 = require("../../utils/error.utils");
require('dotenv').config();
const s3Client = new client_s3_1.S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: (_a = process.env.AWS_ACCESS_KEY_ID) !== null && _a !== void 0 ? _a : '',
        secretAccessKey: (_b = process.env.AWS_SECRET_ACCESS_KEY) !== null && _b !== void 0 ? _b : '',
    },
});
const router = express_1.default.Router();
const storage = multer_1.default.memoryStorage();
const upload = (0, multer_1.default)({ storage });
router.post('/images/users/:userId', upload.single('image'), (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _c;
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
    let updatedUser;
    try {
        if (!req.file) {
            throw new error_utils_1.BadRequestError('No image uploaded');
        }
        const imageName = (_c = yield (0, image_service_1.getUserImageByUserId)(userId)) !== null && _c !== void 0 ? _c : crypto_1.default.randomBytes(32).toString('hex');
        updatedUser = yield (0, image_service_1.createUserImage)(userId, imageName);
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
        };
        const command = new client_s3_1.PutObjectCommand(params);
        yield s3Client.send(command);
    }
    catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
    res.status(201).json({ user: updatedUser });
})));
router.get('/images/users', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const imageName = yield (0, image_service_1.getUserImages)();
    const signedUrls = yield Promise.all(imageName
        .filter((imageName) => imageName !== null)
        .map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(s3Client, command, { expiresIn: 3600 });
    })));
    res.status(200).json({ images: signedUrls });
})));
router.get('/images/users/:userId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const imageName = yield (0, image_service_1.getUserImageByUserId)(userId);
    if (!imageName) {
        throw new error_utils_1.BadRequestError('User has no profile picture.');
    }
    const command = new client_s3_1.GetObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: imageName,
    });
    const signedUrl = yield (0, s3_request_presigner_1.getSignedUrl)(s3Client, command, { expiresIn: 3600 });
    res.status(200).json({ image: signedUrl });
})));
router.delete('/images/users', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const imageNames = yield (0, image_service_1.getUserImages)();
    yield Promise.all(imageNames
        .filter((imageName) => imageName !== null)
        .map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        };
        const command = new client_s3_1.DeleteObjectCommand(params);
        yield s3Client.send(command);
    })));
    yield (0, image_service_1.deleteUserImages)();
    res.status(204).send();
})));
router.delete('/images/users/:userId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const imageName = yield (0, image_service_1.getUserImageByUserId)(userId);
    if (!imageName) {
        throw new error_utils_1.BadRequestError('User has no profile picture.');
    }
    const params = {
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: imageName,
    };
    const command = new client_s3_1.DeleteObjectCommand(params);
    yield s3Client.send(command);
    yield (0, image_service_1.deleteUserImageByUserId)(userId);
    res.status(204).send();
})));
router.post('/images/listings/:listingId', upload.single('image'), (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new error_utils_1.BadRequestError('Invalid listing ID.');
        }
    }
    catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    let updatedListing;
    try {
        if (!req.file) {
            throw new error_utils_1.BadRequestError('No image uploaded');
        }
        const imageName = crypto_1.default.randomBytes(32).toString('hex');
        updatedListing = yield (0, image_service_1.createListingImage)(listingId, imageName);
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
        };
        const command = new client_s3_1.PutObjectCommand(params);
        yield s3Client.send(command);
    }
    catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
    res.status(201).json({ listing: updatedListing });
})));
router.get('/images/listings', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingImages = yield (0, image_service_1.getListingImages)();
    const signedUrls = yield Promise.all(listingImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(s3Client, command, { expiresIn: 3600 });
    })));
    res.status(200).json({ images: signedUrls });
})));
router.get('/images/listings/:listingId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new error_utils_1.BadRequestError('Invalid listing ID.');
        }
    }
    catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    const listingImages = yield (0, image_service_1.getListingImagesByListingId)(listingId);
    const signedUrls = yield Promise.all(listingImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(s3Client, command, { expiresIn: 3600 });
    })));
    res.status(200).json({ images: signedUrls });
})));
router.delete('/images/listings', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingImages = yield (0, image_service_1.getListingImages)();
    yield (0, image_service_1.deleteListingImages)();
    try {
        yield Promise.all(listingImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
            const params = {
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: imageName,
            };
            const command = new client_s3_1.DeleteObjectCommand(params);
            yield s3Client.send(command);
        })));
    }
    catch (error) {
        console.error('Error deleting images:', error);
        throw error;
    }
    res.status(204).send();
})));
router.delete('/images/listings/:listingId', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new error_utils_1.BadRequestError('Invalid listing ID.');
        }
    }
    catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    const listingImages = yield (0, image_service_1.getListingImagesByListingId)(listingId);
    yield (0, image_service_1.deleteListingImagesByListingId)(listingId);
    try {
        yield Promise.all(listingImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
            const params = {
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: imageName,
            };
            const command = new client_s3_1.DeleteObjectCommand(params);
            yield s3Client.send(command);
        })));
    }
    catch (error) {
        console.error('Error deleting images:', error);
        throw error;
    }
    res.status(204).send();
})));
router.post('/images/orders/:orderId/collection', upload.single('image'), (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    let updatedOrder;
    try {
        if (!req.file) {
            throw new error_utils_1.BadRequestError('No image uploaded');
        }
        const imageName = crypto_1.default.randomBytes(32).toString('hex');
        updatedOrder = yield (0, image_service_1.createCollectionOrderImage)(orderId, imageName);
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
        };
        const command = new client_s3_1.PutObjectCommand(params);
        yield s3Client.send(command);
    }
    catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
    res.status(201).json({ order: updatedOrder });
})));
router.get('/images/orders/collection', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const collectionOrderImages = yield (0, image_service_1.getCollectionOrderImages)();
    const signedUrls = yield Promise.all(collectionOrderImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(s3Client, command, { expiresIn: 3600 });
    })));
    res.status(200).json({ images: signedUrls });
})));
router.get('/images/orders/:orderId/collection', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const collectionOrderImages = yield (0, image_service_1.getCollectionOrderImagesByOrderId)(orderId);
    const signedUrls = yield Promise.all(collectionOrderImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(s3Client, command, { expiresIn: 3600 });
    })));
    res.status(200).json({ images: signedUrls });
})));
router.delete('/images/orders/collection', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const collectionOrderImages = yield (0, image_service_1.getCollectionOrderImages)();
    yield Promise.all(collectionOrderImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        };
        const command = new client_s3_1.DeleteObjectCommand(params);
        yield s3Client.send(command);
    })));
    yield (0, image_service_1.deleteCollectionOrderImages)();
    res.status(204).send();
})));
router.delete('/images/orders/:orderId/collection', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const collectionOrderImages = yield (0, image_service_1.getCollectionOrderImagesByOrderId)(orderId);
    yield (0, image_service_1.deleteCollectionOrderImagesByOrderId)(orderId);
    yield Promise.all(collectionOrderImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        };
        const command = new client_s3_1.DeleteObjectCommand(params);
        yield s3Client.send(command);
    })));
    res.status(204).send();
})));
router.post('/images/orders/:orderId/return', upload.single('image'), (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    let updatedOrder;
    try {
        if (!req.file) {
            throw new error_utils_1.BadRequestError('No image uploaded');
        }
        const imageName = crypto_1.default.randomBytes(32).toString('hex');
        updatedOrder = yield (0, image_service_1.createReturnOrderImage)(orderId, imageName);
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
        };
        const command = new client_s3_1.PutObjectCommand(params);
        yield s3Client.send(command);
    }
    catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
    res.status(201).json({ order: updatedOrder });
})));
router.get('/images/orders/return', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const returnOrderImages = yield (0, image_service_1.getReturnOrderImages)();
    const signedUrls = yield Promise.all(returnOrderImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(s3Client, command, { expiresIn: 3600 });
    })));
    res.status(200).json({ images: signedUrls });
})));
router.get('/images/orders/:orderId/return', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const returnOrderImages = yield (0, image_service_1.getReturnOrderImagesByOrderId)(orderId);
    const signedUrls = yield Promise.all(returnOrderImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const command = new client_s3_1.GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(s3Client, command, { expiresIn: 3600 });
    })));
    res.status(200).json({ images: signedUrls });
})));
router.delete('/images/orders/return', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const returnOrderImages = yield (0, image_service_1.getReturnOrderImages)();
    yield Promise.all(returnOrderImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        };
        const command = new client_s3_1.DeleteObjectCommand(params);
        yield s3Client.send(command);
    })));
    yield (0, image_service_1.deleteReturnOrderImages)();
    res.status(204).send();
})));
router.delete('/images/orders/:orderId/return', (0, asyncwrapper_utils_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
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
    const returnOrderImages = yield (0, image_service_1.getReturnOrderImagesByOrderId)(orderId);
    yield (0, image_service_1.deleteReturnOrderImagesByOrderId)(orderId);
    yield Promise.all(returnOrderImages.map((imageName) => __awaiter(void 0, void 0, void 0, function* () {
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        };
        const command = new client_s3_1.DeleteObjectCommand(params);
        yield s3Client.send(command);
    })));
    res.status(204).send();
})));
exports.default = router;
