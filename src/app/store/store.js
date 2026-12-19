import { configureStore } from '@reduxjs/toolkit';
import contact from '../features/contactSlice';
import counterReducer from '../features/counterSlice';
import apiReducer from '../features/apiSlice';
import reservationReducer from '../features/reservationSlice';
import counterMiddleware from './middleware/counter_middleware';
import apiMiddleware from './middleware/apiMiddleware';


export default configureStore({
    reducer: {
        contact,
        counter: counterReducer,
        api: apiReducer,
        reservation: reservationReducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware()
    .concat(counterMiddleware)
    .concat(apiMiddleware)
    ,
});
