import React, { Component } from 'react';
import Geosuggest from 'react-geosuggest';
import Map, { Marker } from 'google-maps-react';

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
    this.enableContinueButton = this.enableContinueButton.bind(this);

    this.state = {
      locationPossible: false,
      destinationVisible: false,
      continueDisabled: true,
      originSelected: false,
      destinationSelected: false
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
    dispatch(actions.setLocation(suggest));

    console.log(service.serviceType);

    if (service.serviceType === 'tow') {
      this.setState({
        destinationVisible: true,
        originSelected: true,
      });
    } else {
      this.setState({
        originSelected: true,
      });
      this.enableContinueButton();
    }
  }

  handleDestinationSelected(suggest) {
    const { dispatch } = this.props;
    dispatch(actions.setDestination(suggest));

    this.enableContinueButton();
  }

  enableContinueButton() {
    console.log('setting continue');
    this.setState({
      continueDisabled: false
    });
  }

  render() {
    const { originSelected, destinationSelected, locationPossible, destinationVisible, continueDisabled } = this.state;
    const { service } = this.props;
    let lat = WINNIPEG_LAT;
    let lng = WINNIPEG_LNG;

    if (service.location && service.location.location) {
      lat = service.location.location.lat;
      lng = service.location.location.lng;
    }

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
          <div>
            { originSelected
              ?
                <Map
                  google={window.google}
                  center={new window.google.maps.LatLng(lat, lng)}
                  zoom={14}
                  style={{
                    border: '1px solid #ff0000',
                    height: '250px',
                    position: 'relative'
                  }}
                >
                  <Marker
                    name={'Your location'}
                    position={{ lat, lng }}
                  />
                </Map>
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
            </div>
            : null
          }
          <PrimaryButton
            title='Continue'
            onClick={this.onContinueClicked}
            disabled={continueDisabled}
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
