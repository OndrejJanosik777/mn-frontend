import language from '../language';
import { appointmentApi } from '../features/appointmentApi';
import { configureStore } from '@reduxjs/toolkit';
import contact from '../features/contactSlice';
import cookieNotice from '../features/cookieNoticeSlice';
import admin from '../features/adminSlice';
import counterReducer from '../features/counterSlice';
import apiReducer from '../features/apiSlice';
import reservationReducer from '../features/reservationSlice';
import counterMiddleware from './middleware/counter_middleware';
import apiMiddleware from './middleware/apiMiddleware';


export default configureStore({
    reducer: {
        [appointmentApi.reducerPath]: appointmentApi.reducer,
        language,
        contact,
        cookieNotice,
        admin,
        counter: counterReducer,
        api: apiReducer,
        reservation: reservationReducer,
    },
    devTools: false,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: {
            ignoredPaths: ['api.activeMoment'],
            ignoredActions: ['api/setActiveMoment'],
        },
    })
    .concat(appointmentApi.middleware)
    .concat(counterMiddleware)
    .concat(apiMiddleware)
    ,
});
