import React, { Component } from 'react';
import axios from 'axios';
import cookie from 'react-cookie';

const { connect } = require('react-redux');

const { scrollUp } = require('../utils/Utils');

// const actions = require('../redux/actions');
const APROX = 15;

class StatusScreen extends Component {

  constructor(props) {
    super(props);

    this.state = {
      orderStatus: {}
    };

    this.loadOrderCookie = this.loadOrderCookie.bind(this);
    this.renderTimeDisplay = this.renderTimeDisplay.bind(this);
  }

  componentDidMount() {
    this.loadOrderCookie();
    scrollUp();
  }

  loadOrderCookie() {
    const order = cookie.load('boostbuddy-order');
    if (!order) {
      this.setState({
        orderStatus: {}
      });

      return;
    }


    const determineOrderStatus = () => {
      // TODO: axios status get text.
      axios.get(`https://api.boostbuddy.ca/api/v0/service/request/${order}/status`).then(response => {
        console.log(response);
        this.setState({
          orderStatus: response.data
        });
      });
    };

    determineOrderStatus();
    setInterval(determineOrderStatus, 15 * 1000);
  }

  renderTimeDisplay() {
    const { orderStatus } = this.state;
    const statusCode = parseInt(orderStatus.status_code, 10);

    let statusText = '';

    if (statusCode === 5) {
      statusText = 'DONE';
    } else if (statusCode === 6) {
      statusText = 'GOA';
    } else {
      statusText = `${Math.max((parseInt(orderStatus.eta, 10) - APROX), 0)}-${parseInt(orderStatus.eta, 10) + APROX}`;
    }

    return statusText;
  }

  render() {
    const { orderStatus } = this.state;

    return (
      <div id='StatusScreen'>
        <h2>Your order is complete! Your Booster is on the way</h2>
        <div className='container'>
          <div className='time-estimate'>
            <span className='time'>
              { this.renderTimeDisplay() }
            </span>
            <span className='mins'>{parseInt(orderStatus.status_code,10) === 5 ? '' : 'minutes'}</span>
          </div>
          <div className='extra-text'>
            <p style={{ fontWeight: '600', fontSize: '14px' }}>
              Your Service Status
            </p>
            <h2 style={{ marginTop: '-18px', fontSize: '24px' }}>{orderStatus.status}</h2>
          </div>
          {/* TODO: cancel buttons... and then if it's complete, review button. */}

        </div>
      </div>
    );
  }
}

export default connect((state) => { // eslint-disable-line
  return {
    service: state.service,
  };
})(StatusScreen);
