import React from 'react';
import { Router, Route, browserHistory, IndexRoute } from 'react-router';

import App from './App';
import WelcomeScreen from './components/WelcomeScreen';
import SelectServiceScreen from './components/SelectServiceScreen';

const Routes = () => (
  <Router history={browserHistory}>
    <Route path='/' component={App}>
      <IndexRoute component={WelcomeScreen} />
      <Route path='service' component={SelectServiceScreen} />
    </Route>
  </Router>
);

export default Routes;
