import React, { Component } from 'react';

const { connect } = require('react-redux');

const { scrollUp } = require('../utils/Utils');

class PaymentScreen extends Component {

  constructor(props) {
    super(props);

    this.state = {
      serviceType: undefined,
      serviceDescription: undefined,
      quotedPrice: 0,
      orderNumber: undefined,
    };

    this.loadCache = this.loadCache.bind(this);
    this.renderStripeComponents = this.renderStripeComponents.bind(this);
  }

  componentDidMount() {
    this.loadCache();
    scrollUp();

    setTimeout(() => {
      this.renderStripeComponents();
    }, 500);
  }

  loadCache() {
    let { quotedPrice, orderNumber, serviceType, serviceDescription } = this.props.service;

    if (!quotedPrice || !orderNumber || !serviceType || !serviceDescription) {
      // there was some sort of error getting this from the session storage
      // such as, the first card charge attempt failed.
      const { location } = this.props;
      console.log(location);
      quotedPrice = location.query.quotedPrice;
      orderNumber = location.query.orderNumber;
      serviceDescription = location.query.serviceDescription;
      serviceType = location.query.serviceType;
    } else {
      // the data is missing!!
    }

    this.setState({
      quotedPrice,
      orderNumber,
      serviceType,
      serviceDescription
    });
  }

  renderStripeComponents() {
    const stripeTokenHandler = (token) => {
      // Insert the token ID into the form so it gets submitted to the server
      const form = document.getElementById('payment-form');
      const hiddenInput = document.createElement('input');
      hiddenInput.setAttribute('type', 'hidden');
      hiddenInput.setAttribute('name', 'stripeToken');
      hiddenInput.setAttribute('value', token.id);
      form.appendChild(hiddenInput);

      // Submit the form
      form.submit();
    };

    // TEST: pk_test_VLxCN4erED3RLFo4te6b9s9G
    const stripe = window.Stripe('pk_live_Cn7dimIBcE7NNUSfFjOTXePl');
    const elements = stripe.elements();

    const style = {
      base: {
        // Add your base input styles here. For example:
        fontSize: '16px',
        lineHeight: '24px',
      },
    };

    // Create an instance of the card Element
    const card = elements.create('card', { style });

    card.addEventListener('change', ({ error }) => {
      const displayError = document.getElementById('card-errors');
      if (error) {
        displayError.textContent = error.message;
      } else {
        displayError.textContent = '';
      }
    });

    // Add an instance of the card Element into the `card-element` <div>
    card.mount('#card-element');

    const form = document.getElementById('payment-form');

    const { message } = this.props.location.query;
    if (message) {
      const errorElement = document.getElementById('card-errors');
      errorElement.textContent = message;
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const { token, error } = await stripe.createToken(card);


      if (error) {
        // Inform the user if there was an error
        const errorElement = document.getElementById('card-errors');
        errorElement.textContent = error.message;
      } else {
        // Send the token to your server
        stripeTokenHandler(token);
      }
    });
  }

  render() {
    const { quotedPrice, orderNumber, serviceType, serviceDescription } = this.state;

    return (
      <div id='PaymentScreen'>
        <h2>Enter your Payment Details</h2>
        <div className='container'>
          <div className='serviceQuote'>
            <h3>Service Type:</h3>
            <h4>{serviceDescription || serviceType}</h4>

            <h3>Dispatch Number:</h3>
            <h4>{orderNumber}</h4>

            <h3>Quoted Price:</h3>
            <h4>${ parseFloat(Math.round(quotedPrice * 100) / 100).toFixed(2) }</h4>
          </div>

          <div className='stripeContainer'>
            <a href="https://stripe.com/" target="_blank"><span className="powered-by-stripe" /></a>
            <form action={`https://api.boostbuddy.ca/api/v0/service/request/${orderNumber}/pay`} method="post" id="payment-form">
              <div className="form-row">
                <label htmlFor="card-element">
                  Credit or Debit card
                </label>

                <div id="card-element" />

                <div id="card-errors" />
              </div>
              <div style={{ textAlign: 'center' }}>
                <strong>You will only be charged once service is provided.</strong>
              </div>
              <button>Submit Payment</button>
            </form>
          </div>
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
