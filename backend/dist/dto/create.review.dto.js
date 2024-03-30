"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CreateReviewDTO {
    constructor(data) {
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
        };
    }
}
exports.default = CreateReviewDTO;
