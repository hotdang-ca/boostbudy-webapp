import React, { Component } from 'react';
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
    console.log('get help!');
  }

  render() {
    return (
      <div id='WelcomeScreen'>
        <h1 className='hidden'>BoostBuddy</h1>
        <div className='logo-container'>
          <RetinaImage
            className='logo-image'
            src={['/img/logo.png', '/img/logo@2x.png']}
            checkIfRetinaImgExists={false}
          />
        </div>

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
