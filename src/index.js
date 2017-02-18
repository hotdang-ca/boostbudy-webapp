import React from 'react';
import ReactDOM from 'react-dom';

import Routes from './Routes';

import './main.css';

const { Provider } = require('react-redux');
const store = require('./redux/configureStore').configure();
const actions = require('./redux/actions');

const serviceCache = JSON.parse(sessionStorage.getItem('serviceObject')); // eslint-disable-line
if (serviceCache) {
    store.dispatch(actions.restoreCache(serviceCache));
}

store.subscribe(() => {
  sessionStorage.setItem('serviceObject', JSON.stringify(store.getState().service)); // eslint-disable-line
});

ReactDOM.render(
  <Provider store={store}>
    <Routes />
  </Provider>,
  document.getElementById('root') // eslint-disable-line no-undef
);
