import React, { Component } from 'react';
import SelectPositionMap from './common/SelectPositionMap';

class StartPositionScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      markers: []
    };
  }

  render() {
    return (
      <SelectPositionMap
        googleMapURL='https://maps.googleapis.com/maps/api/js?v=3.exp'
        containerElement={<div style={{ height: '100%' }} />}
        mapElement={<div style={{ height: '80%' }} />}
        onMapLoad={() => { console.log('onMapLoad'); }}
        onMapClick={() => { console.log('onMapClick'); }}
        markers={this.state.markers}
        onMarkerRightClick={() => { console.log('onMarkerRightClick'); }}
      />
    );
  }
}

export default StartPositionScreen;
