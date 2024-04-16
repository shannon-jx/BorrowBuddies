class ErrorHandler extends Error {
    statusCode: number;
    message: string;
    errorDetails?: any;

    constructor(statusCode: number, message: string, errorDetails?: any) {
        super();
        this.statusCode = statusCode;
        this.message = message;
        this.errorDetails = errorDetails;
    }
}

export class NotFoundError extends ErrorHandler {
    constructor(message: string) {
        super(404, message);
    }
}

export class BadRequestError extends ErrorHandler {
    constructor(message: string) {
        super(400, message);
    }
}

export class ValidationError extends ErrorHandler {
    constructor(message: string, public errorDetails?: any) {
        super(400, message);
    }
}

export class ConflictError extends ErrorHandler {
    constructor(message: string) {
        super(409, message);
    }
}

export default ErrorHandler;
