import React, { Component } from 'react';

const { connect } = require('react-redux');

class Utils extends Component {
  componentWillUpdate() {
    console.log('will update');
    scroll(0, 0); // eslint-disable-line
  }

  render() {
    return (
      <div id="utils" />
    );
  }
}

export default connect()(Utils);
