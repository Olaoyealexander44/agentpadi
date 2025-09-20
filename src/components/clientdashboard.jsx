import { useState, useEffect } from "react";
import { Search, Heart, Trash2, Filter } from "lucide-react";

export default function SavedHousesDashboard() {
  const [sort, setSort] = useState("recent");
  const [savedProperties, setSavedProperties] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  console.log('SavedHousesDashboard component rendered');
  console.log('Current saved properties:', savedProperties);

  // Load saved properties from localStorage
  useEffect(() => {
    const loadSavedProperties = () => {
      try {
        const saved = JSON.parse(localStorage.getItem('savedProperties') || '[]');
        
        // Add sample data for testing if no data exists
        if (saved.length === 0) {
          const sampleData = [
            {
              id: 1,
              title: "Modern 3BR Apartment",
              location: "Downtown Lagos",
              price: "₦2,500,000",
              img: "/images/houserent2.svg",
              savedDate: new Date().toISOString(),
              description: "Stunning 3-bedroom apartment in the heart of Downtown Lagos featuring contemporary design and premium finishes. The property includes a spacious living room with floor-to-ceiling windows, modern kitchen with stainless steel appliances, master bedroom with en-suite bathroom, and two additional well-appointed bedrooms. Located in a secure building with 24/7 security, elevator access, backup power, and covered parking. Walking distance to shopping centers, restaurants, and business districts.",
              features: ["3 Bedrooms", "2 Bathrooms", "Modern Kitchen", "Parking", "Security"],
              status: "Available"
            },
            {
              id: 2,
              title: "Luxury Villa",
              location: "Victoria Island",
              price: "₦8,000,000",
              img: "/images/houserent2.svg",
              savedDate: new Date().toISOString(),
              description: "Exquisite luxury villa on prestigious Victoria Island offering unparalleled elegance and comfort. This magnificent property features 5 spacious bedrooms with walk-in closets, 4 bathrooms with marble finishes, grand living areas with high ceilings, gourmet kitchen with island, private swimming pool, and beautifully landscaped gardens. The villa includes a 3-car garage, generator house, staff quarters, and advanced security systems. Perfect for executives and affluent families seeking the ultimate in luxury living.",
              features: ["5 Bedrooms", "4 Bathrooms", "Swimming Pool", "Garden", "3-Car Garage"],
              status: "Available"
            }
          ];
          localStorage.setItem('savedProperties', JSON.stringify(sampleData));
          setSavedProperties(sampleData);
          console.log('Added sample data for testing:', sampleData);
        } else {
          setSavedProperties(saved);
          console.log('Loaded saved properties:', saved);
        }
      } catch (error) {
        console.error('Error loading saved properties:', error);
        setSavedProperties([]);
      }
    };

    loadSavedProperties();

    // Listen for storage changes to update in real-time
    const handleStorageChange = () => {
      loadSavedProperties();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('savedPropertiesUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('savedPropertiesUpdated', handleStorageChange);
    };
  }, []);

  // Filter and sort saved properties with error handling
  const filteredAndSortedProperties = savedProperties
    .filter(property => {
      if (!property || !property.title || !property.location) return false;
      return property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
             property.location.toLowerCase().includes(searchTerm.toLowerCase());
    })
    .sort((a, b) => {
      try {
        switch (sort) {
          case 'price_low':
            const priceA = parseFloat((a.price || '0').replace(/[^\d]/g, '')) || 0;
            const priceB = parseFloat((b.price || '0').replace(/[^\d]/g, '')) || 0;
            return priceA - priceB;
          case 'price_high':
            const priceA2 = parseFloat((a.price || '0').replace(/[^\d]/g, '')) || 0;
            const priceB2 = parseFloat((b.price || '0').replace(/[^\d]/g, '')) || 0;
            return priceB2 - priceA2;
          case 'name':
            return (a.title || '').localeCompare(b.title || '');
          case 'recent':
          default:
            const dateA = new Date(a.savedDate || 0);
            const dateB = new Date(b.savedDate || 0);
            return dateB - dateA;
        }
      } catch (error) {
        console.warn('Error sorting properties:', error);
        return 0;
      }
    });

  // Remove property from saved list
  const removeSavedProperty = (propertyId) => {
    const updatedSaved = savedProperties.filter(prop => prop.id !== propertyId);
    localStorage.setItem('savedProperties', JSON.stringify(updatedSaved));
    setSavedProperties(updatedSaved);
    
    // Dispatch event to update other components
    window.dispatchEvent(new Event('savedPropertiesUpdated'));
  };

  // Handle proceed to payment
  const handleProceedToPayment = (property) => {
    setSelectedProperty(property);
    setShowPaymentModal(true);
  };

  // Handle payment method selection
  const handlePaymentMethod = (method) => {
    console.log(`Payment method selected: ${method} for property: ${selectedProperty.title}`);
    // Here you can add logic to redirect to specific payment gateways
    alert(`Redirecting to ${method} payment for ${selectedProperty.title}`);
    setShowPaymentModal(false);
  };

  // Format date for display
  const formatSavedDate = (dateString) => {
    const savedDate = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - savedDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 14) return '1 week ago';
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  // Get status badge styling
  const getStatusBadge = (status = 'Available') => {
    const statusConfig = {
      'Available': {
        bg: 'bg-emerald-500',
        text: 'text-white',
        icon: '✓'
      },
      'Pending': {
        bg: 'bg-amber-500',
        text: 'text-white',
        icon: '⏳'
      },
      'Not Available': {
        bg: 'bg-red-500',
        text: 'text-white',
        icon: '✕'
      },
      'Under Review': {
        bg: 'bg-blue-500',
        text: 'text-white',
        icon: '👁'
      }
    };

    const config = statusConfig[status] || statusConfig['Available'];
    
    return (
      <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${config.bg} ${config.text} shadow-sm`}>
        <span className="text-xs">{config.icon}</span>
        <span>{status}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Client Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage your saved properties and bookings</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search properties..."
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4DAA57] focus:border-transparent w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Status Banner */}
        <div className="bg-gradient-to-r from-[#4DAA57] to-[#45a049] text-white rounded-2xl p-6 mb-8 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Property Management</h2>
              <p className="text-white/90">You have <span className="font-bold">{savedProperties.length} saved properties</span> and <span className="font-bold">1 active booking</span></p>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">{savedProperties.length}</p>
                <p className="text-gray-500 text-sm font-medium">Saved Properties</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <span className="text-green-600 font-bold text-lg">✓</span>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">1</p>
                <p className="text-gray-500 text-sm font-medium">Active Bookings</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Filter className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">{filteredAndSortedProperties.length}</p>
                <p className="text-gray-500 text-sm font-medium">Filtered Results</p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls Section */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <select
              className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#4DAA57] focus:border-transparent shadow-sm"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="recent">📅 Most Recent</option>
              <option value="price_low">💰 Price: Low to High</option>
              <option value="price_high">💎 Price: High to Low</option>
              <option value="name">🔤 Name A–Z</option>
            </select>
          </div>
          <button className="bg-[#4DAA57] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#45a049] transition-colors shadow-sm">
            <Filter className="w-5 h-5 inline mr-2" />
            Advanced Filters
          </button>
        </div>

        {/* Properties Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-4 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#4DAA57]" />
              Saved Properties
              <span className="bg-[#4DAA57] text-white text-sm px-2 py-1 rounded-full font-medium ml-2">
                {filteredAndSortedProperties.length}
              </span>
            </h3>
          </div>
          
          <div className="p-6">
            {filteredAndSortedProperties.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-12 h-12 text-gray-400" />
                </div>
                <h4 className="text-xl font-semibold text-gray-700 mb-2">
                  {searchTerm ? 'No properties found' : 'No saved properties yet'}
                </h4>
                <p className="text-gray-500 max-w-md mx-auto">
                  {searchTerm 
                    ? `No properties match "${searchTerm}". Try adjusting your search.`
                    : 'Start saving properties by clicking the heart icon on property cards'
                  }
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredAndSortedProperties.map((property, index) => (
                  <div
                    key={property.id}
                    className="bg-gradient-to-r from-white to-gray-50 rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Property Image */}
                      <div className="flex-shrink-0">
                        <img 
                          src={property.img || '/images/houserent2.svg'} 
                          alt="Property" 
                          className="w-full lg:w-32 h-32 rounded-xl object-cover shadow-md" 
                        />
                      </div>
                      
                      {/* Property Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="text-xl font-bold text-gray-900">{property.title}</h4>
                              {property.category && (
                                <span className="bg-[#4DAA57] text-white text-xs px-2 py-1 rounded-full font-medium">
                                  {property.category}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-gray-600 mb-3">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                              </svg>
                              <span className="font-medium">{property.location}</span>
                            </div>
                            
                            {/* Property Features */}
                            {property.features && property.features.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-3">
                                {property.features.map((feature, idx) => (
                                  <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md font-medium">
                                    {feature}
                                  </span>
                                ))}
                              </div>
                            )}
                            
                            {/* Property Description */}
                            {property.description && (
                              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                {property.description}
                              </p>
                            )}
                            
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>Saved {formatSavedDate(property.savedDate)}</span>
                              {getStatusBadge(property.status)}
                            </div>
                          </div>
                          
                          {/* Price and Actions */}
                          <div className="flex flex-col items-end gap-3">
                            <div className="text-right">
                              <p className="text-2xl font-bold text-[#4DAA57]">{property.price}</p>
                              <p className="text-gray-500 text-sm">per month</p>
                            </div>
                            
                            <div className="flex flex-col gap-2">
                              <button 
                                onClick={() => handleProceedToPayment(property)}
                                className="bg-[#4DAA57] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#45a049] transition-colors text-sm"
                              >
                                Proceed to Payment
                              </button>
                              <div className="flex gap-2">
                                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors text-sm">
                                  View Details
                                </button>
                                <button 
                                  onClick={() => removeSavedProperty(property.id)}
                                  className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-200 transition-colors text-sm flex items-center gap-1"
                                >
                                  <Trash2 className="w-4 h-4" />
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Payment Modal */}
      {showPaymentModal && selectedProperty && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Choose Payment Method</h3>
                <button 
                  onClick={() => setShowPaymentModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Property Info */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <h4 className="font-semibold text-gray-900">{selectedProperty.title}</h4>
                <p className="text-gray-600 text-sm">{selectedProperty.location}</p>
                <p className="text-[#4DAA57] font-bold text-lg mt-2">{selectedProperty.price}/month</p>
              </div>

              {/* Payment Options */}
              <div className="space-y-3">
                <button 
                  onClick={() => handlePaymentMethod('Paystack')}
                  className="w-full bg-blue-600 text-white p-4 rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-3"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  Pay with Paystack
                </button>

                <button 
                  onClick={() => handlePaymentMethod('Flutterwave')}
                  className="w-full bg-orange-500 text-white p-4 rounded-xl font-medium hover:bg-orange-600 transition-colors flex items-center justify-center gap-3"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  Pay with Flutterwave
                </button>

                <button 
                  onClick={() => handlePaymentMethod('Bank Transfer')}
                  className="w-full bg-green-600 text-white p-4 rounded-xl font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-3"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11,8H13V16H11V8M9,2V4H15V2H9M19,4V6H21V4H19M19,16V18H21V16H19M5,16V18H7V16H5M5,4V6H7V4H5M3,8H5V16H3V8M19,8H21V16H19V8Z"/>
                  </svg>
                  Bank Transfer
                </button>

                <button 
                  onClick={() => handlePaymentMethod('USSD')}
                  className="w-full bg-purple-600 text-white p-4 rounded-xl font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-3"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z"/>
                  </svg>
                  USSD Payment
                </button>

                <button 
                  onClick={() => handlePaymentMethod('Crypto')}
                  className="w-full bg-yellow-500 text-white p-4 rounded-xl font-medium hover:bg-yellow-600 transition-colors flex items-center justify-center gap-3"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6Z"/>
                  </svg>
                  Cryptocurrency
                </button>
              </div>

              {/* Cancel Button */}
              <button 
                onClick={() => setShowPaymentModal(false)}
                className="w-full mt-4 bg-gray-100 text-gray-700 p-3 rounded-xl font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-gray-500">
            <p>&copy; 2024 Agent Paddi. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
