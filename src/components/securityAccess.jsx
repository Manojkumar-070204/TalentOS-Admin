import { useId, useRef, useState } from "react";
import "./securityAccess.css";

const PATHS = {
  home: <><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></>,
  institute: <><path d="M3 21h18" /><path d="M5 21V9l7-5 7 5v12" /><path d="M9 21v-6h6v6" /></>,
  userPlus: <><circle cx="9" cy="8" r="4" /><path d="M2 21c0-4 3-6 7-6s7 2 7 6" /><path d="M19 8v6M16 11h6" /></>,
  form: <><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5" /><path d="M16 4.5a3.5 3.5 0 010 7M18 14.8c2.2.6 4 2.2 4 5.2" /></>,
  crown: <><path d="M3 18h18" /><path d="M4 8l4 4 4-7 4 7 4-4-2 10H6L4 8z" /></>,
  crownSolid: <path d="M3 18h18v2H3v-2zm1-10l4.2 3.8L12 5l3.8 6.8L20 8l-1.8 8.5H5.8L4 8z" fill="currentColor" stroke="none" />,
  card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-8M22 20H2" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" /></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></>,
  bell: <><path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10 21a2 2 0 004 0" /></>,
  chevDown: <path d="M6 9l6 6 6-6" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  info: <><path d="M12 11v6" /><circle cx="12" cy="7.5" r=".6" fill="currentColor" /></>,
  building: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4" /></>,
  close: <path d="M6 6l12 12M18 6L6 18" />,
};

const Icon = ({ name, size = 20, stroke = 1.8, className = "" }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {PATHS[name]}
  </svg>
);

const INITIAL_ROLES = [
  {
    name: "Super Admin",
    icon: "crownSolid",
    desc: "Full access to all features and data across the platform.",
    perms: [
      "Manage Institutes", "Manage Subscriptions",
      "Manage Users", "Manage Settings",
      "View Reports", "Access All Modules",
      "Manage Payments", "System Configuration",
    ],
  },
  {
    name: "Institute Admin",
    icon: "building",
    desc: "Manage a single institute, its staff and students.",
    perms: ["Manage Staff", "Manage Students", "View Reports", "Manage Courses"],
  },
  {
    name: "Principal",
    icon: "building",
    desc: "Oversee academics and staff within an institute.",
    perms: ["View Reports", "Approve Timetables", "Manage Faculty", "View Students"],
  },
  {
    name: "Faculty",
    icon: "building",
    desc: "Teach classes and manage course material and grades.",
    perms: ["Manage Courses", "Mark Attendance", "Enter Grades", "View Students"],
  },
  {
    name: "Student",
    icon: "users",
    desc: "Access learning material and personal records.",
    perms: ["View Courses", "Submit Assignments", "View Grades", "View Attendance"],
  },
];

const ALL_PERMISSIONS = [
  "Manage Institutes",
  "Manage Subscriptions",
  "Manage Users",
  "Manage Settings",
  "View Reports",
  "Access All Modules",
  "Manage Payments",
  "System Configuration",
  "Manage Staff",
  "Manage Students",
  "Manage Courses",
  "Approve Timetables",
  "Manage Faculty",
  "View Students",
  "Mark Attendance",
  "Enter Grades",
  "View Courses",
  "Submit Assignments",
  "View Grades",
  "View Attendance",
];

const LOGS = [
  { actor: "Super Admin", title: "Login Successful", date: "Nov 30, 2026 • 03:18 PM", tone: "green", icon: "check", ip: "192.168.1.14" },
  { actor: "Super Admin", title: "Viewed Reports", date: "Nov 30, 2026 • 11:30 AM", tone: "blue", icon: "info", ip: "192.168.1.14" },
  { actor: "Super Admin", title: "Updated Settings", date: "Nov 29, 2026 • 05:45 PM", tone: "purple", icon: "gear", ip: "10.0.4.22" },
];

const TABS = ["Role Management", "Permissions", "Access Logs"];

