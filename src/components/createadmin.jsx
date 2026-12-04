import { useEffect, useState } from 'react';
import './createadmin.css';
import bannerIllustration from '../assets/admin-banner-illustration-separated.png';

const STORAGE_KEYS = {
  admins: 'talentos_created_admins_v1',
  notifications: 'talentos_notifications_v1',
};

const AVAILABLE_ROLES = [
  {
    value: 'INSTITUTE_ADMIN',
    title: 'INSTITUTE_ADMIN',
    description: 'Manage institute operations',
    tone: 'green',
    icon: 'institute',
    permissions: ['Full institute settings', 'Manage staff & students', 'Approve registrations'],
  },
  {
    value: 'PRINCIPAL',
    title: 'PRINCIPAL',
    description: 'Oversee academic activities',
    tone: 'blue',
    icon: 'principal',
    permissions: ['Academic calendars', 'Department oversight', 'Faculty performance'],
  },
  {
    value: 'FACULTY',
    title: 'FACULTY',
    description: 'Handle teaching and courses',
    tone: 'purple',
    icon: 'faculty',
    permissions: ['Course materials', 'Attendance & grading', 'Student mentoring'],
  },
  {
    value: 'STUDENT',
    title: 'STUDENT',
    description: 'Access student features',
    tone: 'amber',
    icon: 'student',
    permissions: ['Course enrollment', 'Assignments & grades', 'Campus announcements'],
  },
];

const INSTITUTES = [
  'TalentOS Institute of Technology',
  'National Academy of Engineering',
  'Global Business & Management School',
  'Apex Science & Arts College',
];

const DEFAULT_ADMINS = [
  {
    id: 'adm-101',
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@talentos.edu',
    phone: '+91 98765 43210',
    role: 'INSTITUTE_ADMIN',
    institute: 'TalentOS Institute of Technology',
    status: 'Active',
    createdAt: 'Today, 10:15 AM',
  },
  {
    id: 'adm-102',
    fullName: 'Priya Nair',
    email: 'priya.nair@nae.edu',
    phone: '+91 98450 22119',
    role: 'PRINCIPAL',
    institute: 'National Academy of Engineering',
    status: 'Active',
    createdAt: 'Yesterday',
  },
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'New institute onboarded',
    detail: 'Apex Science & Arts College completed verification.',
    time: '10m ago',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'Pending admin approval',
    detail: '2 registration requests awaiting review.',
    time: '1h ago',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Security policy updated',
    detail: '2FA enforcement enabled for INSTITUTE_ADMIN.',
    time: '3h ago',
    unread: true,
  },
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  role: '',
  institute: '',
};

