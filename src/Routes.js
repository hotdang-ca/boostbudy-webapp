import React from 'react';
import { Router, Route, browserHistory } from 'react-router';

import BoostbuddyApp from './BoostbuddyApp';

const Routes = () => (
  <Router history={browserHistory}>
    <Route path="/" component={BoostbuddyApp} />
  </Router>
);

export default Routes;
