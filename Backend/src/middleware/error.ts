const errorMiddleware = (err: any, req: any, res: any, next: any) => {
    console.log("Errormiddleware Entered")

    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    return res.status(statusCode).json({
        success: false,
        message,
    });
}
export default errorMiddleware;