function loadStoredArray(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function SvgIcon({ name, className = '' }) {
  switch (name) {
    case 'home':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3L3 10.5V20a1 1 0 0 0 1 1h5.5v-6h5v6H20a1 1 0 0 0 1-1v-9.5L12 3z" />
        </svg>
      );
    case 'institute':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.5L3 7.5V9.5H21V7.5L12 2.5ZM5 11V17.5H7.5V11H5ZM10.75 11V17.5H13.25V11H10.75ZM16.5 11V17.5H19V11H16.5ZM3 19V21H21V19H3Z" />
        </svg>
      );
    case 'principal':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.5L2.5 7.5V9.5H21.5V7.5L12 2.5ZM5 11V17.5H7.5V11H5ZM10.75 11V17.5H13.25V11H10.75ZM16.5 11V17.5H19V11H16.5ZM3 19V21H21V19H3Z" />
        </svg>
      );
    case 'userPlus':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="9.5" cy="8" r="4" />
          <path d="M9.5 13.5c-3.4 0-6.5 1.7-6.5 5V20h13v-1.5c0-3.3-3.1-5-6.5-5z" />
          <path d="M19 8v2.2h-2.2v2.1H19v2.2h2.1v-2.2h2.2v-2.1h-2.2V8H19z" />
        </svg>
      );
    case 'faculty':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="9.5" cy="8.5" r="3.8" />
          <path d="M9.5 13.8c-3.3 0-6.2 1.7-6.2 4.7V20h12.4v-1.5c0-3-2.9-4.7-6.2-4.7z" />
          <circle cx="18.2" cy="8.5" r="1.45" />
          <circle cx="20.4" cy="12" r="1.45" />
          <circle cx="18.2" cy="15.5" r="1.45" />
        </svg>
      );
    case 'student':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L4 5.5v5.6c0 5.05 3.41 9.76 8 10.9 4.59-1.14 8-5.85 8-10.9V5.5L12 2z" />
          <path
            d="M12 7l4.6 2.1L12 11.2 7.4 9.1 12 7zm-2.7 3.8v2.2c0 1 1.2 1.8 2.7 1.8s2.7-.8 2.7-1.8v-2.2L12 12l-2.7-1.2z"
            fill="#FFF3D6"
          />
        </svg>
      );
    case 'pending':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm6.5-1a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5zM9 13c-3 0-6 1.5-6 4.5V19h12v-1.5c0-3-3-4.5-6-4.5zm6.5.5c-.62 0-1.2.09-1.74.24 1.33.9 2.24 2.2 2.24 3.76V19h5v-1.5c0-2.5-2.6-4-5.5-4z" />
        </svg>
      );
    case 'users':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8.5 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm7.5-.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.5 13.5c-2.9 0-5.5 1.45-5.5 4.2V19.5h11v-1.8c0-2.75-2.6-4.2-5.5-4.2zm7.5.5c-.68 0-1.32.1-1.9.27 1.15.9 1.9 2.08 1.9 3.43v1.8h5v-1.8c0-2.3-2.24-3.7-5-3.7z" />
        </svg>
      );
    case 'crown':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3 18h18v2H3v-2zm0-2l2-9 4.5 4L12 5l2.5 6L19 7l2 9H3z" />
        </svg>
      );
    case 'card':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 4H4V7h16v2zm-9 6H6v-2h5v2z" />
        </svg>
      );
    case 'chart':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4 19h16v2H2V3h2v16zm4-2H6v-6h2v6zm5 0h-2V7h2v10zm5 0h-2v-4h2v4z" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2L4 5.5v5.5c0 5.1 3.4 9.8 8 11 4.6-1.2 8-5.9 8-11V5.5L12 2zm-1 13.4l-3.2-3.2 1.4-1.4 1.8 1.8 4.1-4.1 1.4 1.4L11 15.4z" />
        </svg>
      );
    case 'settings':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65a.5.5 0 0 0 .12-.64l-2-3.46a.5.5 0 0 0-.61-.22l-2.49 1a7.03 7.03 0 0 0-1.69-.98l-.38-2.65A.49.49 0 0 0 14 2h-4a.49.49 0 0 0-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1a.49.49 0 0 0-.61.22l-2 3.46a.49.49 0 0 0 .12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65a.5.5 0 0 0-.12.64l2 3.46a.5.5 0 0 0 .61.22l2.49-1c.52.39 1.08.73 1.69.98l.38 2.65c.05.24.26.42.49.42h4c.24 0 .44-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1a.49.49 0 0 0 .61-.22l2-3.46a.5.5 0 0 0-.12-.64l-2.11-1.65zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z" />
        </svg>
      );
    case 'premiumCrown':
      return (
        <svg className={className} viewBox="0 0 36 32" fill="none" aria-hidden="true">
          <path
            d="M5 24h26l2-14-7.5 6L18 5l-7.5 11L3 10l2 14z"
            fill="#FBBF24"
            stroke="#F59E0B"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect x="6" y="25.5" width="24" height="3.2" rx="1.5" fill="#F59E0B" />
        </svg>
      );
    case 'hamburger':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      );
    case 'search':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
      );
    case 'bell':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    case 'chevronDown':
      return (
        <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5.5 7.5l4.5 4.5 4.5-4.5" />
        </svg>
      );
    case 'sectionBadge':
      return (
        <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="2" y="2.5" width="5.5" height="15" rx="1.5" fill="#1D4ED8" />
          <rect x="8.5" y="2.5" width="5" height="15" rx="1.5" fill="#F59E0B" />
          <rect x="14.5" y="5" width="3.5" height="12.5" rx="1.2" fill="#0F172A" />
        </svg>
      );
    case 'send':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
      );
    case 'reset':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      );
    default:
      return null;
  }
}

