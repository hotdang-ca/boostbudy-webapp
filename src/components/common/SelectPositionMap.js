import React from 'react';
import { withGoogleMap, GoogleMap, Marker } from 'react-google-maps';

const SelectPositionMap = withGoogleMap(props => (
  <GoogleMap
    ref={props.onMapLoad}
    defaultZoom={11}
    defaultCenter={{ lat: 49.886083, lng: -97.152921 }}
    onClick={props.onMapClick}
  >
    {props.markers.map((marker, index) => (
      <Marker
        {...marker}
        onRightClick={() => props.onMarkerRightClick(index)}
      />
    ))}
  </GoogleMap>
  )
);

export default SelectPositionMap;
