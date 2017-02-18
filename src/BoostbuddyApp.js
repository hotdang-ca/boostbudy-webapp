import React, { Component } from 'react';
import RetinaImage from 'react-retina-image';

import PrimaryButton from './components/common/PrimaryButton';
import PulseArrow from './components/common/PulseArrow';

class BoostbuddyApp extends Component {
  compoentWillMount() {
    console.log('BoostbuddyApp');
  }

  render() {
    return (
      <div id='BoostbuddyApp'>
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

export default BoostbuddyApp;
