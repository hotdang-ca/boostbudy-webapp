import React, { Component } from 'react';
import { browserHistory } from 'react-router';
import axios from 'axios';

import PrimaryButton from './common/PrimaryButton';
import PulseArrow from './common/PulseArrow';

const { scrollUp } = require('../utils/Utils');

class WelcomeScreen extends Component {
  constructor(props) {
    super(props);

    this.state = {
      serviceTypes: []
    };

    this.handleGetHelpClicked = this.handleGetHelpClicked.bind(this);
  }

  componentWillMount() {
    scrollUp();
    axios.get('https://api.boostbuddy.ca/api/v0/service/types').then(response => {
      this.setState({
        serviceTypes: response.data
      });
    });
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

          {
            this.state.serviceTypes.map((type) => (
              <span>
                <img alt={type.display_name} src={type.icon_url} />
                <h3>{type.display_name}</h3>
              </span>
            ))
          }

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
