import React from 'react';
import SecondaryButton from './SecondaryButton';

const ServiceDescriptionItem = ({ title, description, onClick }) => (
  <div className='service-description-item'>
    <h3>{title}</h3>
    <p>{description}</p>
    <SecondaryButton title={'Select'} onClick={onClick} />
  </div>
);

export default ServiceDescriptionItem;
