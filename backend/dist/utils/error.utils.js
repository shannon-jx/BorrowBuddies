"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConflictError = exports.ValidationError = exports.BadRequestError = exports.NotFoundError = void 0;
class ErrorHandler extends Error {
    constructor(statusCode, message, errorDetails) {
        super();
        this.statusCode = statusCode;
        this.message = message;
        this.errorDetails = errorDetails;
    }
}
class NotFoundError extends ErrorHandler {
    constructor(message) {
        super(404, message);
    }
}
exports.NotFoundError = NotFoundError;
class BadRequestError extends ErrorHandler {
    constructor(message) {
        super(400, message);
    }
}
exports.BadRequestError = BadRequestError;
class ValidationError extends ErrorHandler {
    constructor(message, errorDetails) {
        super(400, message);
        this.errorDetails = errorDetails;
    }
}
exports.ValidationError = ValidationError;
class ConflictError extends ErrorHandler {
    constructor(message) {
        super(409, message);
    }
}
exports.ConflictError = ConflictError;
exports.default = ErrorHandler;
