const apiMiddleware = storeAPI => next => action => {
    // console.log('API MIDDLEWARE');

    if (action.type === "api/setActiveService") {
        console.log('middleware_setActiveService..');

        next(action);
    }
    else {
        next(action);
    }
}

export default apiMiddleware;
