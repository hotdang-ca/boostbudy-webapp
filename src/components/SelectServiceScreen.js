import React from 'react';
import { browserHistory } from 'react-router';

import ServiceDescriptionItem from './common/ServiceDescriptionItem';

const { connect } = require('react-redux');
const actions = require('../redux/actions');

class SelectServiceScreen extends React.Component {

  handleServiceClicked(serviceType) {
    console.log('serviceType: ', serviceType);

    const { dispatch } = this.props;
    dispatch(actions.setServiceType(serviceType));

    if (serviceType !== 'tow') {
      // get rid of destination
      dispatch(actions.setDestination(undefined));
    }

    browserHistory.push('/location');
  }

  render() {
    return (
      <div id='SelectServiceScreen'>
        <h2>What Service do you need?</h2>
        <div className="container">
          <ul className='service-list'>
            <li>
              <ServiceDescriptionItem
                title='Jump Start'
                description='Dead Battery? We will immediately get you running and on your way!' // eslint-disable-line
                onClick={this.handleServiceClicked.bind(this, 'jump')}
              />
            </li>
            <li>
              <ServiceDescriptionItem
                title='Tire Change'
                description='Have a flat? We will change it for you as you stay warm and enjoy the tunes!' // eslint-disable-line
                onClick={this.handleServiceClicked.bind(this, 'tire')}
              />
            </li>
            <li>
              <ServiceDescriptionItem
                title='Fuel Delivery'
                description='Ran out of gas? Don’t worry we will bring you 10 Litres right away!' // eslint-disable-line
                onClick={this.handleServiceClicked.bind(this, 'fuel')}
              />
            </li>
            <li>
              <ServiceDescriptionItem
                title='Locked Keys Inside'
                description='Don’t stress - We will be right there to let you in!' // eslint-disable-line
                onClick={this.handleServiceClicked.bind(this, 'lockout')}
              />
            </li>
            <li>
              <ServiceDescriptionItem
                title='Towing'
                description='It’s quick and easy, we will immediately move your vehicle to where you need it.' // eslint-disable-line
                onClick={this.handleServiceClicked.bind(this, 'tow')}
              />
            </li>
          </ul>
        </div>
      </div>
    );
  }
}

export default connect()(SelectServiceScreen);
