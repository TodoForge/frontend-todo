export const errorMiddleware = (store) => (next) => (action) => {
    try {
        return next(action);
    } catch (error) {
        console.log('Error: ', error);
        throw error;
    }
};
