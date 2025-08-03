import React from 'react';
import { useApp } from '../context/AppContext';
import DoctorCard from './DoctorCard';

function DoctorList() {
  const { getFilteredDoctors, searchQuery } = useApp();
  const filteredDoctors = getFilteredDoctors();

  if (filteredDoctors.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 mb-4">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          {searchQuery ? 'No doctors found' : 'No doctors available'}
        </h3>
        <p className="text-gray-500">
          {searchQuery 
            ? `No doctors match your search "${searchQuery}". Try a different search term.`
            : 'Please check back later for available doctors.'
          }
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {searchQuery 
            ? `Search Results (${filteredDoctors.length})` 
            : `Available Doctors (${filteredDoctors.length})`
          }
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}

export default DoctorList;