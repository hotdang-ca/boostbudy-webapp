import React from 'react';

import ServiceDescriptionItem from './common/ServiceDescriptionItem';

class SelectServiceScreen extends React.Component {
  handleServiceClicked(serviceType, clickEvent) {
    console.log('serviceType: ', serviceType);
  }

  render() {
    return (
      <div id='SelectServiceScreen'>
        <h2>What Service do you need?</h2>
        <ul className='service-list'>
          <li>
            <ServiceDescriptionItem
              title='Jump Start'
              description='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
              onClick={this.handleServiceClicked.bind(this, 'jump')}
            />
          </li>
          <li>
            <ServiceDescriptionItem
              title='Tire Change'
              description='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
              onClick={this.handleServiceClicked.bind(this, 'tire')}
            />
          </li>
          <li>
            <ServiceDescriptionItem
              title='Fuel Delivery'
              description='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
              onClick={this.handleServiceClicked.bind(this, 'fuel')}
            />
          </li>
          <li>
            <ServiceDescriptionItem
              title='Lockout'
              description='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
              onClick={this.handleServiceClicked.bind(this, 'lockout')}
            />
          </li>
          <li>
            <ServiceDescriptionItem
              title='Towing'
              description='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
              onClick={this.handleServiceClicked.bind(this, 'tow')}
            />
          </li>

        </ul>
      </div>
    );
  }
}

export default SelectServiceScreen;
