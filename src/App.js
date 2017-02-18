import React from 'react';
import RetinaImage from 'react-retina-image';

const App = ({ children }) => (
  // probably the NavBar will also go here.

  <div id='App'>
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

export default App;
