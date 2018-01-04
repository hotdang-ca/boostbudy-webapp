import React from 'react';
import { browserHistory } from 'react-router';
import axios from 'axios';

import ServiceDescriptionItem from './common/ServiceDescriptionItem';

const { connect } = require('react-redux');
const actions = require('../redux/actions');

const { scrollUp } = require('../utils/Utils');

class SelectServiceScreen extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      serviceTypes: []
    };
  }

  componentWillMount() {
    scrollUp();

    axios.get('https://api.boostbuddy.ca/api/v0/service/types').then(response => {
      this.setState({
        serviceTypes: response.data,
      });
    });
  }

  handleServiceClicked(serviceType, serviceDescription) {
    const { dispatch } = this.props;
    dispatch(actions.setServiceType(serviceType));
    dispatch(actions.setServiceDesecription(serviceDescription));
    dispatch(actions.setNeedsWinch(false));
    dispatch(actions.setNeedsFlatbed(false));

    if (serviceType !== 'tow') {
      // get rid of destination
      dispatch(actions.setDestination(undefined));
      browserHistory.push('/location');
    } else {
      browserHistory.push('/tow-options');
    }
  }

  render() {
    return (
      <div id='SelectServiceScreen'>
        <h2>What Service do you need?</h2>
        <div className="container">
          <ul className='service-list'>
            {
              this.state.serviceTypes && this.state.serviceTypes.map((type, i) => (
                <ServiceDescriptionItem
                  key={i}
                  title={type.display_name}
                  description={type.description}
                  onClick={this.handleServiceClicked.bind(this, type.name, type.display_name)}
                />
              ))
            }
            {
              !this.state.serviceTypes
              ? <em>Sorry, no service available at this time.</em>
              : null
            }
          </ul>
        </div>
      </div>
    );
  }
}

export default connect()(SelectServiceScreen);
