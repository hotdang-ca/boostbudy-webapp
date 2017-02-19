import React, { Component } from 'react';
import axios from 'axios';
import { browserHistory } from 'react-router';

import SelectPositionMap from './common/SelectPositionMap';

const { connect } = require('react-redux');
const { showSnackbar } = require('../utils/Utils');

class ConfirmMapScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      markers: [],
      distanceText: undefined
    };
  }

  componentWillMount() {
    const { service } = this.props;
    const { maps } = window.google;

    const markers = [];

    if (service) {
      if (service.location) {
        console.log('adding origin');
        // which should pretty much always be the case
        markers.push(new maps.Marker({
          position: service.location.location,
          address: service.location.label,
          title: 'Your Position',
          key: 'origin',
        }));
      }

      if (service.destination) {
        console.log('adding destination');
        // sometimes... we don't have this.
        markers.push(new maps.Marker({
          position: service.destination.location,
          address: service.destination.label,
          title: 'Your Destination',
          key: 'destination',
        }));

        axios.get('https://maps.googleapis.com/maps/api/distancematrix/json', {
          params: {
            units: 'metric',
            origins: `${service.location.location.lat},${service.location.location.lng}`,
            destinations: `${service.destination.location.lat},${service.destination.location.lng}`,
            key: '***REMOVED***'
          }
        }).then(response => {
          console.log(response.data.rows[0]);
          if (response.data.rows[0].elements && response.data.rows[0].elements.length > 0) {
            const directions = response.data.rows[0].elements[0];
            const distance = directions.distance;
            const distanceText = distance.text;
            console.log(distanceText);
            this.setState({
              markers,
              distanceText
            });
          } else {
            this.setState({
              markers
            });
          }
        }).catch(error => {
          console.log(error);
        });
      }
    } else {
      this.setState({
        markers
      });
    }
  }

  componentDidMount() {
    scroll(0, 0); // eslint-disable-line
  }

  handleContinueClicked() {
    browserHistory.push('/contact-info');
  }

  render() {
    return (
      <div id="ConfirmMapScreen">
        { this.state.distanceText
          ? <div id="distanceText"><h4>This tow would add a distance of about {this.state.distanceText}</h4></div>
          : null
        }
        <SelectPositionMap
          googleMapURL='https://maps.googleapis.com/maps/api/js?v=3.exp'
          containerElement={<div id='SelectPositionMap' />}
          mapElement={<div style={{ height: '70%' }} />}
          onMapLoad={() => { console.log('onMapLoad'); }}
          onMapClick={() => { console.log('onMapClick'); }}
          onMarkerClick={(message) => { showSnackbar(message); }}
          onMarkerRightClick={(key) => { console.log('onMarkerRightClick', key); }}
          markers={this.state.markers}
          continueButtonTitle='Continue'
          onContinueClicked={this.handleContinueClicked.bind(this)}
        />
      </div>
    );
  }
}

export default connect((state) => { // eslint-disable-line
  return {
    service: state.service,
  };
})(ConfirmMapScreen);
