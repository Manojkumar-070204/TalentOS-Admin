import  { useState, useMemo, useRef, useEffect } from 'react';
import {
  Search, ChevronDown, X, Download, Eye, Pencil, Trash2,
  ChevronLeft, ChevronRight, CheckCircle2, AlertTriangle, Mail
} from 'lucide-react';
import './user.css';
import bannerImage from '../assets/images/users-banner.png';

const INITIAL_USERS = [
  {
    id: 1,
    name: 'Dinesh Kumar',
    email: 'dinesh@talentos.in',
    role: 'Super Admin',
    institute: '-',
    status: 'Active',
    joinedDate: '12 Jan 2026',
    phone: '+91 98401 22310',
    lastActive: 'Just now'
  },
  {
    id: 2,
    name: 'Priya Singh',
    email: 'priya@talentos.in',
    role: 'Institute Admin',
    institute: 'PMC College',
    status: 'Active',
    joinedDate: '04 Feb 2026',
    phone: '+91 98402 44120',
    lastActive: '14 mins ago'
  },
  {
    id: 3,
    name: 'Rahul Kumar',
    email: 'rahul@talentos.in',
    role: 'Faculty',
    institute: 'PMC College',
    status: 'Active',
    joinedDate: '19 Feb 2026',
    phone: '+91 98403 88712',
    lastActive: '1 hour ago'
  },
  {
    id: 4,
    name: 'Anita Sharma',
    email: 'anita@talentos.in',
    role: 'Student',
    institute: 'PMC College',
    status: 'Active',
    joinedDate: '02 Mar 2026',
    phone: '+91 98404 99104',
    lastActive: 'Yesterday'
  },
  {
    id: 5,
    name: 'Karthik Subramanian',
    email: 'karthik@talentos.in',
    role: 'Faculty',
    institute: 'PSG Tech',
    status: 'Active',
    joinedDate: '10 Mar 2026',
    phone: '+91 98405 11223',
    lastActive: '2 hours ago'
  },
  {
    id: 6,
    name: 'Meera Nair',
    email: 'meera@talentos.in',
    role: 'Institute Admin',
    institute: 'PSG Tech',
    status: 'Active',
    joinedDate: '15 Mar 2026',
    phone: '+91 98406 33445',
    lastActive: '3 days ago'
  },
  {
    id: 7,
    name: 'Vikram Aditya',
    email: 'vikram@talentos.in',
    role: 'Student',
    institute: 'PSG Tech',
    status: 'Inactive',
    joinedDate: '22 Mar 2026',
    phone: '+91 98407 55667',
    lastActive: '1 week ago'
  },
  {
    id: 8,
    name: 'Sneha Reddy',
    email: 'sneha@talentos.in',
    role: 'Student',
    institute: 'PMC College',
    status: 'Active',
    joinedDate: '01 Apr 2026',
    phone: '+91 98408 77889',
    lastActive: '5 mins ago'
  },
  {
    id: 9,
    name: 'Arjun Menon',
    email: 'arjun@talentos.in',
    role: 'Super Admin',
    institute: '-',
    status: 'Active',
    joinedDate: '11 Apr 2026',
    phone: '+91 98409 99001',
    lastActive: '30 mins ago'
  },
  {
    id: 10,
    name: 'Divya Bharathi',
    email: 'divya@talentos.in',
    role: 'Faculty',
    institute: 'SRM University',
    status: 'Active',
    joinedDate: '18 Apr 2026',
    phone: '+91 98410 12345',
    lastActive: '4 hours ago'
  },
  {
    id: 11,
    name: 'Suresh Babu',
    email: 'suresh@talentos.in',
    role: 'Institute Admin',
    institute: 'SRM University',
    status: 'Inactive',
    joinedDate: '25 Apr 2026',
    phone: '+91 98411 67890',
    lastActive: '2 weeks ago'
  },
  {
    id: 12,
    name: 'Kavya Krishnan',
    email: 'kavya@talentos.in',
    role: 'Student',
    institute: 'SRM University',
    status: 'Active',
    joinedDate: '05 May 2026',
    phone: '+91 98412 54321',
    lastActive: 'Just now'
  }
];

