import React from 'react';
import { Star, Clock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function DoctorCard({ doctor }) {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'busy':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'booked':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'unavailable':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleViewProfile = () => {
    navigate(`/doctor/${doctor.id}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 overflow-hidden group">
      <div className="p-6">
        {/* Doctor Image */}
        <div className="flex items-start space-x-4 mb-4">
          <div className="relative">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${
              doctor.status === 'available' ? 'bg-green-500' : 
              doctor.status === 'busy' ? 'bg-yellow-500' : 
              doctor.status === 'booked' ? 'bg-red-500' : 'bg-gray-500'
            }`}></div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
              {doctor.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2">{doctor.specialization}</p>
            
            {/* Rating */}
            <div className="flex items-center space-x-1 mb-2">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-900">{doctor.rating}</span>
              <span className="text-sm text-gray-500">({doctor.experience})</span>
            </div>
          </div>
        </div>

        {/* Availability Status */}
        <div className="mb-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(doctor.status)}`}>
            <Clock className="h-3 w-3 mr-1" />
            {doctor.availability}
          </span>
        </div>

        {/* Quick Info */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-1">
            <User className="h-4 w-4" />
            <span>{doctor.experience} experience</span>
          </div>
          <div className="text-right">
            <span className="font-medium text-gray-900">
              {doctor.availableSlots.length} slots available
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={handleViewProfile}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
          >
            View Profile
          </button>
          <button
            onClick={handleViewProfile}
            className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default DoctorCard;