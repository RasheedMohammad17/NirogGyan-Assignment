import React, { createContext, useContext, useReducer } from 'react';
import { doctors } from '../data/doctors';

const AppContext = createContext();

const initialState = {
  doctors: doctors,
  appointments: [],
  searchQuery: '',
  selectedDoctor: null,
  loading: false,
  error: null
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload
      };
    case 'SET_SELECTED_DOCTOR':
      return {
        ...state,
        selectedDoctor: action.payload
      };
    case 'ADD_APPOINTMENT':
      return {
        ...state,
        appointments: [...state.appointments, action.payload]
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const setSearchQuery = (query) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  const setSelectedDoctor = (doctor) => {
    dispatch({ type: 'SET_SELECTED_DOCTOR', payload: doctor });
  };

  const addAppointment = (appointment) => {
    dispatch({ type: 'ADD_APPOINTMENT', payload: appointment });
  };

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const getFilteredDoctors = () => {
    if (!state.searchQuery) return state.doctors;
    
    return state.doctors.filter(doctor =>
      doctor.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(state.searchQuery.toLowerCase())
    );
  };

  const getDoctorById = (id) => {
    return state.doctors.find(doctor => doctor.id === parseInt(id));
  };

  const value = {
    ...state,
    setSearchQuery,
    setSelectedDoctor,
    addAppointment,
    setLoading,
    setError,
    getFilteredDoctors,
    getDoctorById
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}