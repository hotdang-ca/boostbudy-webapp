import React, { Component } from 'react';

import PrimaryButton from './common/PrimaryButton';

class ContactInfoScreen extends Component {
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
              <input name='firstname' id='firstname' type='text' placeholder='First name' />
            </div>

            <div className='input-group'>
              <label htmlFor='lastname'>
                Last name
              </label>
              <input  name='lastname' id='lastname' type='text' placeholder='Last name' />
            </div>
          </div>

          <div className='contact-email'>
            <div className='input-group'>
              <label htmlFor='email'>
                Email address
              </label>
              <input  name='email' id='email' className='fullwidth' type='email' placeholder='Email address' />
            </div>
          </div>

          <div className='contact-phone'>
            <div className='input-group'>
              <label htmlFor='phone'>
                Phone Number
              </label>
              <input name='phone' id='phone' className='fullwidth' type='phone' placeholder='Phone Number' />
            </div>
          </div>

          <div className='contact-car'>
            <label htmlFor='car'>
              Describe your car
            </label><br/>
            <input name='car' id='car' className='fullwidth' type='text' placeholder='Describe your car, eg: Blue 94 Camero' />
          </div>

          <div style={{ width: '100%', marginLeft: '16px', marginRight: '16px', marginTop: '32px' }}>
            <PrimaryButton
              additionalStyles={{ marginTop: '0px', marginLeft: '0px', marginRight: '0px' }}
              title='Continue'
              onClick={this.handleContinueClicked}
            />
          </div>
        </div>
      </div>
    );
  }
}

export default ContactInfoScreen;
