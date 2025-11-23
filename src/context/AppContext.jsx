import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    // Load menu items from localStorage
    const savedMenuItems = localStorage.getItem('menuItems');
    if (savedMenuItems) {
      setMenuItems(JSON.parse(savedMenuItems));
    }

    // Load user data from localStorage
    const savedUserData = localStorage.getItem('userData');
    if (savedUserData) {
      setUserData(JSON.parse(savedUserData));
      setIsAuthenticated(true);
    }

    // Load reviews from localStorage
    const savedReviews = localStorage.getItem('reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    }
  }, []);

  const addMenuItem = (item) => {
    const newMenuItems = [...menuItems, item];
    setMenuItems(newMenuItems);
    localStorage.setItem('menuItems', JSON.stringify(newMenuItems));
  };

  const deleteMenuItem = (index) => {
    const newMenuItems = menuItems.filter((_, i) => i !== index);
    setMenuItems(newMenuItems);
    localStorage.setItem('menuItems', JSON.stringify(newMenuItems));
  };

  const verifyAdminKey = (key) => {
    return key === 'Faizan';
  };

  const updateUserData = (data) => {
    setUserData(data);
    setIsAuthenticated(true);
    localStorage.setItem('userData', JSON.stringify(data));
  };

  const signOut = () => {
    setUserData(null);
    setIsAuthenticated(false);
    localStorage.removeItem('userData');
  };

  const addReview = (review) => {
    const newReviews = [...reviews, review];
    setReviews(newReviews);
    localStorage.setItem('reviews', JSON.stringify(newReviews));
  };

  const deleteReview = (reviewId) => {
    const newReviews = reviews.filter(review => review.id !== reviewId);
    setReviews(newReviews);
    localStorage.setItem('reviews', JSON.stringify(newReviews));
  };

  return (
    <AppContext.Provider
      value={{
        menuItems,
        addMenuItem,
        deleteMenuItem,
        verifyAdminKey,
        userData,
        updateUserData,
        isAuthenticated,
        setIsAuthenticated,
        signOut,
        reviews,
        addReview,
        deleteReview
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  return useContext(AppContext);
}; 