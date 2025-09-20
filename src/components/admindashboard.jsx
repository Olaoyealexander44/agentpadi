import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search as SearchIcon,
  Plus,
  Download,
  Home,
  CheckCircle2,
  Clock,
  Ban,
  Eye,
  Bookmark,
  Filter,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Edit,
  Trash2,
} from "lucide-react";

const statusColors = {
  Active: "bg-[#4DAA57] text-white",
  Pending: "bg-[#FFC73C] text-[#0D0C22]",
  "Not Available": "bg-red-500 text-white",
};

const AdminDashboard = () => {
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Function to update property status
  const updatePropertyStatus = (propertyId, newStatus) => {
    setListings(prev => 
      prev.map(listing => 
        listing.id === propertyId 
          ? { ...listing, status: newStatus }
          : listing
      )
    );
  };

  // Function to delete property
  const deleteProperty = (propertyId) => {
    const property = listings.find(listing => listing.id === propertyId);
    const propertyInfo = property ? `${property.type} in ${property.location}` : 'this property';
    
    if (window.confirm(`Are you sure you want to delete ${propertyInfo}?\n\nThis action cannot be undone and will permanently remove the property from your listings.`)) {
      try {
        // Remove from state
        const updatedListings = listings.filter(listing => listing.id !== propertyId);
        setListings(updatedListings);
        
        // Update localStorage
        localStorage.setItem('propertyListings', JSON.stringify(updatedListings));
        
        // Dispatch event to notify other components
        window.dispatchEvent(new Event('propertyListingsUpdated'));
        
        console.log(`Property ${propertyId} deleted successfully`);
        
        // Show success feedback
        alert(`Property "${propertyInfo}" has been successfully deleted.`);
      } catch (error) {
        console.error('Error deleting property:', error);
        alert('Failed to delete property. Please try again.');
      }
    }
  };

  // Function to edit property
  const editProperty = (property) => {
    // Find the index of the property in the original listings array
    const editIndex = listings.findIndex(listing => listing.id === property.id);
    
    // Navigate to property form with the property data for editing
    navigate('/propertylisting', { 
      state: { 
        ...property,
        editIndex: editIndex >= 0 ? editIndex : null
      } 
    });
  };

  // Function to refresh listings from localStorage
  const refreshListings = () => {
    try {
      const savedListings = localStorage.getItem('propertyListings');
      console.log('Raw localStorage data:', savedListings);
      
      if (savedListings) {
        const parsedListings = JSON.parse(savedListings);
        console.log('Parsed listings:', parsedListings);
        
        const transformedListings = parsedListings.map((listing, index) => ({
          id: index + 1,
          title: `${listing.bedrooms || 1}-Bedroom ${listing.type || 'Property'}`,
          type: listing.type || 'Unknown',
          location: listing.location || 'Unknown Location',
          bedrooms: listing.bedrooms || 0,
          bathrooms: listing.bathrooms || 0,
          toilets: listing.toilets || 0,
          parking: listing.parking || 0,
          category: listing.category || 'for rent',
          status: 'Active',
          price: listing.price ? `₦${parseInt(listing.price).toLocaleString()} / annum` : 'Price not set',
          views: Math.floor(Math.random() * 1000) + 100,
          uploaded: new Date().toISOString().split('T')[0],
          rating: (Math.random() * 2 + 3).toFixed(1),
          description: listing.description || 'No description available',
          agent: listing.agent || null
        }));
        
        console.log('Transformed listings:', transformedListings);
        setListings(transformedListings);
      } else {
        console.log('No listings found in localStorage');
        setListings([]);
      }
    } catch (error) {
      console.error('Error refreshing listings:', error);
      setListings([]);
    }
  };

  // Load property data from localStorage
  useEffect(() => {
    const loadListings = () => {
      try {
        const savedListings = localStorage.getItem('propertyListings');
        if (savedListings) {
          const parsedListings = JSON.parse(savedListings);
          // Transform the data to match admin dashboard format
          const transformedListings = parsedListings.map((listing, index) => ({
            id: index + 1,
            title: `${listing.bedrooms || 1}-Bedroom ${listing.type || 'Property'}`,
            type: listing.type || 'Unknown',
            location: listing.location || 'Unknown Location',
            bedrooms: listing.bedrooms || 0,
            bathrooms: listing.bathrooms || 0,
            toilets: listing.toilets || 0,
            parking: listing.parking || 0,
            category: listing.category || 'for rent',
            status: 'Active', // Default status for submitted properties
            price: listing.price ? `₦${parseInt(listing.price).toLocaleString()} / annum` : 'Price not set',
            views: listing.views || 0, // Use actual view count from localStorage
            uploaded: new Date().toISOString().split('T')[0], // Current date
            rating: (Math.random() * 2 + 3).toFixed(1), // Random rating between 3-5
            description: listing.description || 'No description available',
            agent: listing.agent || null
          }));
          setListings(transformedListings);
        } else {
          setListings([]); // No listings found
        }
      } catch (error) {
        console.error('Error loading listings:', error);
        setListings([]);
      }
    };

    loadListings();
    
    // Listen for storage changes to update in real-time
    const handleStorageChange = (e) => {
      if (e.key === 'propertyListings') {
        loadListings();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom events when localStorage is updated from the same tab
    const handleCustomUpdate = () => {
      loadListings();
    };
    
    window.addEventListener('propertyListingsUpdated', handleCustomUpdate);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('propertyListingsUpdated', handleCustomUpdate);
    };
  }, []);

  const metrics = useMemo(() => {
    const total = listings.length;
    const active = listings.filter((l) => l.status === "Active").length;
    const pending = listings.filter((l) => l.status === "Pending").length;
    const notAvailable = listings.filter((l) => l.status === "Not Available").length;
    const views = listings.reduce((sum, l) => sum + l.views, 0);
    const bookings = 8;
    return { total, active, pending, notAvailable, views, bookings };
  }, [listings]);

  const filtered = useMemo(() => {
    let arr = listings;
    if (statusFilter !== "All") arr = arr.filter((l) => l.status === statusFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      arr = arr.filter((l) => l.title.toLowerCase().includes(q));
    }
    return arr;
  }, [listings, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, currentPage, pageSize]);

  const metricCards = [
    { label: "Total Listings", value: metrics.total, icon: Home, color: "text-[#4DAA57]" },
    { label: "Active", value: metrics.active, icon: CheckCircle2, color: "text-[#4DAA57]" },
    { label: "Pending", value: metrics.pending, icon: Clock, color: "text-[#FFC73C]" },
    { label: "Not Available", value: metrics.notAvailable, icon: Ban, color: "text-red-500" },
    { label: "Total Views", value: metrics.views.toLocaleString(), icon: Eye, color: "text-[#4DAA57]" },
    { label: "Total Bookings", value: metrics.bookings, icon: Bookmark, color: "text-[#4DAA57]" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-[#0D0C22]">
      {/* Header */}
      <header className="bg-[#0D0C22] text-white">
        <div className="container mx-auto p-4 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <span className="text-xs bg-white/10 px-2 py-1 rounded">v1.0</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <SearchIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/70" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search listings..."
                className="pl-9 pr-3 py-2 rounded-lg bg-[#1b1a33] border border-[#2a2944] focus:outline-none w-48 md:w-64"
              />
            </div>
            <button 
              onClick={() => navigate('/propertylisting')}
              className="bg-[#4DAA57] hover:brightness-105 text-white rounded-lg px-3 py-2 flex items-center gap-2 text-sm md:text-base"
            >
              <Plus className="w-4 h-4" /> New Listing
            </button>
            <button 
              onClick={refreshListings}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-3 py-2 flex items-center gap-2 text-sm md:text-base"
              title="Refresh listings"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button 
              onClick={() => {
                console.log('🔍 Debug localStorage:');
                console.log('Raw data:', localStorage.getItem('propertyListings'));
                console.log('Current listings state:', listings);
                console.log('Filtered listings:', filtered);
                console.log('Page items:', pageItems);
                alert(`Found ${listings.length} listings in state`);
              }}
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg px-3 py-2 text-sm md:text-base"
              title="Debug data"
            >
              Debug
            </button>
            <button 
              onClick={() => {
                const testData = [
                  {
                    type: 'Apartment',
                    location: 'Lagos, Nigeria',
                    bedrooms: 2,
                    bathrooms: 2,
                    toilets: 2,
                    parking: 1,
                    category: 'for rent',
                    price: '500000',
                    description: 'Test property'
                  }
                ];
                localStorage.setItem('propertyListings', JSON.stringify(testData));
                window.dispatchEvent(new CustomEvent('propertyListingsUpdated'));
                alert('Test data added!');
              }}
              className="bg-green-600 hover:bg-green-700 text-white rounded-lg px-3 py-2 text-sm md:text-base"
              title="Add test data"
            >
              Test
            </button>
            <button className="bg-white/10 hover:bg-white/20 rounded-lg px-3 py-2 flex items-center gap-2 text-sm md:text-base">
              <Download className="w-4 h-4" /> Export
            </button>
            <div className="flex items-center gap-2">
              <img src="https://via.placeholder.com/32" alt="Admin" className="rounded-full" />
              <span className="hidden md:inline">Admin</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4">
        {/* Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
          {metricCards.map((m) => (
            <div key={m.label} className="bg-white shadow rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{m.label}</p>
                  <h2 className={`text-2xl font-bold ${m.color}`}>{m.value}</h2>
                </div>
                <m.icon className={`w-6 h-6 ${m.color}`} />
              </div>
            </div>
          ))}
        </section>

        {/* Toolbar */}
        <section className="bg-white shadow rounded-lg p-4 mb-4">
          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">Filters</span>
              <select
                className="border rounded-lg px-2 py-1"
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              >
                <option>All</option>
                <option>Active</option>
                <option>Pending</option>
                <option>Not Available</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Rows per page</span>
              <select
                className="border rounded-lg px-2 py-1"
                value={pageSize}
                onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </div>
          </div>
        </section>

        {/* Property Table (desktop) */}
        <section className="bg-white shadow rounded-lg overflow-hidden hidden md:block">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-[#0D0C22] text-white">
                <tr>
                  <th className="p-3 text-left text-sm font-semibold">Type</th>
                  <th className="p-3 text-left text-sm font-semibold">Location</th>
                  <th className="p-3 text-left text-sm font-semibold">Status</th>
                  <th className="p-3 text-left text-sm font-semibold">Price</th>
                  <th className="p-3 text-left text-sm font-semibold">Views</th>
                  <th className="p-3 text-left text-sm font-semibold">Uploaded</th>
                  <th className="p-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.map((listing) => (
                  <tr key={listing.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">
                      <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-md text-xs font-medium">
                        {listing.type}
                      </span>
                    </td>
                    <td className="p-3 text-sm">{listing.location}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded-md font-bold text-xs ${statusColors[listing.status]}`}
                      >
                        {listing.status}
                      </span>
                    </td>
                    <td className="p-3 font-medium">{listing.price}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4 text-gray-400" />
                        <span>{listing.views.toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="p-3 text-sm text-gray-600">{listing.uploaded}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <button 
                          className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-sm transition-colors"
                          onClick={() => navigate('/propertydetails', { state: listing })}
                          title="View property details"
                        >
                          View
                        </button>
                        <button 
                          className="px-2 py-1 rounded bg-[#4DAA57] hover:brightness-105 text-white text-sm transition-all"
                          onClick={() => editProperty(listing)}
                          title="Edit property"
                        >
                          Edit
                        </button>
                        <button 
                          className="px-2 py-1 rounded bg-red-100 hover:bg-red-200 text-red-600 text-sm transition-colors"
                          onClick={() => deleteProperty(listing.id)}
                          title="Delete property"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {pageItems.length === 0 && (
                  <tr>
                    <td className="p-6 text-center text-gray-500" colSpan={7}>
                      <div className="flex flex-col items-center gap-2">
                        <Home className="w-8 h-8 text-gray-400" />
                        <p className="text-lg font-medium">No property listings found</p>
                        <p className="text-sm">
                          {listings.length === 0 
                            ? "Submit a property through the property listing form to see it here."
                            : "Try adjusting your search or filter criteria."
                          }
                        </p>
                        {listings.length === 0 && (
                          <button 
                            onClick={() => navigate('/propertylisting')}
                            className="mt-2 bg-[#4DAA57] hover:brightness-105 text-white rounded-lg px-4 py-2 flex items-center gap-2"
                          >
                            <Plus className="w-4 h-4" /> Add First Property
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 p-3">
            <p className="text-sm text-gray-600">
              Showing {(currentPage - 1) * pageSize + (pageItems.length ? 1 : 0)}-
              {(currentPage - 1) * pageSize + pageItems.length} of {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                className="px-3 py-1 border rounded disabled:opacity-50"
                disabled={currentPage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm">Page {currentPage} of {totalPages}</span>
              <button
                className="px-3 py-1 border rounded disabled:opacity-50"
                disabled={currentPage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Mobile Cards */}
        <section className="md:hidden space-y-3">
          {pageItems.map((listing) => (
            <div key={listing.id} className="bg-white shadow rounded-lg p-4">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex-1">
                  <p className="font-semibold">{listing.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-md text-xs font-medium">
                      {listing.type}
                    </span>
                    <span className="text-xs text-gray-500">{listing.bedrooms} bed • {listing.bathrooms} bath</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{listing.location}</p>
                </div>
                <span className={`px-2 py-1 rounded-md font-bold text-xs ${statusColors[listing.status]}`}>
                  {listing.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-lg">{listing.price}</p>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Eye className="w-4 h-4" />
                    <span>{listing.views.toLocaleString()} views</span>
                    <span>•</span>
                    <span>{listing.uploaded}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    className="flex items-center gap-1 px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-xs transition-colors"
                    onClick={() => navigate('/propertydetails', { state: listing })}
                    title="View property details"
                  >
                    <Eye className="w-3 h-3" />
                    View
                  </button>
                  <button 
                    className="flex items-center gap-1 px-2 py-1 rounded bg-[#4DAA57] hover:brightness-105 text-white text-xs transition-all"
                    onClick={() => editProperty(listing)}
                    title="Edit property"
                  >
                    <Edit className="w-3 h-3" />
                    Edit
                  </button>
                  <button 
                    className="flex items-center gap-1 px-2 py-1 rounded bg-red-100 hover:bg-red-200 text-red-600 text-xs transition-colors"
                    onClick={() => deleteProperty(listing.id)}
                    title="Delete property"
                  >
                    <Trash2 className="w-3 h-3" />
                    Del
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Mobile Pagination */}
          <div className="flex items-center justify-between p-1">
            <button
              className="px-3 py-1 border rounded disabled:opacity-50"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </button>
            <span className="text-sm">{currentPage} / {totalPages}</span>
            <button
              className="px-3 py-1 border rounded disabled:opacity-50"
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
