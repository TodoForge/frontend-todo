export const cacheMiddleware = (store) => (next) => (action) => {
    console.log('Caching: ', action);
    return next(action);
};
