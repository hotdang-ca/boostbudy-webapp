import React from 'react';
import { Router, Route, browserHistory, IndexRoute } from 'react-router';

import App from './App';
import WelcomeScreen from './components/WelcomeScreen';
import SelectServiceScreen from './components/SelectServiceScreen';
import SelectLocationScreen from './components/SelectLocationScreen';
import StartPositionScreen from './components/StartPositionScreen';

const Routes = () => (
  <Router history={browserHistory}>
    <Route path='/' component={App}>
      <IndexRoute component={WelcomeScreen} />
      <Route path='service' component={SelectServiceScreen} />
      <Route path='location' component={SelectLocationScreen} />
      <Route path='location/map' component={StartPositionScreen} />
    </Route>
  </Router>
);

export default Routes;
