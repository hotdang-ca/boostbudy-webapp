/* global window */

import React, { Component, PropTypes } from 'react';
import GoogleAnalytics from './common/GoogleAnalytics';

const { connect } = require('react-redux');

class Utils extends Component {
  componentWillUpdate(nextProps) {
    scroll(0, 0); // eslint-disable-line
    this.sendGaScreenView(nextProps.props.location.pathname);
  }

  sendGaScreenView(location) {
    let gaScreen = '';

    switch (location) {
      case '/service':
        gaScreen = 'SelectService';
        break;
      case '/tow-options':
        gaScreen = 'TowOptions';
        break;
      case '/location':
        gaScreen = 'SelectLocation';
        break;
      case '/location/map':
        gaScreen = 'MapConfirm';
        break;
      case '/contact-info':
        gaScreen = 'ContactInfo';
        break;
      case '/payment-details':
        gaScreen = 'PaymentDetails';
        break;
      case '/status':
        gaScreen = 'StatusScreen';
        break;
      case '/':
        gaScreen = 'WelcomeScreen';
        break;
      default:
        gaScreen = 'Unknown';
    }

    if (window.ga) {
      console.log('will send ga screenview: ', gaScreen);
      window.ga('send', 'screenview', {
        screenName: gaScreen
      });
    } else {
      console.log('no ga screen');
    }
  }

  render() {
    return (
      <div id="utils">
        <GoogleAnalytics />
      </div>
    );
  }
}

Utils.propTypes = {
  props: PropTypes.object,
};

export default connect()(Utils);
