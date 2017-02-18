import React, { Component } from 'react';
import Geosuggest from 'react-geosuggest';
import axios from 'axios';

import PrimaryButton from './common/PrimaryButton';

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
    };
  }

  componentWillMount() {
    if ('geolocation' in navigator) {
      this.setState({
        locationPossible: true
      });
    } else {
      this.setState({
        locationPossible: false
      });
    }
  }

  onLocateMeClicked(event) {
    navigator.geolocation.getCurrentPosition((position => {
      const { coords } = position;
      console.log('position', position);

      axios.get('https://maps.googleapis.com/maps/api/place/nearbysearch/json', {
        params: {
          location: `${coords.latitude},${coords.longitude}`,
          radius: 20,
          key: '***REMOVED***'
        }
      }).then(response => {
        console.log(response);
      }).catch(error => {
        console.log(error);
      });
    }));
  }

  onContinueClicked(event) {
    console.log('continue clicked');
  }

  handleSuggestSelect(suggest) {
    console.log('Suggestion selected', suggest);

    // if we need destination, make it visible
    this.setState({
      destinationVisible: true
    });

    // this.enableContinueButton();
    // else, make continue enabled
  }

  handleDestinationSelected(suggest) {
    console.log('Suggestion destination selected', suggest);

    this.enableContinueButton();
  }

  enableContinueButton() {
    console.log('setting continue');
    this.setState({
      continueDisabled: false
    });
  }

  render() {
    const { locationPossible, destinationVisible, continueDisabled } = this.state;

    return (
      <div id="SelectLocationScreen">
        <div className="container">

          <h2>Where are you located?</h2>
          <div className='geo-input-from'>
            <Geosuggest
              className='geosuggest-wrapper'
              inputClassName='geosuggest-input'
              onBlur={this.onGeoSuggestBlur}
              placeholder="Street address"
              autoActivateFirstSuggest
              queryDelay={250}
              location={new window.google.maps.LatLng(49.886083, -97.152921)}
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

          { destinationVisible
            ?
            <div>
              <h2>Where is your destination?</h2>
              <div className='geo-input-from'>
                <Geosuggest
                  className='geosuggest-wrapper'
                  inputClassName='geosuggest-input'
                  placeholder="Street address"
                  autoActivateFirstSuggest
                  queryDelay={250}
                  location={new window.google.maps.LatLng(49.886083, -97.152921)}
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
        </div> {/* container */}

        <PrimaryButton
          title='Continue'
          onClick={this.onContinueClicked}
          disabled={continueDisabled}
          additionalStyles={{ marginTop: '64px' }}
        />

      </div>
   );
  }
}

export default SelectLocationScreen;
