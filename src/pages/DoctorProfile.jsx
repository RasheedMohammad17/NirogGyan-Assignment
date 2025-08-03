import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Clock, Calendar, Award, GraduationCap, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BookingModal from '../components/BookingModal';

function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getDoctorById } = useApp();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  
  const doctor = getDoctorById(id);

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Doctor not found</h2>
          <button
            onClick={() => navigate('/')}
            className="text-blue-600 hover:text-blue-700 transition-colors"
          >
            Back to doctors list
          </button>
        </div>
      </div>
    );
  }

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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to doctors</span>
        </button>

        {/* Doctor Profile Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-8 py-6">
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
              <div className="relative">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white ${
                  doctor.status === 'available' ? 'bg-green-500' : 
                  doctor.status === 'busy' ? 'bg-yellow-500' : 
                  doctor.status === 'booked' ? 'bg-red-500' : 'bg-gray-500'
                }`}></div>
              </div>
              
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{doctor.name}</h1>
                <p className="text-lg text-gray-600 mb-3">{doctor.specialization}</p>
                
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="font-semibold text-gray-900">{doctor.rating}</span>
                    <span className="text-gray-600">rating</span>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Award className="h-5 w-5" />
                    <span>{doctor.experience} experience</span>
                  </div>
                </div>

                <div className="mb-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(doctor.status)}`}>
                    <Clock className="h-4 w-4 mr-1" />
                    {doctor.availability}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="px-8 py-6">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column */}
              <div>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <GraduationCap className="h-5 w-5 mr-2 text-blue-600" />
                    Education & Background
                  </h3>
                  <p className="text-gray-700 mb-2">{doctor.education}</p>
                  <p className="text-gray-600">{doctor.about}</p>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Quick Facts</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Experience:</span>
                      <span className="font-medium text-gray-900">{doctor.experience}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Specialization:</span>
                      <span className="font-medium text-gray-900">{doctor.specialization}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Available Slots:</span>
                      <span className="font-medium text-gray-900">{doctor.availableSlots.length} slots</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Available Slots */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                  Available Time Slots
                </h3>
                
                {doctor.availableSlots.length > 0 ? (
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {doctor.availableSlots.map((slot, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-200 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          <span className="font-medium text-gray-900">{formatDate(slot.date)}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-gray-700">{slot.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                    <p>No available slots at the moment</p>
                  </div>
                )}

                {/* Book Appointment Button */}
                <div className="mt-6">
                  <button
                    onClick={() => setIsBookingModalOpen(true)}
                    disabled={doctor.availableSlots.length === 0}
                    className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-colors ${
                      doctor.availableSlots.length > 0
                        ? 'bg-blue-600 hover:bg-blue-700'
                        : 'bg-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {doctor.availableSlots.length > 0 ? 'Book Appointment' : 'No Slots Available'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {isBookingModalOpen && (
        <BookingModal
          doctor={doctor}
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
        />
      )}
    </div>
  );
}

export default DoctorProfile;