import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Search,
  RefreshCw,
  Loader2,
  AlertCircle,
  Mail,
  Clock,
} from 'lucide-react';
import { supportService } from '../services/supportService';

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'closed', label: 'Closed' },
];

const STATUS_BADGE_CLASSES = {
  open: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  in_progress: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
  resolved: 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300',
  closed: 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
};

const Admin = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const isAuthenticated = Boolean(localStorage.getItem('bnx_auth_token'));

  const fetchTickets = async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await supportService.getAllTickets({
        status: statusFilter,
        search: searchQuery,
      });
      setTickets(res.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load user queries.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, [statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchTickets();
  };

  const handleStatusChange = async (ticketId, newStatus) => {
    setUpdatingId(ticketId);
    try {
      const res = await supportService.updateTicketStatus(ticketId, newStatus);
      const updated = res.data;
      setTickets((prev) =>
        prev.map((t) => (t.id === ticketId ? { ...t, status: updated.status } : t))
      );
    } catch (err) {
      setError(err.message || 'Failed to update ticket status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const counts = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === 'open').length,
    in_progress: tickets.filter((t) => t.status === 'in_progress').length,
    resolved: tickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length,
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Admin — User Queries
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              View and manage support queries submitted by users
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={fetchTickets}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Total Queries</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{counts.total}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">Open</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{counts.open}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
          <p className="text-xs font-medium text-amber-600 dark:text-amber-400">In Progress</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{counts.in_progress}</p>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
          <p className="text-xs font-medium text-green-600 dark:text-green-400">Resolved / Closed</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{counts.resolved}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <form onSubmit={handleSearchSubmit} className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by subject, message, name, or email..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </form>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Error */}
      {error && (
        <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm flex items-center gap-2.5">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Queries List */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
        {!isAuthenticated ? (
          <div className="p-10 text-center text-sm text-gray-500 dark:text-gray-400">
            Please sign in to access the Admin queries dashboard.
          </div>
        ) : loading ? (
          <div className="p-10 flex items-center justify-center text-sm text-gray-500 dark:text-gray-400">
            <Loader2 size={20} className="animate-spin mr-2" />
            Loading user queries...
          </div>
        ) : tickets.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500 dark:text-gray-400">
            No user queries found.
          </div>
        ) : (
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="p-5 hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition-colors space-y-2.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white truncate">
                      {ticket.subject}
                    </h3>
                    <span
                      className={`px-2.5 py-0.5 text-xs font-medium rounded-full capitalize shrink-0 ${
                        STATUS_BADGE_CLASSES[ticket.status] || STATUS_BADGE_CLASSES.open
                      }`}
                    >
                      {ticket.status?.replace('_', ' ') || 'open'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {updatingId === ticket.id && (
                      <Loader2 size={15} className="animate-spin text-blue-500" />
                    )}
                    <select
                      value={ticket.status}
                      disabled={updatingId === ticket.id}
                      onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-line">
                  {ticket.message}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400 dark:text-gray-500 pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Mail size={13} />
                    {ticket.name ? `${ticket.name} (${ticket.userEmail})` : ticket.userEmail}
                  </span>
                  <span className="capitalize">Category: {ticket.category}</span>
                  <span className="capitalize">Priority: {ticket.priority}</span>
                  {ticket.createdAt && (
                    <span className="inline-flex items-center gap-1">
                      <Clock size={13} />
                      {new Date(ticket.createdAt).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
