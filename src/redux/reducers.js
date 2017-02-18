const defaultState = {
  serviceType: undefined,
  location: {},
  destination: {},
  firstName: undefined,
  lastName: undefined,
  email: undefined,
  phone: undefined,
  dispatchNumber: undefined
};

export const serviceRequestReducer = (state = defaultState, action) => {
  switch (action.type) {
    case 'SET_SERVICE_TYPE': {
      return { ...state, serviceType: action.serviceType };
    }
    case 'SET_LOCATION': {
      return { ...state, location: action.location };
    }
    case 'SET_DESTINATION': {
      return { ...state, destination: action.destination };
    }
    case 'RESTORE_CACHE': {
      const { serviceType, location, destination, firstName,
              lastName, email, phone, dispatchNumber } = action.cache;
      return {
        serviceType,
        location,
        destination,
        firstName,
        lastName,
        email,
        phone,
        dispatchNumber
      };
    }
    default:
      return state;
  }
};
