import express, { Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncwrapper.utils';

import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import crypto from 'crypto';
import multer from 'multer';

import { createListingImage, createUserImage, deleteListingImages, deleteListingImagesByListingId, deleteUserImageByUserId, deleteUserImages, getListingImages, getListingImagesByListingId, getUserImageByUserId, getUserImages } from '../../services/image.service';
import { BadRequestError } from '../../utils/error.utils';

require('dotenv').config();

const s3Client = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? '',
    },
});

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/images/users/:userId', upload.single('image'), asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }

    let updatedUser;
    try {
        if (!req.file) {
            throw new BadRequestError('No image uploaded');
        }
        const imageName = await getUserImageByUserId(userId) ?? crypto.randomBytes(32).toString('hex');
        updatedUser = await createUserImage(userId, imageName);
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
        };

        const command = new PutObjectCommand(params);
        await s3Client.send(command);
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
    res.status(201).json({ user: updatedUser });
}));

router.get('/images/users', asyncWrapper(async (req: Request, res: Response) => {
    const imageName = await getUserImages();
    const signedUrls = await Promise.all(imageName
        .filter((imageName): imageName is string => imageName !== null)
        .map(async (imageName) => {
            const command = new GetObjectCommand({
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: imageName,
            });
            return getSignedUrl(s3Client, command, { expiresIn: 3600 });
        })
    );
    res.status(200).json({ images: signedUrls });
}));

router.get('/images/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const imageName = await getUserImageByUserId(userId);
    if (!imageName) {
        throw new BadRequestError('User has no profile picture.');
    }
    const command = new GetObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: imageName,
    });
    const signedUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 });
    res.status(200).json({ image: signedUrl });
}));

router.delete('/images/users', asyncWrapper(async (req: Request, res: Response) => {
    const imageNames = await getUserImages();
    await Promise.all(imageNames
        .filter((imageName): imageName is string => imageName !== null)
        .map(async (imageName) => {
            const params = {
                Bucket: process.env.AWS_BUCKET_NAME!,
                Key: imageName,
            };
            const command = new DeleteObjectCommand(params);
            await s3Client.send(command);
        })
    );
    await deleteUserImages();
    res.status(204).send();
}));

router.delete('/images/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const imageName = await getUserImageByUserId(userId);
    if (!imageName) {
        throw new BadRequestError('User has no profile picture.');
    }
    const params = {
        Bucket: process.env.AWS_BUCKET_NAME!,
        Key: imageName,
    };
    const command = new DeleteObjectCommand(params);
    await s3Client.send(command);
    await deleteUserImageByUserId(userId);
    res.status(204).send();
}));

router.post('/images/listings/:listingId', upload.single('image'), asyncWrapper(async (req: Request, res: Response) => {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new BadRequestError('Invalid listing ID.');
        }
    } catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    let updatedListing;
    try {
        if (!req.file) {
            throw new BadRequestError('No image uploaded');
        }
        const imageName = crypto.randomBytes(32).toString('hex');
        updatedListing = await createListingImage(listingId, imageName);
        const params = {
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
        };
        const command = new PutObjectCommand(params);
        await s3Client.send(command);
    } catch (error) {
        console.error('Error uploading image:', error);
        throw error;
    }
    res.status(201).json({ listing: updatedListing });
}));

router.get('/images/listings', asyncWrapper(async (req: Request, res: Response) => {
    const listingImages = await getListingImages();
    const signedUrls = await Promise.all(listingImages.map(async (imageName) => {
        const command = new GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        });
        return getSignedUrl(s3Client, command, { expiresIn: 3600 });
    }));
    res.status(200).json({ images: signedUrls });
}));

router.get('/images/listings/:listingId', asyncWrapper(async (req: Request, res: Response) => {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new BadRequestError('Invalid listing ID.');
        }
    } catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    const listingImages = await getListingImagesByListingId(listingId);
    const signedUrls = await Promise.all(listingImages.map(async (imageName) => {
        const command = new GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: imageName,
        });
        return getSignedUrl(s3Client, command, { expiresIn: 3600 });
    }));
    res.status(200).json({ images: signedUrls });
}));

router.delete('/images/listings', asyncWrapper(async (req: Request, res: Response) => {
    const listingImages = await getListingImages();
    await deleteListingImages();
    try {
        await Promise.all(listingImages.map(async (imageName) => {
            const params = {
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: imageName,
            };
            const command = new DeleteObjectCommand(params);
            await s3Client.send(command);
        }));
    } catch (error) {
        console.error('Error deleting images:', error);
        throw error;
    }
    res.status(204).send();
}));

router.delete('/images/listings/:listingId', asyncWrapper(async (req: Request, res: Response) => {
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(listingId)) {
            throw new BadRequestError('Invalid listing ID.');
        }
    } catch (error) {
        console.error('Error parsing listing ID:', error);
        throw error;
    }
    const listingImages = await getListingImagesByListingId(listingId);
    await deleteListingImagesByListingId(listingId);
    try {
        await Promise.all(listingImages.map(async (imageName) => {
            const params = {
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: imageName,
            };
            const command = new DeleteObjectCommand(params);
            await s3Client.send(command);
        }));
    } catch (error) {
        console.error('Error deleting images:', error);
        throw error;
    }
    res.status(204).send();
}));

export default router;