export default function SecurityAccess() {
  const [tab, setTab] = useState("Role Management");
  const [roles, setRoles] = useState(INITIAL_ROLES);
  const [role, setRole] = useState("Super Admin");
  const [draftPerms, setDraftPerms] = useState([]);

  const dialogRef = useRef(null);
  const tabRefs = useRef([]);
  const dialogTitleId = useId();
  const baseTabId = useId();

  const active = roles.find((r) => r.name === role) || roles[0];
  const openEditDialog = () => {
    setDraftPerms(active.perms);
    dialogRef.current?.showModal();
  };

  const closeEditDialog = () => {
    dialogRef.current?.close();
  };

  const toggleDraftPerm = (perm) => {
    setDraftPerms((prev) =>
      prev.includes(perm) ? prev.filter((item) => item !== perm) : [...prev, perm]
    );
  };

  const savePermissions = (e) => {
    e.preventDefault();
    setRoles((prev) =>
      prev.map((item) =>
        item.name === active.name ? { ...item, perms: draftPerms } : item
      )
    );
    closeEditDialog();
  };

  const handleTabKeyDown = (e, index) => {
    let nextIndex;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = TABS.length - 1;
    else return;

    e.preventDefault();
    setTab(TABS[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="security">
    <div className="sa-page">
<div className="sa-main">

        <main className="sa-content">
<section className="sa-banner" aria-labelledby="sa-page-title">
            <div className="sa-banner-shield" aria-hidden="true">
              <svg width="42" height="48" viewBox="0 0 42 48" fill="none">
                <path
                  d="M21 2.5L38 8.8v12.4c0 10.6-7.3 18.4-17 22.3C11.3 39.6 4 31.8 4 21.2V8.8L21 2.5z"
                  fill="#2563eb"
                  stroke="#bfdbfe"
                  strokeWidth="2.4"
                />
                <path
                  d="M21 5.5L35 10.7v10.5c0 8.8-5.9 15.4-14 19.1V5.5z"
                  fill="#60a5fa"
                  opacity="0.45"
                />
                <path
                  d="M14 23l5 5 9-10"
                  stroke="#fbbf24"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="sa-banner-text">
              <h1 id="sa-page-title">Security &amp; Access</h1>
              <p>Manage platform security, roles and permissions</p>
            </div>

            <div className="sa-banner-art" aria-hidden="true">
              <div className="sa-banner-glow" />
              <svg className="sa-banner-lock" width="76" height="78" viewBox="0 0 96 100" fill="none">
                <path d="M26 44V30a22 22 0 0144 0v14" stroke="#dce8fd" strokeWidth="9" strokeLinecap="round" />
                <rect x="12" y="42" width="72" height="52" rx="11" fill="#c7dbfc" />
                <path d="M23 42h25v52H23a11 11 0 01-11-11V53a11 11 0 0111-11z" fill="#e5effe" opacity="0.7" />
                <circle cx="48" cy="63" r="6" fill="#1d4ed8" />
                <rect x="45.5" y="65" width="5" height="14" rx="2.5" fill="#1d4ed8" />
              </svg>
              <svg className="sa-banner-badge" width="38" height="44" viewBox="0 0 42 48" fill="none">
                <path d="M21 2l17 6v13c0 11-7.5 19-17 23C11.5 40 4 32 4 21V8l17-6z" fill="#fbbf24" stroke="#fff" strokeWidth="2.8" />
                <path d="M14 23l5 5 9-10" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </section>
<div className="sa-tabs" role="tablist" aria-label="Security and Access sections">
            {TABS.map((t, index) => (
              <button
                key={t}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`${baseTabId}-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={tab === t}
                aria-controls={`${baseTabId}-panel-${index}`}
                tabIndex={tab === t ? 0 : -1}
                className={`sa-tab ${tab === t ? "is-active" : ""}`}
                onClick={() => setTab(t)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
              >
                {t}
              </button>
            ))}
          </div>
{tab === "Role Management" && (
            <div
              id={`${baseTabId}-panel-0`}
              role="tabpanel"
              aria-labelledby={`${baseTabId}-tab-0`}
              className="sa-grid"
            >
<section className="sa-card sa-roles">
                <h2>Roles</h2>
                <ul>
                  {roles.map((r) => (
                    <li key={r.name}>
                      <button
                        type="button"
                        className={`sa-role ${active.name === r.name ? "is-selected" : ""} ${r.name === "Super Admin" ? "is-crown" : ""}`}
                        onClick={() => setRole(r.name)}
                        aria-pressed={active.name === r.name}
                      >
                        <span className="sa-role-ico">
                          <Icon name={r.icon} size={r.name === "Super Admin" ? 19 : 17} stroke={1.7} />
                        </span>
                        <span>{r.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
<section className="sa-card sa-perms">
                <h2>{active.name} Permissions</h2>
                <p className="sa-perms-desc">{active.desc}</p>
                <ul className="sa-perm-list">
                  {active.perms.map((p) => (
                    <li key={p}>
                      <span className="sa-tick" aria-hidden="true">
                        <Icon name="check" size={11} stroke={3.5} />
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className="sa-perms-footer">
                  <button type="button" className="sa-edit-btn" onClick={openEditDialog}>
                    <Icon name="edit" size={16} stroke={1.8} />
                    Edit Permissions
                  </button>
                </div>
              </section>
<section className="sa-card sa-logs">
                <div className="sa-logs-head">
                  <h2>Recent Access Logs</h2>
                  <button
                    type="button"
                    className="sa-view-all"
                    onClick={() => setTab("Access Logs")}
                  >
                    View All <Icon name="arrowRight" size={15} stroke={2} />
                  </button>
                </div>
                <ul>
                  {LOGS.map((l) => (
                    <li key={l.title}>
                      <span className={`sa-log-ico ${l.tone}`} aria-hidden="true">
                        <Icon name={l.icon} size={l.icon === "gear" ? 18 : 15} stroke={l.icon === "info" ? 2.4 : 1.9} />
                      </span>
                      <div>
                        <strong>{l.actor}</strong>
                        <small>{l.date}</small>
                        <span className="sa-log-action">{l.title}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}
{tab === "Permissions" && (
            <div
              id={`${baseTabId}-panel-1`}
              role="tabpanel"
              aria-labelledby={`${baseTabId}-tab-1`}
              className="sa-card sa-matrix-card"
            >
              <div className="sa-matrix-head">
                <div>
                  <h2>Permissions Matrix</h2>
                  <p className="sa-perms-desc">Overview of enabled capabilities across platform roles.</p>
                </div>
                <button type="button" className="sa-edit-btn" onClick={openEditDialog}>
                  <Icon name="edit" size={16} stroke={1.8} />
                  Edit {active.name}
                </button>
              </div>
              <div className="sa-table-wrap">
                <table className="sa-table">
                  <caption className="visually-hidden">Role permissions matrix</caption>
                  <thead>
                    <tr>
                      <th scope="col">Permission</th>
                      {roles.map((r) => (
                        <th key={r.name} scope="col">{r.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ALL_PERMISSIONS.slice(0, 8).map((perm) => (
                      <tr key={perm}>
                        <th scope="row">{perm}</th>
                        {roles.map((r) => (
                          <td key={r.name}>
                            {r.perms.includes(perm) ? (
                              <span className="sa-tick" aria-label="Enabled">
                                <Icon name="check" size={11} stroke={3.5} />
                              </span>
                            ) : (
                              <span className="sa-dash" aria-label="Not enabled">—</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
{tab === "Access Logs" && (
            <div
              id={`${baseTabId}-panel-2`}
              role="tabpanel"
              aria-labelledby={`${baseTabId}-tab-2`}
              className="sa-card sa-matrix-card"
            >
              <div className="sa-matrix-head">
                <div>
                  <h2>Access Logs</h2>
                  <p className="sa-perms-desc">Recent authentication and administrative security events.</p>
                </div>
                <button type="button" className="sa-edit-btn" onClick={() => setTab("Role Management")}>
                  Back to Role Management
                </button>
              </div>
              <ul className="sa-full-logs">
                {LOGS.map((l) => (
                  <li key={l.title}>
                    <span className={`sa-log-ico ${l.tone}`} aria-hidden="true">
                      <Icon name={l.icon} size={l.icon === "gear" ? 18 : 15} stroke={l.icon === "info" ? 2.4 : 1.9} />
                    </span>
                    <div className="sa-full-log-body">
                      <strong>{l.actor}</strong>
                      <span className="sa-log-action">{l.title}</span>
                    </div>
                    <div className="sa-full-log-meta">
                      <small>{l.date}</small>
                      <small>IP: {l.ip}</small>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </main>
      </div>
<dialog ref={dialogRef} className="sa-dialog" aria-labelledby={dialogTitleId}>
        <form onSubmit={savePermissions} className="sa-dialog-form">
          <div className="sa-dialog-head">
            <h2 id={dialogTitleId}>Edit {active.name} Permissions</h2>
            <button
              type="button"
              className="sa-dialog-close"
              aria-label="Close dialog"
              onClick={closeEditDialog}
            >
              <Icon name="close" size={18} />
            </button>
          </div>
          <p className="sa-perms-desc">{active.desc}</p>
          <div className="sa-dialog-grid">
            {ALL_PERMISSIONS.map((perm) => (
              <label key={perm} className="sa-check-row">
                <input
                  type="checkbox"
                  checked={draftPerms.includes(perm)}
                  onChange={() => toggleDraftPerm(perm)}
                />
                <span>{perm}</span>
              </label>
            ))}
          </div>
          <div className="sa-dialog-actions">
            <button type="button" className="sa-cancel-btn" onClick={closeEditDialog}>
              Cancel
            </button>
            <button type="submit" className="sa-save-btn">
              Save Changes
            </button>
          </div>
        </form>
      </dialog>
    </div>
    </div>
  );
}
