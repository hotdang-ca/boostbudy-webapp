import React, { Component } from 'react';
import { browserHistory } from 'react-router';

import RetinaImage from 'react-retina-image';

import PrimaryButton from './common/PrimaryButton';
import PulseArrow from './common/PulseArrow';

class WelcomeScreen extends Component {
  constructor(props) {
    super(props);

    this.handleGetHelpClicked = this.handleGetHelpClicked.bind(this);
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

        <div className='flush-bottom'>
          <div className='flush-bottom-content'>
            <h3 className='how-it-works'>How It Works</h3>
            <PulseArrow />
          </div>
        </div>
      </div>
    );
  }
}

export default WelcomeScreen;
