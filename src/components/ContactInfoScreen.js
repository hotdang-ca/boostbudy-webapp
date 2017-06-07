import React, { Component } from 'react';
import { browserHistory } from 'react-router';
import axios from 'axios';

import PrimaryButton from './common/PrimaryButton';

const { showSnackbar } = require('../utils/Utils');
const { connect } = require('react-redux');
const actions = require('../redux/actions');

const { scrollUp } = require('../utils/Utils');

class ContactInfoScreen extends Component {

  constructor(props) {
    super(props);

    this.state = {
      isLoading: false
    };

    this.loadCache = this.loadCache.bind(this);
  }

  componentDidMount() {
    this.loadCache();
    scrollUp();
  }

  onFieldChanged(e) {
    const { dispatch } = this.props;
    switch (e.target.name) {
      case 'firstname':
        dispatch(actions.setFirstname(e.target.value));
        break;
      case 'lastname':
        dispatch(actions.setLastname(e.target.value));
        break;
      case 'email':
        dispatch(actions.setEmail(e.target.value));
        break;
      case 'phone':
        dispatch(actions.setPhoneNumber(e.target.value));
        break;
      case 'car':
        dispatch(actions.setCarDescription(e.target.value));
        break;
      default:
        // wut?
    }
  }

  handleContinueClicked() {
    if (!this.refs.firstname.value
        || !this.refs.lastname.value
        || !this.refs.email.value
        || !this.refs.phone.value
        || !this.refs.carDescription.value) {
          showSnackbar('You\'re likely missing something. All fields must be filled out.');
    } else {
      if (!this.phoneIsValid(this.refs.phone.value)) {
        showSnackbar('Phone number doesn\'t seem quite right. ');
        this.refs.phone.focus();
        return;
      }

      if (!this.emailIsValid(this.refs.email.value)) {
        showSnackbar('Email address doesn\'t seem quite right.');
        this.refs.email.focus();
        return;
      }

      if (this.refs.carDescription.value.length < 10) {
        showSnackbar('Your vehicle\'s description seems a little too vague.');
        this.refs.carDescription.focus();
        return;
      }

      // still here? You're probably valid
      console.log('All fields are valid!');

      const {
        firstname,
        lastname,
        email,
        phone,
        carDescription,
        serviceType,
        location,
        destination,
        distanceValue,
        needsWinch,
        needsFlatbed,
      } = this.props.service;

      this.setState({
        isLoading: true
      });

      const postRequest = {
        firstname,
        lastname,
        email,
        phone,
        needs_winch: needsWinch,
        needs_flatbed: needsFlatbed,
        car_description: carDescription,
        service_type: serviceType,
        origin: {
          lat: `${location.location.lat}`,
          lng: `${location.location.lng}`,
          label: location.label,
          description: location.description
        }
      };

      if (destination && destination.label) {
        postRequest.destination = {
          lat: `${destination.location.lat}`,
          lng: `${destination.location.lng}`,
          label: destination.label,
          description: destination.description,
          quoted_distance: `${distanceValue}`
        };
      }

      axios.post('https://api.boostbuddy.ca/api/v0/service/request', postRequest).then(response => {
        const { dispatch } = this.props;

        if (response.data.order_number) {
          // store the order number, and the price, and forward to the payment screen.
          const orderNumber = response.data.order_number;
          const quotedPrice = response.data.quoted_price;
          dispatch(actions.setQuotedPrice(quotedPrice));
          dispatch(actions.setOrderNumber(orderNumber));
        }

        this.setState({
          isLoading: false,
        });

        showSnackbar('We\'ve created your order. Help will be here soon!');

        browserHistory.push('/payment-details');
      }).catch(error => {
        console.log(error);
        showSnackbar('There was a server error. Try submitting again.');
        this.setState({
          isLoading: false,
        });
      });
    }
  }

  phoneIsValid(phone) {
    const re = /^\+?1?[- ]?\(?(\d{3})\)?[- ]?(\d{3})[- ]?(\d{4})$/;
    return re.test(phone);
  }

  emailIsValid(email) {
    // eslint-disable-next-line
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
  }

  loadCache() {
    const { firstname, lastname, email, phone, carDescription } = this.props.service;
    console.log(this.props);

    this.refs.firstname.value = firstname || '';
    this.refs.lastname.value = lastname || '';
    this.refs.email.value = email || '';
    this.refs.phone.value = phone || '';
    this.refs.carDescription.value = carDescription || '';
  }

  render() {
    return (
      <div id='ContactInfoScreen'>
        <h2>Enter your Contact info</h2>
        <div className='container'>

          <div className='contact-name'>
            <div className='input-group'>
              <label htmlFor='firstname'>
                First name
              </label>
              <input
                ref="firstname"
                onChange={this.onFieldChanged.bind(this)}
                name='firstname'
                id='firstname'
                type='text'
                placeholder='First name'
              />
            </div>

            <div className='input-group'>
              <label htmlFor='lastname'>
                Last name
              </label>
              <input
                ref="lastname"
                onChange={this.onFieldChanged.bind(this)}
                name='lastname'
                id='lastname'
                type='text'
                placeholder='Last name'
              />
            </div>
          </div>

          <div className='contact-email'>
            <div className='input-group'>
              <label htmlFor='email'>
                Email address
              </label>
              <input
                ref="email"
                onChange={this.onFieldChanged.bind(this)}
                name='email'
                id='email'
                className='fullwidth'
                type='email'
                placeholder='Email address'
              />
            </div>
          </div>

          <div className='contact-phone'>
            <div className='input-group'>
              <label htmlFor='phone'>
                Phone Number
              </label>
              <input
                ref="phone"
                onChange={this.onFieldChanged.bind(this)}
                name='phone'
                id='phone'
                className='fullwidth'
                type='phone'
                placeholder='Phone Number'
              />
            </div>
          </div>

          <div className='contact-car'>
            <label htmlFor='car'>
              Describe your car
            </label><br />
            <input
              ref="carDescription"
              onChange={this.onFieldChanged.bind(this)}
              name='car'
              id='car'
              className='fullwidth'
              type='text'
              placeholder='Describe your car, eg: Blue 94 Camero'
            />
          </div>

          <div
            style={{ width: '100%', marginLeft: '16px', marginRight: '16px', marginTop: '32px' }}
          >
            <PrimaryButton
              additionalStyles={{ marginTop: '0px', marginLeft: '0px', marginRight: '0px' }}
              title='Continue'
              disabled={this.state.isLoading}
              onClick={this.handleContinueClicked.bind(this)}
            />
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
})(ContactInfoScreen);
