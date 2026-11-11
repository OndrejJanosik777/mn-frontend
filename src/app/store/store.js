import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counterSlice';
import apiReducer from '../features/apiSlice';
import counterMiddleware from './middleware/counter_middleware';
import apiMiddleware from './middleware/apiMiddleware';


export default configureStore({
    reducer: {
        counter: counterReducer,
        api: apiReducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware()
    .concat(counterMiddleware)
    .concat(apiMiddleware)
    ,
});