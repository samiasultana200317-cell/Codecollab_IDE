// AuthContext.jsx
// Wrap your app with <AuthProvider> once (in App.js), then any page can
// call useAuth() to know who's logged in, without prop-drilling or
// re-checking Firebase everywhere.

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';
import { syncUserProfile } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [profile, setProfile] = useState(null); // Firestore user doc (name, role, etc.)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fires whenever login state changes: login, logout, token refresh
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);

      if (user) {
        try {
          // Ensures a matching Firestore "users" doc exists, then stores it
          const { user: profileData } = await syncUserProfile();
          setProfile(profileData);
        } catch (err) {
          console.error('Failed to sync user profile:', err);
        }
      } else {
        setProfile(null);
      }

      setLoading(false);
    });

    return unsubscribe; // cleanup on unmount
  }, []);

  const value = { currentUser, profile, loading };

  // Avoids flashing a logged-out UI for a split second while Firebase checks
  if (loading) {
    return null; // or replace with a loading spinner component
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Usage in any page: const { currentUser, profile } = useAuth();
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
