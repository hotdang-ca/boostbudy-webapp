import React from 'react';

const PrimaryButton = ({ title, onClick, additionalStyles }) => (
  <button
    className='primary-button'
    onClick={onClick}
    style={additionalStyles}
  >
    {title}
  </button>
);

export default PrimaryButton;
