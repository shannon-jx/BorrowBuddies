import { Prisma } from "@prisma/client";

class CreateReviewDTO {

    data: Prisma.ReviewCreateInput;

    constructor(data: any) {
        this.data = {
            rating: data.rating,
            comment: data.comment ? data.comment.trim() : null,
            order: {
                connect: {
                    id: data.orderId,
                },
            },
            reviewer: {
                connect: {
                    id: data.reviewerId,
                },
            },
            reviewee: {
                connect: {
                    id: data.revieweeId,
                },
            },
        }
    }
}

export default CreateReviewDTO;
