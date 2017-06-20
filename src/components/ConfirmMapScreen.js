/* global window */

import React, { Component } from 'react';
import { browserHistory } from 'react-router';

// import SelectPositionMap from './common/SelectPositionMap';
import PrimaryButton from './common/PrimaryButton';

const { connect } = require('react-redux');
const actions = require('../redux/actions');

const { scrollUp } = require('../utils/Utils');

class ConfirmMapScreen extends Component {
  constructor(props) {
    super(props);
    this.state = {
      markers: [],
      distanceText: undefined,
      mapIsReady: false,
      staticImageUrl: undefined
    };

    // this.onMapLoad = this.onMapLoad.bind(this);
  }

  componentWillMount() {
    const { service, dispatch } = this.props;
    const { maps } = window.google;

    scrollUp();

    const markers = [];
    let staticImageUrl;

    if (service) {
      if (service.location) {
        staticImageUrl = 'https://maps.googleapis.com/maps/api/staticmap?autoscale=2&size=600x600&maptype=roadmap&key=***REMOVED***&format=png&visual_refresh=true';
        staticImageUrl += `&markers=icon:https://boostbuddy.ca/img/marker.png%7Csize:mid%7Ccolor:0xff0000%7Clabel:%7C${service.location.location.lat},${service.location.location.lng}`; // eslint-disable-line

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

        const origin = new maps.LatLng(
          service.location.location.lat,
          service.location.location.lng);

        const destination = new maps.LatLng(
          service.destination.location.lat,
          service.destination.location.lng);

        staticImageUrl += `&markers=size:mid%7Ccolor:0xff0000%7Clabel:%7C${service.destination.location.lat},${service.destination.location.lng}`; // eslint-disable-line

        const distanceService = new maps.DistanceMatrixService();
        distanceService.getDistanceMatrix({
          origins: [origin],
          destinations: [destination],
          travelMode: 'DRIVING',
          drivingOptions: {
            departureTime: new Date(Date.now() + (60 * 15 * 1000)),
            trafficModel: 'pessimistic'
          },
          avoidHighways: false,
          avoidTolls: true,
        }, (response, status) => {
          if (status === 'OK') {
            if (response.rows) {
              if (response.rows[0].elements && response.rows[0].elements.length > 0) {
                const directions = response.rows[0].elements[0];
                const distance = directions.distance;
                const distanceText = distance.text;
                const distanceValue = distance.value;
                console.log(distanceValue);

                const distanceInKm = distanceValue / 1000;

                // 2, 4, 5, 10, 20
                staticImageUrl += `&zoom=${distanceInKm < 2 // eslint-disable-line no-nested-ternary
                  ? '16'
                  : distanceInKm < 6 // eslint-disable-line no-nested-ternary
                    ? '14'
                    : distanceInKm < 10 // eslint-disable-line no-nested-ternary
                      ? '13'
                      : distanceInKm > 30 ? '11' 
                  : '12'}`;
                dispatch(actions.setDistanceValue(distanceValue));

                this.setState({
                  staticImageUrl,
                  markers,
                  distanceText
                });
              } else {
                this.setState({
                  markers,
                  staticImageUrl
                });
              }
            }
          }
        });
      } else {
        staticImageUrl += '&zoom=18';
        this.setState({
          markers,
          staticImageUrl
        });
      }
    } else { // this should never happen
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
    const { markers, staticImageUrl, distanceText } = this.state;
    console.log('markers: ', markers.length);

    return (
      <div id="ConfirmMapScreen">
        <h2>Confirm your location</h2>

        <div className='container'>
          { this.state.distanceText
            ?
              <div id="distanceText">
                <h4>This tow would add a distance of about {distanceText}</h4>
              </div>
            : null
          }

          <img alt="Confirm your location" src={staticImageUrl} />

          <PrimaryButton
            additionalStyles={{ marginTop: '32px', marginLeft: '0px', marginRight: '0px' }}
            title={'Confirm'}
            onClick={this.handleContinueClicked.bind(this)}
          />
        </div>
      </div>
    );
  }
}

export default connect((state) => { // eslint-disable-line
  return {
    service: state.service,
  };
})(ConfirmMapScreen);
