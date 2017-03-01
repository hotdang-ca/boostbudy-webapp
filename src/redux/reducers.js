const defaultState = {
  serviceType: undefined,
  serviceDescription: undefined,
  location: {},
  destination: {},
  firstname: undefined,
  lastname: undefined,
  email: undefined,
  phone: undefined,
  carDescription: undefined,
  dispatchNumber: undefined,
  distanceValue: undefined,
  orderNumber: undefined,
  quotedPrice: undefined,
  needsFlatbed: false,
  needsWinch: false,
};

export const serviceRequestReducer = (state = defaultState, action) => {
  switch (action.type) {
    case 'SET_SERVICE_TYPE': {
      return { ...state, serviceType: action.serviceType };
    }
    case 'SET_SERVICE_DESCRIPTION': {
      return { ...state, serviceDescription: action.serviceDescription };
    }
    case 'SET_LOCATION': {
      return { ...state, location: action.location };
    }
    case 'SET_DESTINATION': {
      return { ...state, destination: action.destination };
    }
    case 'SET_FIRST_NAME': {
      return { ...state, firstname: action.firstname };
    }
    case 'SET_LAST_NAME': {
      return { ...state, lastname: action.lastname };
    }
    case 'SET_EMAIL': {
      return { ...state, email: action.email };
    }
    case 'SET_PHONE_NUMBER': {
      return { ...state, phone: action.phone };
    }
    case 'SET_CAR_DESCRIPTION': {
      return { ...state, carDescription: action.carDescription };
    }
    case 'SET_DISTANCE': {
      return { ...state, distanceValue: action.distanceValue };
    }
    case 'SET_ORDER_NUMBER': {
      return { ...state, orderNumber: action.orderNumber };
    }
    case 'SET_QUOTED_PRICE': {
      return { ...state, quotedPrice: action.quotedPrice };
    }
    case 'SET_NEEDS_WINCH': {
      return { ...state, needsWinch: action.needsWinch };
    }
    case 'SET_NEEDS_FLATBED': {
      return { ...state, needsFlatbed: action.needsFlatbed };
    }

    case 'RESTORE_CACHE': {
      const { serviceType, serviceDescription, location, destination, firstname,
              orderNumber, quotedPrice, lastname, email, phone, carDescription,
              dispatchNumber, distanceValue, needsWinch, needsFlatbed }
            = action.cache;

      return {
        serviceType,
        serviceDescription,
        location,
        destination,
        firstname,
        lastname,
        email,
        phone,
        carDescription,
        dispatchNumber,
        distanceValue,
        orderNumber,
        quotedPrice,
        needsWinch,
        needsFlatbed,
      };
    }
    default:
      return state;
  }
};
