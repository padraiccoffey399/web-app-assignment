import { createContext, useState } from 'react';

export const SavedPlacesContext = createContext(null);

const SavedPlacesProvider = ({ children }) => {
  const [savedPlaceIds, setSavedPlaceIds] = useState([]);

  const addSavedPlace = (placeId) => {
    setSavedPlaceIds((current) =>
      current.includes(placeId) ? current : [...current, placeId]
    );
  };

  const removeSavedPlace = (placeId) => {
    setSavedPlaceIds((current) =>
      current.filter((id) => id !== placeId)
    );
  };

  return (
    <SavedPlacesContext.Provider
      value={{ savedPlaceIds, addSavedPlace, removeSavedPlace }}
    >
      {children}
    </SavedPlacesContext.Provider>
  );
};

export default SavedPlacesProvider;