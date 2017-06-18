/* global window */

import React from 'react';
import RetinaImage from 'react-retina-image';
import Utils from './components/Utils';

class App extends React.Component {
  componentWillUpdate() {
  }

  render() {
    const { children } = this.props;

    return (
      <div id='App'>
        <Utils props={this.props} />
        <h1 className='hidden'>BoostBuddy</h1>
        <div className='logo-container'>
          <RetinaImage
            className='logo-image'
            src={['/img/logo.png', '/img/logo@2x.png']}
            checkIfRetinaImgExists={false}
          />
        </div>
        { children }
      </div>
    );
  }
}

export default App;
