import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  name: string;
  email: string;
  currentCountry: string;
  countriesOfInterest: string[];
  rolesOfInterest: string[];
  resume: string;
  academicLevel: string;
  bio: string;
}

interface AuthContextProps {
  isSignedIn: boolean;
  userProfile: UserProfile;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
}

const defaultProfile: UserProfile = {
  name: 'test1',
  email: 'tester1@test.com',
  currentCountry: 'Singapore',
  countriesOfInterest: ['Singapore', 'United States'],
  rolesOfInterest: ['Software Engineering & Technology'],
  resume: 'Experienced Software Engineer specializing in React, TypeScript, and high-performance financial systems.',
  academicLevel: "Bachelor's Degree",
  bio: 'Passionate developer dedicated to building secure, scalable fintech solutions.',
};

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSignedIn, setIsSignedIn] = useState<boolean>(() => {
    const savedStatus = localStorage.getItem('visa-careers-portal-signed-in');
    return savedStatus === 'true';
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const savedProfile = localStorage.getItem('visa-careers-portal-profile');
    if (savedProfile) {
      try {
        return JSON.parse(savedProfile);
      } catch (e) {
        console.error('Failed to parse user profile', e);
      }
    }
    return defaultProfile;
  });

  const signIn = (email: string, name?: string) => {
    setIsSignedIn(true);
    localStorage.setItem('visa-careers-portal-signed-in', 'true');
    if (email) {
      const updated = { ...userProfile, email, name: name || userProfile.name };
      setUserProfile(updated);
      localStorage.setItem('visa-careers-portal-profile', JSON.stringify(updated));
    }
  };

  const signOut = () => {
    setIsSignedIn(false);
    localStorage.setItem('visa-careers-portal-signed-in', 'false');
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    setUserProfile((prev) => {
      const updated = { ...prev, ...profile };
      localStorage.setItem('visa-careers-portal-profile', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ isSignedIn, userProfile, signIn, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
