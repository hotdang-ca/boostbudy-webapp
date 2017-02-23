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
    this.renderStripeComponents = this.renderStripeComponents.bind(this);
  }

  componentDidMount() {
    this.loadCache();

    setTimeout(() => {
      this.renderStripeComponents();
    }, 500);
  }

  handleContinueClicked(e) {
    // send charge info to server for stripe processing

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

    const stripe = window.Stripe('pk_test_SKvwfkCsVJhlb4BVIyQj1gbb');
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

  loadCache() {
    const { quotedPrice, orderNumber } = this.props.service;
    console.log(quotedPrice, orderNumber);
  }

  render() {
    const { quotedPrice, orderNumber } = this.props.service;

    return (
      <div id='PaymentScreen'>
        <h2>Enter your Payment Details</h2>
        <div className='container'>
          <div className='serviceQuote'>
            <h3>Service Type:</h3>
            <h4>...service-type...</h4>

            <h3>Dispatch Number:</h3>
            <h4>{orderNumber}</h4>

            <h3>Quoted Price:</h3>
            <h4>${quotedPrice}</h4>
          </div>
          <div className='stripeContainer'>
            <form action={`http://dev.boostbuddy.ca:9000/api/v0/service/request/${orderNumber}/pay`} method="post" id="payment-form">
              <div className="form-row">
                <label htmlFor="card-element">
                  Credit or debit card
                </label>

                <div id="card-element" />

                <div id="card-errors" />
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
