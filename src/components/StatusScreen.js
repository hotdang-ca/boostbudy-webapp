import React, { Component } from 'react';
// import axios from 'axios';
import cookie from 'react-cookie';

const { connect } = require('react-redux');

// const actions = require('../redux/actions');

class StatusScreen extends Component {

  constructor(props) {
    super(props);

    this.state = {
      orderStatus: {
        orderStatus: undefined,
        orderNumber: undefined,
      }
    };

    this.loadOrderCookie = this.loadOrderCookie.bind(this);
  }

  componentDidMount() {
    this.loadOrderCookie();
  }

  loadOrderCookie() {
    const order = cookie.load('boostbuddy-order');
    if (!order) {
      console.log('no order number');
      this.setState({
        orderStatus: {
          statusText: 'No order number found.',
          orderNumber: undefined,
        }
      });

      return;
    }


    const determineOrderStatus = () => {
      // TODO: axios status get text.
      this.setState({
        orderStatus: {
          statusText: 'On the way!',
          orderNumber: order,
        }
      });
    };

    determineOrderStatus();
    setInterval(determineOrderStatus, 15 * 1000);
  }

  render() {
    const { orderStatus } = this.state;

    return (
      <div id='StatusScreen'>
        <h2>Status</h2>
        <div className='container'>
          <p>{orderStatus.statusText}</p>
          <p>{orderStatus.orderNumber}</p>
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