const ROLE_OPTIONS = ['Super Admin', 'Institute Admin', 'Faculty', 'Student'];
const FILTER_ROLE_OPTIONS = ['All Roles', ...ROLE_OPTIONS];
const FILTER_INSTITUTE_OPTIONS = [
  { value: 'All Institutes', label: 'All Institutes' },
  { value: 'PMC College', label: 'PMC College' },
  { value: 'PSG Tech', label: 'PSG Tech' },
  { value: 'SRM University', label: 'SRM University' },
  { value: '-', label: 'Platform / Central' }
];
const STATUS_OPTIONS = ['Active', 'Inactive'];
const ITEMS_PER_PAGE = 6;

export default function UserManagement() {
  const [users, setUsers] = useState(INITIAL_USERS);

  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All Roles');
  const [instituteFilter, setInstituteFilter] = useState('All Institutes');

 
  const [currentPage, setCurrentPage] = useState(1);

  const [openDropdown, setOpenDropdown] = useState(null);
  const pageContainerRef = useRef(null);

  const [viewUser, setViewUser] = useState(null);
  const [editUser, setEditUser] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const [toast, setToast] = useState(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (pageContainerRef.current && !pageContainerRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  
  const getInitials = (name = '') => {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('');
  };

  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesLocal =
        u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
        u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
        u.institute.toLowerCase().includes(userSearch.toLowerCase());

      const matchesRole = roleFilter === 'All Roles' || u.role === roleFilter;

      const matchesInst =
        instituteFilter === 'All Institutes' ||
        u.institute === instituteFilter;

      return matchesLocal && matchesRole && matchesInst;
    });
  }, [users, userSearch, roleFilter, instituteFilter]);


  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);

 
  const safeCurrentPage =
    totalPages > 0 ? Math.min(currentPage, totalPages) : 1;

  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const getRoleClass = (role) => {
    switch (role) {
      case 'Super Admin':
        return 'badge-role role-super';
      case 'Institute Admin':
        return 'badge-role role-inst';
      case 'Faculty':
        return 'badge-role role-faculty';
      case 'Student':
        return 'badge-role role-student';
      default:
        return 'badge-role role-super';
    }
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();

    setUsers((prev) =>
      prev.map((item) => (item.id === editUser.id ? editUser : item))
    );

    triggerToast(`${editUser.name} details updated successfully!`);
    setEditUser(null);
    setOpenDropdown(null);
  };

  const handleConfirmDelete = () => {
    setUsers((prev) => prev.filter((item) => item.id !== deleteUser.id));

    triggerToast(`${deleteUser.name} has been removed.`, 'danger');
    setDeleteUser(null);
  };

  const handleDownloadCSV = () => {
    const headers = ['ID,Name,Email,Role,Institute,Status'];

    const rows = filteredUsers.map(
      (u) =>
        `${u.id},"${u.name}","${u.email}","${u.role}","${u.institute}","${u.status}"`
    );

    const csvContent =
      'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');

    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'TalentOS_Users_List.csv');

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportModalOpen(false);
    triggerToast('Users list exported as CSV!');
  };

  const selectedInstituteLabel =
    FILTER_INSTITUTE_OPTIONS.find((opt) => opt.value === instituteFilter)?.label ||
    instituteFilter;

  return (
  <div className="user">
    <div ref={pageContainerRef} className="talentos-layout">
      <div className="talentos-main">
        <main className="talentos-content">
          <section className="hero-banner">
            <div className="hero-header-row">
              <div className="hero-users-icon">
                <svg viewBox="0 0 64 46" fill="currentColor" aria-hidden="true">
                  <circle cx="10.5" cy="17" r="6.5" />
                  <path d="M0 41c0-7 4-12 10.5-12 3 0 5.5 1 7.5 3v9z" />
                  <circle cx="53.5" cy="17" r="6.5" />
                  <path d="M64 41c0-7-4-12-10.5-12-3 0-5.5 1-7.5 3v9z" />
                  <g
                    stroke="var(--banner-from)"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  >
                    <circle cx="32" cy="11" r="9" />
                    <path d="M14 46c0-12 7-20 18-20s18 8 18 20z" />
                  </g>
                </svg>
              </div>

              <div className="hero-text">
                <h1>Users Management</h1>
                <p>View and manage all platform users</p>
              </div>
            </div>

            <div className="hero-illustration" aria-hidden="true">
              <img
                src={bannerImage}
                alt="Users management banner illustration"
              />
            </div>
          </section>

          <section className="filters-row">
            <div className="local-search-box">
              <Search size={17} className="search-icon" />

              <input
                type="text"
                placeholder="Search users..."
                value={userSearch}
                onChange={(e) => {
                  setUserSearch(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            <div
              className={`select-wrapper roles ${
                openDropdown === 'role' ? 'open' : ''
              }`}
            >
              <button
                type="button"
                className="custom-select-trigger"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'role' ? null : 'role')
                }
              >
                <span>{roleFilter}</span>
                <ChevronDown size={16} className="select-chevron" />
              </button>

              {openDropdown === 'role' && (
                <div className="custom-select-menu">
                  {FILTER_ROLE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`custom-select-option ${
                        roleFilter === opt ? 'selected' : ''
                      }`}
                      onClick={() => {
                        setRoleFilter(opt);
                        setCurrentPage(1);
                        setOpenDropdown(null);
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div
              className={`select-wrapper inst ${
                openDropdown === 'institute' ? 'open' : ''
              }`}
            >
              <button
                type="button"
                className="custom-select-trigger"
                onClick={() =>
                  setOpenDropdown(
                    openDropdown === 'institute' ? null : 'institute'
                  )
                }
              >
                <span>{selectedInstituteLabel}</span>
                <ChevronDown size={16} className="select-chevron" />
              </button>

              {openDropdown === 'institute' && (
                <div className="custom-select-menu">
                  {FILTER_INSTITUTE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`custom-select-option ${
                        instituteFilter === opt.value ? 'selected' : ''
                      }`}
                      onClick={() => {
                        setInstituteFilter(opt.value);
                        setCurrentPage(1);
                        setOpenDropdown(null);
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              className="btn-export-users"
              onClick={() => setExportModalOpen(true)}
            >
              <Download size={17} />
              <span>Export Users</span>
            </button>
          </section>

          <section className="users-card">
            <div className="users-table-scroll">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email / Phone</th>
                    <th>Role</th>
                    <th>Institute</th>
                    <th>Status</th>
                    <th className="th-actions">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {paginatedUsers.length > 0 ? (
                    paginatedUsers.map((user, index) => (
                      <tr key={user.id}>
                        <td data-label="#" className="td-index">
                          {startIndex + index + 1}
                        </td>

                        <td data-label="Name" className="td-name">
                          {user.name}
                        </td>

                        <td data-label="Email / Phone" className="td-email">
                          <div className="user-contact-info">
                            <span className="user-email">{user.email}</span>
                            <span className="user-phone">
                              {user.phone || 'Phone not available'}
                            </span>
                          </div>
                        </td>

                        <td data-label="Role">
                          <span
                            className={`${getRoleClass(user.role)} clickable-pill`}
                            onClick={() => {
                              setRoleFilter(user.role);
                              setCurrentPage(1);
                            }}
                            title={`Filter by ${user.role}`}
                          >
                            {user.role}
                          </span>
                        </td>

                        <td data-label="Institute" className="td-institute">
                          {user.institute}
                        </td>

                        <td data-label="Status">
                          <span
                            className={`badge-status ${
                              user.status === 'Active'
                                ? 'status-active'
                                : 'status-inactive'
                            }`}
                            onClick={() => {
                              const nextStatus =
                                user.status === 'Active' ? 'Inactive' : 'Active';

                              setUsers((prev) =>
                                prev.map((u) =>
                                  u.id === user.id
                                    ? { ...u, status: nextStatus }
                                    : u
                                )
                              );

                              triggerToast(`${user.name} marked as ${nextStatus}`);
                            }}
                            title="Click to toggle status"
                          >
                            {user.status}
                          </span>
                        </td>

                        <td data-label="Actions" className="td-actions">
                          <div className="action-btn-group">
                            <button
                              className="icon-action view"
                              title="View User"
                              onClick={() => setViewUser(user)}
                            >
                              <Eye size={18} />
                            </button>

                            <button
                              className="icon-action edit"
                              title="Edit User"
                              onClick={() => setEditUser({ ...user })}
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              className="icon-action delete"
                              title="Delete User"
                              onClick={() => setDeleteUser(user)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr className="empty-row">
                      <td colSpan="7" className="empty-table-state">
                        No matching users found. Try clearing your filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="table-footer">
              <p className="showing-text">
                Showing {filteredUsers.length > 0 ? startIndex + 1 : 0} to{' '}
                {Math.min(startIndex + ITEMS_PER_PAGE, filteredUsers.length)} of{' '}
                {filteredUsers.length} users
              </p>

              <div className="pagination-controls">
                <button
                  className="page-btn"
                  aria-label="Previous page"
                  disabled={safeCurrentPage === 1}
                  onClick={() => {
                    if (safeCurrentPage > 1) {
                      setCurrentPage(safeCurrentPage - 1);
                    } else {
                      triggerToast('Already on first page');
                    }
                  }}
                >
                  <ChevronLeft size={16} />
                </button>

                {Array.from({ length: totalPages || 1 }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      className={`page-btn ${safeCurrentPage === page ? 'active' : ''}`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  )
                )}

                <button
                  className="page-btn"
                  aria-label="Next page"
                  disabled={safeCurrentPage >= totalPages}
                  onClick={() => {
                    if (safeCurrentPage < totalPages) {
                      setCurrentPage(safeCurrentPage + 1);
                    } else {
                      triggerToast('No more pages available');
                    }
                  }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>

      {viewUser && (
        <div className="modal-overlay" onClick={() => setViewUser(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>User Profile Details</h3>

              <button
                className="modal-close"
                onClick={() => setViewUser(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body view-profile-body">
              <div className="view-user-top">
                <div className="modal-avatar-initials">
                  {getInitials(viewUser.name)}
                </div>

                <div>
                  <h4>{viewUser.name}</h4>

                  <span className={getRoleClass(viewUser.role)}>
                    {viewUser.role}
                  </span>
                </div>
              </div>

              <div className="detail-grid">
                <div className="detail-box">
                  <label>Email Address</label>
                  <p>{viewUser.email}</p>
                </div>

                <div className="detail-box">
                  <label>Institute</label>
                  <p>{viewUser.institute}</p>
                </div>

                <div className="detail-box">
                  <label>Phone Number</label>
                  <p>{viewUser.phone}</p>
                </div>

                <div className="detail-box">
                  <label>Account Status</label>
                  <p className="text-green">{viewUser.status}</p>
                </div>

                <div className="detail-box">
                  <label>Joined Date</label>
                  <p>{viewUser.joinedDate}</p>
                </div>

                <div className="detail-box">
                  <label>Last Active</label>
                  <p>{viewUser.lastActive}</p>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn-secondary"
                onClick={() => setViewUser(null)}
              >
                Close
              </button>

              <button
                className="btn-primary"
                onClick={() => {
                  const target = { ...viewUser };
                  setViewUser(null);
                  setEditUser(target);
                }}
              >
                Edit User
              </button>
            </div>
          </div>
        </div>
      )}

      {editUser && (
        <div
          className="modal-overlay"
          onClick={() => {
            setEditUser(null);
            setOpenDropdown(null);
          }}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit User Information</h3>

              <button
                className="modal-close"
                onClick={() => {
                  setEditUser(null);
                  setOpenDropdown(null);
                }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveEdit}>
              <div className="modal-body form-grid">
                <div className="form-group">
                  <label>Full Name</label>

                  <input
                    type="text"
                    required
                    value={editUser.name}
                    onChange={(e) =>
                      setEditUser({ ...editUser, name: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>

                  <input
                    type="email"
                    required
                    value={editUser.email}
                    onChange={(e) =>
                      setEditUser({ ...editUser, email: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Role</label>

                  <div
                    className={`select-wrapper modal-select ${
                      openDropdown === 'editRole' ? 'open' : ''
                    }`}
                  >
                    <button
                      type="button"
                      className="custom-select-trigger"
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === 'editRole' ? null : 'editRole'
                        )
                      }
                    >
                      <span>{editUser.role}</span>
                      <ChevronDown size={16} className="select-chevron" />
                    </button>

                    {openDropdown === 'editRole' && (
                      <div className="custom-select-menu">
                        {ROLE_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={`custom-select-option ${
                              editUser.role === opt ? 'selected' : ''
                            }`}
                            onClick={() => {
                              setEditUser({ ...editUser, role: opt });
                              setOpenDropdown(null);
                            }}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label>Institute</label>

                  <input
                    type="text"
                    value={editUser.institute}
                    onChange={(e) =>
                      setEditUser({ ...editUser, institute: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>

                  <div
                    className={`select-wrapper modal-select ${
                      openDropdown === 'editStatus' ? 'open' : ''
                    }`}
                  >
                    <button
                      type="button"
                      className="custom-select-trigger"
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === 'editStatus' ? null : 'editStatus'
                        )
                      }
                    >
                      <span>{editUser.status}</span>
                      <ChevronDown size={16} className="select-chevron" />
                    </button>

                    {openDropdown === 'editStatus' && (
                      <div className="custom-select-menu">
                        {STATUS_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={`custom-select-option ${
                              editUser.status === opt ? 'selected' : ''
                            }`}
                            onClick={() => {
                              setEditUser({ ...editUser, status: opt });
                              setOpenDropdown(null);
                            }}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setEditUser(null);
                    setOpenDropdown(null);
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteUser && (
        <div className="modal-overlay" onClick={() => setDeleteUser(null)}>
          <div
            className="modal-card modal-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-body delete-modal-body">
              <div className="danger-icon-circle">
                <AlertTriangle size={28} color="#ef4444" />
              </div>

              <h3>Delete User?</h3>

              <p>
                Are you sure you want to remove{' '}
                <strong>{deleteUser.name}</strong> ({deleteUser.email})? This
                action cannot be undone.
              </p>

              <div className="delete-modal-actions">
                <button
                  className="btn-secondary"
                  onClick={() => setDeleteUser(null)}
                >
                  Cancel
                </button>

                <button className="btn-danger" onClick={handleConfirmDelete}>
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {exportModalOpen && (
        <div
          className="modal-overlay"
          onClick={() => setExportModalOpen(false)}
        >
          <div
            className="modal-card modal-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3>Export Users Data</h3>

              <button
                className="modal-close"
                onClick={() => setExportModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <p className="export-desc">
                Ready to export <strong>{filteredUsers.length} users</strong>{' '}
                from TalentOS directory. Choose your download action:
              </p>

              <div className="export-options">
                <button
                  className="btn-primary full"
                  onClick={handleDownloadCSV}
                >
                  <Download size={16} /> Download CSV Spreadsheet
                </button>

                <button
                  className="btn-secondary full"
                  onClick={() => {
                    setExportModalOpen(false);
                    triggerToast('Report emailed to dinesh@talentos.in');
                  }}
                >
                  <Mail size={16} /> Email Report to Super Admin
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className={`talentos-toast ${toast.type}`}>
          <CheckCircle2 size={18} />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
    </div>
  );
}