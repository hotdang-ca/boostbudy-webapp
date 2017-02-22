import React, { Component } from 'react';
import { browserHistory } from 'react-router';
import axios from 'axios';

import PrimaryButton from './common/PrimaryButton';

const { showSnackbar } = require('../utils/Utils');
const { connect } = require('react-redux');
const actions = require('../redux/actions');

class PaymentScreen extends Component {

  constructor(props) {
    super(props);

    this.loadCache = this.loadCache.bind(this);
  }

  componentDidMount() {
    this.loadCache();
  }

  handleContinueClicked(e) {
    // send charge info to server for stripe processing

  }

  loadCache() {
    const { quotedPrice, orderNumber } = this.props.service;
    console.log(quotedPrice, orderNumber);
  }

  render() {
    return (
      <div id='PaymentScreen'>
        <h2>Enter your Payment Details</h2>
        <div className='container'>
          <PrimaryButton
            additionalStyles={{ marginTop: '0px', marginLeft: '0px', marginRight: '0px' }}
            title='Continue'
            onClick={this.handleContinueClicked.bind(this)}
          />
        </div>
      </div>
    );
  }
}

export default connect((state) => { // eslint-disable-line
  return {
    service: state.service,
  };
})(PaymentScreen);
