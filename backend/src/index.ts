import express, { NextFunction, Request, Response } from 'express';

import cors from 'cors';

import routes from './api/routes/routes';
import ErrorHandler from './utils/error.utils';

require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(`Incoming request: ${req.method} ${req.originalUrl}`);
    next();
});

app.use('/api', routes);

app.get('/', (req: Request, res: Response) => {
    res.json({ status: 'API is running' });
});

app.use((req: Request, res: Response, next: NextFunction) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof ErrorHandler) {
        const status = err.statusCode || 500;
        const message = err.message || 'Something went wrong';
        const errorDetails = err.errorDetails;
        return res.status(status).json({ status: 'error', message, ...(errorDetails ? { errorDetails } : {}) });
    }
    console.error('Unhandled error:', err);
    res.status(500).json({ status: 'error', message: 'Something went wrong' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
