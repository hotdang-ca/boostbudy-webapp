/* eslint-disable */
// Because... Google's code sucks.

import React, { Component, PropTypes } from 'react';

class GoogleAnalytics extends Component {
  static propTypes = {
    property: PropTypes.string.isRequired
  };

  static defaultProps = {
    property: 'UA-97235928-1' // UA-101248324-1 DEV
  };

  componentWillReceiveProps(nextProps) {
    // The way GA works, it needs to be destroyed every time.
    window.ga = undefined;
    this.sendGoogleAnalytics(nextProps.property);
  }

  componentWillMount() {
    this.sendGoogleAnalytics(this.props.property);
  }

  sendGoogleAnalytics(property) {
    // DO NOT TOUCH. DO NOT REFORMAT.
    (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
    (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
    m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
    })(window,document,'script','https://www.google-analytics.com/analytics.js','ga');
    window.ga('create', property, 'auto');
    window.ga('send', 'pageview');
  }

  render() {
    return (
      <div />
    );
  }
}

export default GoogleAnalytics;
