import React from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleEmergency = () => {
    alert('Emergency services: Call 911 or your local emergency number immediately!');
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">HealthCare+</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Find Doctors
            </Link>
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Book Appointment
            </Link>
            <button 
              onClick={() => alert('My Appointments feature coming soon!')}
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              My Appointments
            </button>
            <button 
              onClick={() => alert('Contact: support@healthcare.com | Phone: (555) 123-4567')}
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Contact
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button 
              onClick={handleEmergency}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              Emergency
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Find Doctors
              </Link>
              <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Book Appointment
              </Link>
              <button 
                onClick={() => {
                  alert('My Appointments feature coming soon!');
                  setIsMenuOpen(false);
                }}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-left"
              >
                My Appointments
              </button>
              <button 
                onClick={() => {
                  alert('Contact: support@healthcare.com | Phone: (555) 123-4567');
                  setIsMenuOpen(false);
                }}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium text-left"
              >
                Contact
              </button>
              <button 
                onClick={() => {
                  handleEmergency();
                  setIsMenuOpen(false);
                }}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium w-fit"
              >
                Emergency
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;