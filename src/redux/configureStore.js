const redux = require('redux');
const { serviceRequestReducer } = require('./reducers');

export const configure = () => {
    const reducer = redux.combineReducers({
        service: serviceRequestReducer,
    });

    const store = redux.createStore(reducer, redux.compose(
        window.devToolsExtension ? window.devToolsExtension() : f => f // eslint-disable-line
    ));

    return store;
};
