import React from 'react';
import { withGoogleMap, GoogleMap, Marker } from 'react-google-maps';
import PrimaryButton from '../common/PrimaryButton';

const SelectPositionMap = withGoogleMap(props => (

    // <GoogleMap
    //   ref={props.onMapLoad}
    //   defaultZoom={props.markers.length > 1 ? 12 : 18}
    //   defaultCenter={props.markers.length > 0 ? props.markers[0].position : null}
    //   onClick={props.onMapClick}
    // >
    //   {props.markers.map((marker) => (
    //     <Marker
    //       {...marker}
    //       onRightClick={() => props.onMarkerRightClick(marker.key)}
    //       onClick={() => props.onMarkerClick(
    //         `Your ${marker.key === 'origin' ? 'location' : 'destination'}
    //         <br/>${marker.address}` : 'Your destination')}
    //     />
    //   ))}

      <div style={{ marginLeft: '16px', marginRight: '16px' }}>
        <PrimaryButton
          additionalStyles={{ marginTop: '32px', marginLeft: '0px', marginRight: '0px' }}
          title={props.continueButtonTitle}
          onClick={props.onContinueClicked}
        />
      </div>
    // </GoogleMap>
  )
);

export default SelectPositionMap;
