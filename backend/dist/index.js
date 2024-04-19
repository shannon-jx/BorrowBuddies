"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = __importDefault(require("./api/routes/routes"));
const error_utils_1 = __importDefault(require("./utils/error.utils"));
require('dotenv').config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/test', (req, res) => {
    console.log('Test endpoint hit');
    res.status(200).json({ message: 'Test endpoint is working' });
});
app.use('/api', routes_1.default);
app.get('/', (req, res) => {
    res.json({ status: 'API is running' });
});
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});
app.use((err, req, res, next) => {
    if (err instanceof error_utils_1.default) {
        const status = err.statusCode || 500;
        const message = err.message || 'Something went wrong';
        const errorDetails = err.errorDetails;
        return res.status(status).json(Object.assign({ status: 'error', message }, (errorDetails ? { errorDetails } : {})));
    }
    console.error('Unhandled error:', err);
    res.status(500).json({ status: 'error', message: 'Something went wrong' });
});
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
