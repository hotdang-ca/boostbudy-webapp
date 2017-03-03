import React, { Component } from 'react';
import Geosuggest from 'react-geosuggest';
import { browserHistory } from 'react-router';

import PrimaryButton from './common/PrimaryButton';

const { connect } = require('react-redux');
const actions = require('../redux/actions');

const { scrollUp } = require('../utils/Utils');

const DEFAULT_WINCH_PROMPT = 'Click here if you are stuck in snow, mud, grass, sand or water';
const DEFAULT_FLATBED_PROMPT = 'Click here if you have a 4WD or AWD Vehicle';

class ExtraTowOptionsScreen extends Component {
  constructor(props) {
    super(props);

    this.onContinueClicked = this.onContinueClicked.bind(this);

    this.state = {
      needsWinch: false,
      needsFlatbed: false,
      flatbedPrompt: DEFAULT_FLATBED_PROMPT,
      winchPrompt: DEFAULT_WINCH_PROMPT
    };
  }

  componentWillMount() {
    console.log('willMount');
    scrollUp();
  }

  componentDidMount() {
    setTimeout(() => {
      const { service } = this.props;
      const { needsWinch, needsFlatbed } = service;
      const { winch, flatbed } = this.refs;

      winch.checked = needsWinch;
      flatbed.checked = needsFlatbed;

      this.setState({
        needsWinch,
        needsFlatbed,
        flatbedPrompt: `${needsFlatbed ? ' ✓ ' : ''} ${DEFAULT_FLATBED_PROMPT}`,
        winchPrompt: `${needsWinch ? ' ✓ ' : ''} ${DEFAULT_WINCH_PROMPT}`
      });
    }, 500);
  }

  onContinueClicked() {
    browserHistory.push('/location');
  }

  handleToggleWinch() {
    const needsWinch = !this.state.needsWinch;
    const winchPrompt = `${needsWinch ? ' ✓ ' : ''} ${DEFAULT_WINCH_PROMPT}`;

    const { dispatch } = this.props;
    dispatch(actions.setNeedsWinch(needsWinch));

    this.setState({
      needsWinch,
      winchPrompt
    });
  }

  handleToggleFlatbed() {
    const needsFlatbed = !this.state.needsFlatbed;
    const flatbedPrompt = `${needsFlatbed ? ' ✓ ' : ''} ${DEFAULT_FLATBED_PROMPT}`;
    const { dispatch } = this.props;
    dispatch(actions.setNeedsFlatbed(needsFlatbed));

    this.setState({
      needsFlatbed,
      flatbedPrompt
    });
  }

  render() {
    return (
      <div id="ExtraTowOptionsScreen">
        <div className="container">

          <h2>Other Tow Requirements</h2>

          <label htmlFor='winch'>
              <input
                type='checkbox'
                ref='winch'
                id='winch'
                onChange={this.handleToggleWinch.bind(this)}
              />
              <div className='check'><h3>{this.state.winchPrompt}</h3></div>
          </label>

          <label htmlFor='flatbed'>
              <input
                type='checkbox'
                ref='flatbed'
                id='flatbed'
                onChange={this.handleToggleFlatbed.bind(this)}
              />
              <div className='check'><h3>{this.state.flatbedPrompt}</h3></div>
          </label>

          <PrimaryButton
            title='Continue'
            onClick={this.onContinueClicked}
            additionalStyles={{ marginTop: '64px', margin: '0 auto' }}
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
})(ExtraTowOptionsScreen);
