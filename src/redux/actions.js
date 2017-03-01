export const restoreCache = (cache) => { // eslint-disable-line
  return {
    type: 'RESTORE_CACHE',
    cache
  };
};

export const setServiceType = (serviceType) => { // eslint-disable-line
  return {
    type: 'SET_SERVICE_TYPE',
    serviceType
  };
};

export const setServiceDesecription = (serviceDescription) => { // eslint-disable-line
  return {
    type: 'SET_SERVICE_DESCRIPTION',
    serviceDescription
  };
};

export const setLocation = (location) => {// eslint-disable-line
  return {
    type: 'SET_LOCATION',
    location
  };
};

export const setDestination = (destination) => {// eslint-disable-line
  return {
    type: 'SET_DESTINATION',
    destination
  };
};

export const setFirstname = (firstname) => {
  return {
    type: 'SET_FIRST_NAME',
    firstname
  };
};

export const setLastname = (lastname) => {
  return {
    type: 'SET_LAST_NAME',
    lastname
  };
};

export const setPhoneNumber = (phone) => {
  return {
    type: 'SET_PHONE_NUMBER',
    phone
  };
};

export const setEmail = (email) => {
  return {
    type: 'SET_EMAIL',
    email
  };
};

export const setCarDescription = (carDescription) => {
  return {
    type: 'SET_CAR_DESCRIPTION',
    carDescription
  };
};

export const setDistanceValue = (distanceValue) => {
  return {
    type: 'SET_DISTANCE',
    distanceValue
  };
};

export const setOrderNumber = (orderNumber) => {
  return {
    type: 'SET_ORDER_NUMBER',
    orderNumber
  };
};

export const setQuotedPrice = (quotedPrice) => {
  return {
    type: 'SET_QUOTED_PRICE',
    quotedPrice
  };
};

export const setNeedsWinch = (needsWinch) => {
  return {
    type: 'SET_NEEDS_WINCH',
    needsWinch
  };
};

export const setNeedsFlatbed = (needsFlatbed) => {
  return {
    type: 'SET_NEEDS_FLATBED',
    needsFlatbed
  };
};
