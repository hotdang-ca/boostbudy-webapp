import React, { Component } from 'react';
import SelectPositionMap from './common/SelectPositionMap';

const { connect } = require('react-redux');
const { showSnackbar } = require('../utils/Utils');

class ConfirmMapScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      markers: []
    };
  }

  componentWillMount() {
    const { service } = this.props;
    const { maps } = window.google;

    const markers = [];

    if (service) {
      if (service.location) {
        // which should pretty much always be the case
        markers.push(new maps.Marker({
          position: service.location.location,
          address: service.location.label,
          title: 'Your Position',
          key: 'origin',
        }));
      }

      if (service.destination) {
        // sometimes... we don't have this.
        markers.push(new maps.Marker({
          position: service.destination.location,
          address: service.destination.label,
          title: 'Your Destination',
          key: 'destination',
        }));
      }
    }

    this.setState({
      markers
    });
  }

  componentDidMount() {
    scroll(0, 0); // eslint-disable-line
  }

  render() {
    return (
      <div id="ConfirmMapScreen">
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
