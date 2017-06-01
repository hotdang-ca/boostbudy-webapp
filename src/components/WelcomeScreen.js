import React, { Component } from 'react';
import { browserHistory } from 'react-router';

import PrimaryButton from './common/PrimaryButton';
import PulseArrow from './common/PulseArrow';

const { scrollUp } = require('../utils/Utils');

class WelcomeScreen extends Component {
  constructor(props) {
    super(props);

    this.handleGetHelpClicked = this.handleGetHelpClicked.bind(this);
  }

  componentWillMount() {
    scrollUp();
  }

  handleGetHelpClicked(clickEvent) {
    clickEvent.preventDefault();
    browserHistory.push('/service');
  }

  render() {
    return (
      <div id='WelcomeScreen'>
        <div className='container'>
          <h2>The <strong>most efficient</strong><br />road-side assistance available.</h2>
          <PrimaryButton
            title='Get Help Now'
            additionalStyles={{
              marginTop: '64px'
            }}
            onClick={this.handleGetHelpClicked}
          />
        </div>

        {/* TODO: this'll have to change... */}
        <div className='flush-bottom'>
          <div className='flush-bottom-content'>
            <h3 className='how-it-works'>How It Works</h3>
            <PulseArrow />
          </div>
        </div>

        <div className="sectionTwo">
          <div className="number">1</div>
          <div className="sectionTwoText">
            Select the service
          </div>

          <div className="number">2</div>
          <div className="sectionTwoText">
            Input your location
          </div>

          <div className="number">3</div>
          <div className="sectionTwoText">
            We send immediate assistance
          </div>
        </div>

        <div className="sectionThree">
          <h2>The services we provide</h2>

          <img alt="Vehicle Boost" src="/img/icons/battery-icon.png" />
          <h3>Vehicle Boost</h3>

          <img alt="Towing" src="/img/icons/tow-icon.png" />
          <h3>Towing</h3>

          <img alt="Tire Change" src="/img/icons/tire-icon.png" />
          <h3>Tire Change</h3>

          <img alt="Vehicle Lockout" src="/img/icons/lockout-icon.png" />
          <h3>Vehicle Lockout</h3>

          <img alt="Fuel Delivery" src="/img/icons/fuel-icon.png" />
          <h3>Fuel Delivery</h3>

          <div className="container">
            <PrimaryButton
              title='Get Help Now'
              additionalStyles={{
                marginTop: '64px'
              }}
              onClick={this.handleGetHelpClicked}
            />
          </div>
        </div>
      </div>
    );
  }
}

export default WelcomeScreen;
