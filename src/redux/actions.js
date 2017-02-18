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
