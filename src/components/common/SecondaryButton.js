import React from 'react';

const SecondaryButton = ({ title, onClick, additionalStyles }) => (
  <button
    className='secondary-button'
    onClick={onClick}
    style={additionalStyles}
  >
    {title}
  </button>
);

export default SecondaryButton;
