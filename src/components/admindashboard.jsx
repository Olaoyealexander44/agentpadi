import React, { useMemo, useState } from "react";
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
} from "lucide-react";

const listings = [
  {
    id: 1,
    title: "Modern Family House",
    status: "Active",
    price: "₦1,850,000 / annum",
    views: 320,
    uploaded: "2025-09-01",
  },
  {
    id: 2,
    title: "Lakeview Apartment",
    status: "Pending",
    price: "₦1,200,000 / annum",
    views: 150,
    uploaded: "2025-09-05",
  },
  {
    id: 3,
    title: "Luxury Downtown Loft",
    status: "Not Available",
    price: "₦2,600,000 / annum",
    views: 98,
    uploaded: "2025-08-28",
  },
];

const statusColors = {
  Active: "bg-[#4DAA57] text-white",
  Pending: "bg-[#FFC73C] text-[#0D0C22]",
  "Not Available": "bg-red-500 text-white",
};

const AdminDashboard = () => {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const metrics = useMemo(() => {
    const total = listings.length;
    const active = listings.filter((l) => l.status === "Active").length;
    const pending = listings.filter((l) => l.status === "Pending").length;
    const notAvailable = listings.filter((l) => l.status === "Not Available").length;
    const views = listings.reduce((sum, l) => sum + l.views, 0);
    const bookings = 8;
    return { total, active, pending, notAvailable, views, bookings };
  }, []);

  const filtered = useMemo(() => {
    let arr = listings;
    if (statusFilter !== "All") arr = arr.filter((l) => l.status === statusFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      arr = arr.filter((l) => l.title.toLowerCase().includes(q));
    }
    return arr;
  }, [query, statusFilter]);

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
            <button className="bg-[#4DAA57] hover:brightness-105 text-white rounded-lg px-3 py-2 flex items-center gap-2 text-sm md:text-base">
              <Plus className="w-4 h-4" /> New Listing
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
                  <th className="p-3 text-left text-sm font-semibold">Property</th>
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
                    <td className="p-3">{listing.title}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded-md font-bold text-xs ${statusColors[listing.status]}`}
                      >
                        {listing.status}
                      </span>
                    </td>
                    <td className="p-3">{listing.price}</td>
                    <td className="p-3">{listing.views}</td>
                    <td className="p-3">{listing.uploaded}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <button className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-sm">View</button>
                        <button className="px-2 py-1 rounded bg-[#4DAA57] hover:brightness-105 text-white text-sm">Edit</button>
                        <button className="px-2 py-1 rounded bg-red-100 hover:bg-red-200 text-red-600 text-sm">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {pageItems.length === 0 && (
                  <tr>
                    <td className="p-6 text-center text-gray-500" colSpan={6}>No listings found.</td>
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
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{listing.title}</p>
                  <p className="text-sm text-gray-500">{listing.uploaded} • {listing.views} views</p>
                </div>
                <span className={`px-2 py-1 rounded-md font-bold text-xs ${statusColors[listing.status]}`}>
                  {listing.status}
                </span>
              </div>
              <div className="flex items-center justify-between mt-3">
                <p className="font-bold">{listing.price}</p>
                <div className="flex items-center gap-2">
                  <button className="px-2 py-1 rounded bg-gray-100 text-sm">View</button>
                  <button className="px-2 py-1 rounded bg-[#4DAA57] text-white text-sm">Edit</button>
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
