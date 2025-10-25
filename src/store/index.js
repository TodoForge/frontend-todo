import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';
import { loggerMiddleware, errorMiddleware, cacheMiddleware } from '../middleware';

const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware().concat(loggerMiddleware, cacheMiddleware, errorMiddleware),
});

export { store };
export default store;