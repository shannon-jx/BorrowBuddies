import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import routes from './api/routes/routes';

require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', routes);

app.get('/', (req: Request, res: Response) => {
    res.json({ status: 'API is running' });
});

app.use((req: Request, res: Response, next: NextFunction) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error('Unhandled error:', err);
    const status = err.status || 500;
    const message = err.message || 'Something went wrong';
    res.status(status).json({ status: 'error', message });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
