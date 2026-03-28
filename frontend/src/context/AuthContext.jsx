import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { api } from '../utils/api';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      console.log('Login success, storing user:', action.payload.user);
      return {
        ...state,
        token: action.payload.token,
        user: action.payload.user,
        isAuthenticated: true,
        loading: false
      };
    case 'LOGOUT':
      localStorage.removeItem('token');
      console.log('User logged out, clearing data');
      return {
        ...state,
        token: null,
        user: null,
        isAuthenticated: false,
        loading: false
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'LOAD_USER':
      console.log('Loading user data into context:', action.payload);
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false
      };
    case 'UPDATE_USER':
      console.log('Updating user in context:', action.payload);
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      };
    default:
      return state;
  }
};

const initialState = {
  token: localStorage.getItem('token'),
  user: null,
  isAuthenticated: false,
  loading: true
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const logout = useCallback(() => {
    console.log('Logging out user');
    dispatch({ type: 'LOGOUT' });
  }, []);

  const loadUser = useCallback(async () => {
    try {
      console.log('Attempting to load user with token...');
      // Do not set loading here to prevent a flicker on page load
      
      const response = await api.get('/auth/me');
      console.log('User loaded successfully:', {
        id: response.data._id,
        name: response.data.name,
        profilePicture: response.data.profilePicture,
        resume: response.data.resume
      });
      
      dispatch({ type: 'LOAD_USER', payload: response.data });
    } catch (error) {
      console.error('Load user error:', error);
      if (error.response?.status === 401) {
        console.log('Token expired or invalid, logging out');
        logout();
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    }
  }, [logout]);

  useEffect(() => {
    console.log('AuthProvider effect - token exists:', !!state.token);
    const token = localStorage.getItem('token');
    if (token) {
      loadUser();
    } else {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [loadUser]);

  const login = async (email, password) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      console.log('Attempting login for:', email);
      
      const response = await api.post('/auth/login', { email, password });
      console.log('Login response received for user:', response.data.user.name);
      
      dispatch({ type: 'LOGIN_SUCCESS', payload: response.data });
      return { success: true };
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message);
      dispatch({ type: 'SET_LOADING', payload: false });
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      };
    }
  };

  const register = async (userData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await api.post('/auth/register', userData);
      dispatch({ type: 'LOGIN_SUCCESS', payload: response.data });
      return { success: true };
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false });
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed'
      };
    }
  };

  const updateUser = (userData) => {
    console.log('Updating user data:', userData);
    dispatch({ type: 'UPDATE_USER', payload: userData });
  };

  return (
    <AuthContext.Provider value={{
      ...state,
      login,
      register,
      logout,
      loadUser,
      updateUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};