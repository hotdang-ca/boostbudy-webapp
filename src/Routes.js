import React from 'react';
import { Router, Route, browserHistory, IndexRoute } from 'react-router';

import App from './App';
import Utils from './components/Utils';
import WelcomeScreen from './components/WelcomeScreen';
import SelectServiceScreen from './components/SelectServiceScreen';
import ExtraTowOptionsScreen from './components/ExtraTowOptionsScreen';

import SelectLocationScreen from './components/SelectLocationScreen';
import ConfirmMapScreen from './components/ConfirmMapScreen';
import ContactInfoScreen from './components/ContactInfoScreen';
import PaymentScreen from './components/PaymentScreen';
import StatusScreen from './components/StatusScreen';

const Routes = () => (
  <Router history={browserHistory}>

    <Route path='/' component={App}>
      <IndexRoute component={WelcomeScreen} />

      <Route path='service' component={SelectServiceScreen} />
      <Route path='tow-options' component={ExtraTowOptionsScreen} />
      <Route path='location' component={SelectLocationScreen} />
      <Route path='location/map' component={ConfirmMapScreen} />
      <Route path='contact-info' component={ContactInfoScreen} />
      <Route path='payment-details' component={PaymentScreen} />
      <Route path='status' component={StatusScreen} />

      {/* This is probably the Miss screen... */}
      <Route path='*' component={Utils} />

    </Route>
  </Router>
);

export default Routes;
