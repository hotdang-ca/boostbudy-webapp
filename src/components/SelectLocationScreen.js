/* global window */

import React, { Component } from 'react';
import Geosuggest from 'react-geosuggest';
import { browserHistory } from 'react-router';

import PrimaryButton from './common/PrimaryButton';

const { connect } = require('react-redux');
const actions = require('../redux/actions');

const { scrollUp } = require('../utils/Utils');

const WINNIPEG_LAT = 49.886083;
const WINNIPEG_LNG = -97.152921;

class SelectLocationScreen extends Component {
  constructor(props) {
    super(props);

    this.handleSuggestSelect = this.handleSuggestSelect.bind(this);
    this.handleDestinationSelected = this.handleDestinationSelected.bind(this);
    this.onLocateMeClicked = this.onLocateMeClicked.bind(this);
    this.onContinueClicked = this.onContinueClicked.bind(this);
    this.servicableArea = this.servicableArea.bind(this);

    this.state = {
      locationPossible: false,
      destinationVisible: false,
      originTooFar: false,
      destinationTooFar: false,
      originValid: false,
      destinationValid: true, // because, we may not even use this...
    };
  }

  componentWillMount() {
    console.log('willMount');
    scrollUp();
  }

  componentDidMount() {
    setTimeout(() => {
      const { service } = this.props;

      if (service.location && service.location.label) {
        if (service.location.label.length > 0) {
          console.log(service.location);
          this.refs.locationSuggestion.update(service.location.label);
          this.refs.locationSuggestion.blur();
          this.handleSuggestSelect(service.location);
        }
      }

      if (service.destination) {
        if (service.destination.label.length > 0 && this.refs.destinationSuggestion) {
          this.refs.destinationSuggestion.update(service.destination.label);
          this.handleDestinationSelected(service.destination);
        } else {
          console.log('no destinationSuggestion');
        }
      }
    }, 500);

    if ('geolocation' in navigator) { // eslint-disable-line
      this.setState({
        locationPossible: false // turn true to enable our location detection
      });
    } else {
      this.setState({
        locationPossible: false
      });
    }
  }

  onLocateMeClicked() {
    navigator.geolocation.getCurrentPosition((position => { // eslint-disable-line
      const { coords } = position;
      console.log('position', position);

      const geocoder = new window.google.maps.Geocoder();
      const latlng = new window.google.maps.LatLng(coords.latitude, coords.longitude);

      geocoder.geocode({ location: latlng }, (results, status) => {
        if (status === 'OK') {
          console.log('results', results);
          if (results[0]) {
            const nearestAddress = results[0].formatted_address;
            this.refs.locationSuggestion.update(nearestAddress);
            this.handleSuggestSelect();
          } else {
            console.log('no results[0]');
          }
        } else {
          console.log('could not determine your nearest address', status);
        }
      });
    }));
  }

  onContinueClicked() {
    browserHistory.push('/location/map');
  }

  handleSuggestSelect(suggest) {
    const { dispatch, service } = this.props;

    this.servicableArea(suggest).then((result) => {
      this.setState({
        originTooFar: result,
        originValid: !result,
      });

      if (result) {
        dispatch(actions.setLocation(suggest));

        if (service.serviceType === 'tow') {
          this.setState({
            destinationVisible: true,
            destinationValid: false,
          });
        }
      }
    }).catch((response, status) => {
      console.log('google error', response, status);
    });
  }

  handleDestinationSelected(suggest) {
    const { dispatch } = this.props;

    this.servicableArea(suggest).then((result) => {
      this.setState({
        destinationTooFar: result,
        destinationValid: !result,
      });

      if (result) {
        dispatch(actions.setDestination(suggest));
      }
    }).catch((response, status) => {
      console.log('google error', response, status);
    });
  }

  servicableArea(geoSuggest) {
    return new Promise((resolve, reject) => {
      const { maps } = window.google;

      const WINNIPEG = new maps.LatLng(
        WINNIPEG_LAT,
        WINNIPEG_LNG);

      const destination = new maps.LatLng(
        geoSuggest.location.lat,
        geoSuggest.location.lng);

      // TODO: determine if geoSuggest is within range.
      const distanceService = new maps.DistanceMatrixService();

      distanceService.getDistanceMatrix({
        origins: [WINNIPEG],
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
              const distanceInKm = directions.distance.value / 1000;
              resolve(distanceInKm > 50);
            }
          }
        } else {
          reject(response, status);
        }
      });
    });
  }

  render() {
    const {
      locationPossible,
      destinationVisible,
      originTooFar,
      destinationTooFar,
      originValid,
      destinationValid,
    } = this.state;

    const {
      service,
    } = this.props;
    console.log(service);

    return (
      <div id="SelectLocationScreen">
        <div className="container">

          <h2>Where are you located?</h2>
          <div className='geo-input-from'>
            <Geosuggest
              ref='locationSuggestion'
              id='locationSuggestion'
              className='geosuggest-wrapper'
              inputClassName='geosuggest-input'
              onBlur={this.onGeoSuggestBlur}
              placeholder="Street address"
              autoActivateFirstSuggest
              queryDelay={250}
              location={new window.google.maps.LatLng(WINNIPEG_LAT, WINNIPEG_LNG)} // eslint-disable-line
              radius={60}
              ignoreBlur={false}
              onSuggestSelect={this.handleSuggestSelect.bind(this)}
              style={{
                input: {
                },
                suggests: {
                  backgroundColor: '#fff'
                },
                suggestItem: {
                  paddingTop: '6px',
                  paddingBottom: '6px'
                }
              }}
            />
            { locationPossible
              ?
                <button
                  onClick={this.onLocateMeClicked.bind(this)}
                  className='icon'
                />
              :
                <span className='empty-space' />
            }
          </div>

          <div style={{ textAlign: 'center' }}>
            {
              originTooFar
              ? <h3>
                  <strong>That location is not<br />in our service area<br /><br />:(</strong>
                </h3>
              : null
            }
          </div>

          { destinationVisible
            ?
            <div>
              <h2>Where is your destination?</h2>
              <div className='geo-input-from'>
                <Geosuggest
                  className='geosuggest-wrapper'
                  ref='destinationSuggestion'
                  inputClassName='geosuggest-input'
                  placeholder="Street address"
                  autoActivateFirstSuggest
                  queryDelay={250}
                  location={new window.google.maps.LatLng(WINNIPEG_LAT, WINNIPEG_LNG)} // eslint-disable-line
                  radius={60}
                  ignoreBlur={false}
                  onSuggestSelect={this.handleDestinationSelected.bind(this)}
                  style={{
                    input: {
                    },
                    suggests: {
                      backgroundColor: '#fff'
                    },
                    suggestItem: {
                      paddingTop: '6px',
                      paddingBottom: '6px'
                    }
                  }}
                />
                <span className='empty-space' />
              </div>
              <div style={{ textAlign: 'center' }}>
                {
                  destinationTooFar
                  ? <h3>
                      <strong>That location is not<br />in our service area<br /><br />:(</strong>
                    </h3>
                  : null
                }
              </div>
            </div>
            : null
          }
          <PrimaryButton
            title='Continue'
            onClick={this.onContinueClicked}
            disabled={originTooFar || destinationTooFar || !(originValid && destinationValid)}
            additionalStyles={{ marginTop: '64px' }}
          />
        </div> {/* container */}
      </div>
   );
  }
}

export default connect((state) => { // eslint-disable-line
  return {
    service: state.service,
  };
})(SelectLocationScreen);