export default function CreateAdmin() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [statusBanner, setStatusBanner] = useState(null);

  const [admins, setAdmins] = useState(() => loadStoredArray(STORAGE_KEYS.admins, DEFAULT_ADMINS));
  const [notifications, setNotifications] = useState(() =>
    loadStoredArray(STORAGE_KEYS.notifications, DEFAULT_NOTIFICATIONS)
  );
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.admins, JSON.stringify(admins));
    } catch {
      return;
    }
  }, [admins]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
    } catch {
      return;
    }
  }, [notifications]);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (statusBanner) {
      setStatusBanner(null);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setStatusBanner(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const nameTrimmed = formData.fullName.trim();
    const emailTrimmed = formData.email.trim();
    const phoneTrimmed = formData.phone.trim();

    if (!nameTrimmed) nextErrors.fullName = 'Full name is required.';
    if (!emailTrimmed) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Enter a valid email address.';
    } else if (admins.some((admin) => admin.email.toLowerCase() === emailTrimmed.toLowerCase())) {
      nextErrors.email = 'An admin with this email already exists.';
    }
    if (!phoneTrimmed) {
      nextErrors.phone = 'Phone number is required.';
    } else if (phoneTrimmed.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!formData.role) nextErrors.role = 'Please select a role.';
    if (!formData.institute) nextErrors.institute = 'Please select an institute.';

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setStatusBanner(null);
      return;
    }

    const newAdmin = {
      id: `adm-${Date.now()}`,
      fullName: nameTrimmed,
      email: emailTrimmed,
      phone: phoneTrimmed,
      role: formData.role,
      institute: formData.institute,
      status: 'Active',
      createdAt: 'Just now',
    };

    setAdmins((prev) => [newAdmin, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Created ${newAdmin.role}`,
        detail: `${newAdmin.fullName} assigned to ${newAdmin.institute}.`,
        time: 'Just now',
        unread: true,
      },
      ...prev,
    ]);
    setErrors({});
    setStatusBanner({
      name: newAdmin.fullName,
      role: newAdmin.role,
      institute: newAdmin.institute,
    });
    setFormData(INITIAL_FORM);
  };

  return (
    <div className="create">
      <div className="tos-shell">
        <div className="tos-main-wrap">
        <main className="tos-content">
          
          <section className="tos-hero-banner" aria-label="Create Admin header">
            <div className="tos-hero-left">
              <div className="tos-hero-icon-wrap" aria-hidden="true">
                <svg className="tos-hero-user-svg" viewBox="0 0 76 76" fill="none">
                  <circle cx="30" cy="24" r="13.5" fill="#FFFFFF" />
                  <path
                    d="M9 59.5C9 47.6 18.4 39.5 30 39.5C41.6 39.5 51 47.6 51 59.5V62.5C51 64.2 49.6 65.5 47.8 65.5H12.2C10.4 65.5 9 64.2 9 62.5V59.5Z"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M57.5 29V47M48.5 38H66.5"
                    stroke="#FFFFFF"
                    strokeWidth="6.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="tos-hero-copy">
                <h1 className="tos-hero-title">Create Admin</h1>
                <p className="tos-hero-subtitle">
                  Add new admin users with appropriate roles and permissions
                </p>
              </div>
            </div>

            <div className="tos-hero-illustration-wrap" aria-hidden="true">
              <img
                src={bannerIllustration}
                alt=""
                className="tos-hero-illustration"
              />
            </div>
          </section>

          <div className="tos-grid">
            
            <section className="tos-card tos-form-card" aria-labelledby="admin-details-heading">
              <header className="tos-card-header">
                <SvgIcon name="sectionBadge" className="tos-section-badge" />
                <h2 id="admin-details-heading" className="tos-card-title">
                  Admin Details
                </h2>
              </header>

              {statusBanner && (
                <div className="tos-alert-success" role="status">
                  <span>
                    <strong>{statusBanner.name}</strong> added as{' '}
                    <strong>{statusBanner.role}</strong> ({statusBanner.institute}).
                  </span>
                  <button
                    type="button"
                    className="tos-alert-link"
                    onClick={() => setStatusBanner(null)}
                    aria-label="Dismiss message"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="tos-form">
                <div className="tos-form-grid">
                  <div className="tos-field">
                    <label htmlFor="fullName" className="tos-label">
                      Full Name <span className="tos-required">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      className={`tos-input ${errors.fullName ? 'has-error' : ''}`}
                      placeholder="Enter full name"
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    />
                    {errors.fullName && (
                      <span className="tos-error-text">{errors.fullName}</span>
                    )}
                  </div>

                  <div className="tos-field">
                    <label htmlFor="email" className="tos-label">
                      Email Address <span className="tos-required">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={`tos-input ${errors.email ? 'has-error' : ''}`}
                      placeholder="Enter email address"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                    />
                    {errors.email && <span className="tos-error-text">{errors.email}</span>}
                  </div>

                  <div className="tos-field">
                    <label htmlFor="phone" className="tos-label">
                      Phone Number <span className="tos-required">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className={`tos-input ${errors.phone ? 'has-error' : ''}`}
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                    />
                    {errors.phone && <span className="tos-error-text">{errors.phone}</span>}
                  </div>

                  <div className="tos-field">
                    <label htmlFor="role" className="tos-label">
                      Role <span className="tos-required">*</span>
                    </label>
                    <div className="tos-select-wrap">
                      <select
                        id="role"
                        className={`tos-select ${!formData.role ? 'is-placeholder' : ''} ${
                          errors.role ? 'has-error' : ''
                        }`}
                        value={formData.role}
                        onChange={(e) => handleFieldChange('role', e.target.value)}
                      >
                        <option value="">Select Role</option>
                        {AVAILABLE_ROLES.map((role) => (
                          <option key={role.value} value={role.value}>
                            {role.title}
                          </option>
                        ))}
                      </select>
                      <SvgIcon name="chevronDown" className="tos-select-chevron" />
                    </div>
                    {errors.role && <span className="tos-error-text">{errors.role}</span>}
                  </div>

                  <div className="tos-field">
                    <label htmlFor="institute" className="tos-label">
                      Institute <span className="tos-required">*</span>
                    </label>
                    <div className="tos-select-wrap">
                      <select
                        id="institute"
                        className={`tos-select ${
                          !formData.institute ? 'is-placeholder' : ''
                        } ${errors.institute ? 'has-error' : ''}`}
                        value={formData.institute}
                        onChange={(e) => handleFieldChange('institute', e.target.value)}
                      >
                        <option value="">Select Institute</option>
                        {INSTITUTES.map((inst) => (
                          <option key={inst} value={inst}>
                            {inst}
                          </option>
                        ))}
                      </select>
                      <SvgIcon name="chevronDown" className="tos-select-chevron" />
                    </div>
                    {errors.institute && (
                      <span className="tos-error-text">{errors.institute}</span>
                    )}
                  </div>
                </div>

                <div className="tos-form-divider" />

                <div className="tos-form-actions">
                  <button type="submit" className="tos-btn-primary">
                    <SvgIcon name="send" className="tos-btn-icon" />
                    <span>Create Admin</span>
                  </button>
                  <button type="button" className="tos-btn-secondary" onClick={handleReset}>
                    <SvgIcon name="reset" className="tos-btn-icon" />
                    <span>Reset</span>
                  </button>
                </div>
              </form>
            </section>

            <aside className="tos-card tos-roles-card" aria-labelledby="available-roles-heading">
              <header className="tos-card-header">
                <SvgIcon name="sectionBadge" className="tos-section-badge" />
                <h2 id="available-roles-heading" className="tos-card-title">
                  Available Roles
                </h2>
              </header>

              <div className="tos-roles-list">
                {AVAILABLE_ROLES.map((role) => {
                  const isSelected = formData.role === role.value;
                  return (
                    <button
                      key={role.value}
                      type="button"
                      className={`tos-role-item tos-role-${role.tone} ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      onClick={() => handleFieldChange('role', role.value)}
                      aria-pressed={isSelected}
                    >
                      <span className={`tos-role-icon-box tos-icon-${role.tone}`}>
                        <SvgIcon name={role.icon} className="tos-role-svg" />
                      </span>
                      <span className="tos-role-meta">
                        <span className="tos-role-title">{role.title}</span>
                        <span className="tos-role-desc">{role.description}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </main>
        </div>
      </div>
    </div>
  );
}
