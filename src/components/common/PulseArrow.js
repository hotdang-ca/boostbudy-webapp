import React from 'react';
import RetinaImage from 'react-retina-image';

const PulseArrow = () => (
  <RetinaImage
    alt='Scroll down to learn more'
    src={['/img/arrowdown.png', '/img/arrowdown@2x.png', '/img/arrowdown@3x.png']}
    className='infinite-pulse'
  />
);

export default PulseArrow;
