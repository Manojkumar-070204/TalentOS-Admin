import { useCallback, useRef, useState } from 'react';
import './SettingPage.css';

const GEAR_PATH =
  'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z';


const SETTINGS_TABS = [
  {
    id: 'general',
    label: 'General Settings',
    icon: (
      <svg className="tab-icon" viewBox="0 0 24 24" fill="currentColor">
        <path d={GEAR_PATH} />
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'Email Settings',
    icon: (
      <svg
        className="tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
  {
    id: 'payment',
    label: 'Payment Settings',
    icon: (
      <svg
        className="tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
        <path d="M6 15h4" />
      </svg>
    ),
  },
  {
    id: 'ai',
    label: 'AI Settings',
    icon: (
      <svg
        className="tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="6" width="16" height="12" rx="3" />
        <path d="M12 2v4" />
        <circle cx="9" cy="12" r="1.2" fill="currentColor" />
        <circle cx="15" cy="12" r="1.2" fill="currentColor" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
      </svg>
    ),
  },
  {
    id: 'notification',
    label: 'Notification Settings',
    icon: (
      <svg className="tab-icon" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6v-5a6 6 0 1 0-12 0v5l-2 2v1h16v-1l-2-2z" />
      </svg>
    ),
  },
  {
    id: 'appearance',
    label: 'Appearance',
    icon: (
      <svg
        className="tab-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="9.5" cy="9.5" r="1.2" fill="currentColor" />
        <circle cx="14.5" cy="9.5" r="1.2" fill="currentColor" />
        <circle cx="8.5" cy="14" r="1.2" fill="currentColor" />
        <path d="M15 14.5a2 2 0 0 1-2 2h-1" />
      </svg>
    ),
  },
];

const GENERAL_DEFAULTS = {
  platformName: 'TalentOS',
  supportEmail: 'support@talentos.in',
  contactNumber: '+91 98765 43210',
};



function DefaultCapSvg({ width, height, label }) {
  return (
    <svg viewBox="0 0 64 52" width={width} height={height} fill="none" aria-label={label}>
      <path d="M32 6L4 19L32 32L60 19L32 6Z" fill="#0f2c75" />
      <path d="M32 13L18 19L32 25L46 19L32 13Z" fill="#2563eb" />
      <path d="M14 25V36C14 40 22 45 32 45C42 45 50 40 50 36V25L32 33.5L14 25Z" fill="#1d4ed8" />
      <path
        d="M18 35.5C22 39 27 41 32 41C37 41 42 39 46 35.5V40C42 43.5 37 46 32 46C27 46 22 43.5 18 40V35.5Z"
        fill="#f5b82e"
      />
      <path d="M12 22V39" stroke="#f5b82e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="12" cy="41" r="2.8" fill="#f5b82e" />
    </svg>
  );
}

function PanelActions({ onReset }) {
  return (
    <div className="form-actions">
      <button type="submit" className="btn-primary">
        Save Changes
      </button>
      <button type="button" className="btn-reset" onClick={onReset}>
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        <span>Reset</span>
      </button>
    </div>
  );
}

function ToggleRow({ title, desc, checked, onChange }) {
  return (
    <div className="toggle-row">
      <div>
        <div className="toggle-title">{title}</div>
        <div className="toggle-desc">{desc}</div>
      </div>
      <label className="switch">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="switch-slider" />
      </label>
    </div>
  );
}

function validateGeneralFields(values) {
  const errors = {};
  const nameVal = values.platformName.trim();
  const emailVal = values.supportEmail.trim();
  const phoneVal = values.contactNumber.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneDigits = phoneVal.replace(/\D/g, '');
  const phoneRegex = /^[+]?[\d\s()-]{7,20}$/;

  if (!nameVal) errors.platformName = 'Platform Name is required.';
  if (!emailVal) {
    errors.supportEmail = 'Support Email is required.';
  } else if (!emailRegex.test(emailVal)) {
    errors.supportEmail = 'Enter a valid email address.';
  }
  if (!phoneVal) {
    errors.contactNumber = 'Contact Number is required.';
  } else if (!phoneRegex.test(phoneVal) || phoneDigits.length < 7) {
    errors.contactNumber = 'Enter a valid contact number.';
  }

  return errors;
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);


  const [generalValues, setGeneralValues] = useState(GENERAL_DEFAULTS);
  const [generalErrors, setGeneralErrors] = useState({});
  const [logoSrc, setLogoSrc] = useState(null);
  const [faviconSrc, setFaviconSrc] = useState(null);
  const logoInputRef = useRef(null);
  const faviconInputRef = useRef(null);
  const emailDefaults = {
    smtpHost: 'smtp.talentos.in',
    smtpPort: '587',
    senderName: 'TalentOS Notifications',
    useTls: true,
  };
  const [emailForm, setEmailForm] = useState(emailDefaults);

  const paymentDefaults = {
    gateway: 'Razorpay',
    currency: 'INR',
    autoInvoice: true,
    testMode: false,
  };
  const [paymentForm, setPaymentForm] = useState(paymentDefaults);

  const aiDefaults = {
    aiModel: 'Gemini Pro',
    tokenLimit: '1,000,000',
    grading: true,
    careerInsights: true,
  };
  const [aiForm, setAiForm] = useState(aiDefaults);

  const notifDefaults = {
    instituteAlerts: true,
    billingAlerts: true,
    weeklyDigest: false,
  };
  const [notifForm, setNotifForm] = useState(notifDefaults);

  const appearanceDefaults = {
    theme: 'Light',
    compactSidebar: false,
  };
  const [appearanceForm, setAppearanceForm] = useState(appearanceDefaults);

  const showToast = useCallback((message, variant = 'default') => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, message, variant }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  }, []);


  function handleGeneralChange(field, nextValue) {
    const nextValues = { ...generalValues, [field]: nextValue };
    setGeneralValues(nextValues);
    if (Object.keys(generalErrors).length > 0) {
      setGeneralErrors(validateGeneralFields(nextValues));
    }
  }

  function handleGeneralSubmit(e) {
    e.preventDefault();
    const nextErrors = validateGeneralFields(generalValues);
    setGeneralErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      showToast('Settings saved', 'success');
    } else {
      showToast('Please fix the highlighted fields', 'error');
    }
  }

  function handleGeneralReset() {
    setGeneralValues(GENERAL_DEFAULTS);
    setGeneralErrors({});
    setLogoSrc(null);
    setFaviconSrc(null);
    if (logoInputRef.current) logoInputRef.current.value = '';
    if (faviconInputRef.current) faviconInputRef.current.value = '';
    showToast('Settings reset to defaults');
  }

  function handleFileChange(e, setSrc, label) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast(`Please select a valid image for ${label}`, 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setSrc(ev.target.result);
      showToast(`${label} updated`);
    };
    reader.readAsDataURL(file);
  }

  function handleRemoveImage(setSrc, inputRef, label) {
    setSrc(null);
    if (inputRef.current) inputRef.current.value = '';
    showToast(`${label} removed`);
  }


  return (
    <div className="setting">
      <div className="app-shell settings-content-only" style={{ display: 'block', minHeight: '100vh' }}>
        <div className="main-column settings-main-only" style={{ width: '100%', minWidth: 0 }}>
<main className="content-wrapper">
<section className="settings-banner" aria-label="Settings Header">
              <svg className="banner-main-gear" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={GEAR_PATH} />
              </svg>
              <div className="banner-copy">
                <h1 className="banner-title">Settings</h1>
                <p className="banner-subtitle">Configure platform settings and preferences</p>
              </div>
              <div className="banner-gears-decor" aria-hidden="true">
                <svg className="decor-gear decor-gear--med" viewBox="0 0 24 24" fill="currentColor">
                  <path d={GEAR_PATH} />
                </svg>
                <svg className="decor-gear decor-gear--large" viewBox="0 0 24 24" fill="currentColor">
                  <path d={GEAR_PATH} />
                </svg>
                <svg className="decor-gear decor-gear--small" viewBox="0 0 24 24" fill="currentColor">
                  <path d={GEAR_PATH} />
                </svg>
              </div>
            </section>
<div className="settings-grid">
<div className="tabs-card" role="tablist" aria-label="Settings Categories">
                {SETTINGS_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      className={`tab-btn${isActive ? ' is-active' : ''}`}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`panel-${tab.id}`}
                      id={`tab-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
<section className="panel-card" aria-live="polite">
<div
                  className={`panel-section${activeTab === 'general' ? ' is-active' : ''}`}
                  id="panel-general"
                  role="tabpanel"
                  aria-labelledby="tab-general"
                >
                  <h2 className="panel-heading">General Settings</h2>
                  <form id="generalForm" onSubmit={handleGeneralSubmit} noValidate>
                    <div className="form-two-col">
                      <div className="form-fields-col">
                        <div className="field-group">
                          <label className="field-label" htmlFor="platformName">
                            Platform Name<span className="req-star">*</span>
                          </label>
                          <input
                            type="text"
                            className={`text-input${generalErrors.platformName ? ' has-error' : ''}`}
                            id="platformName"
                            value={generalValues.platformName}
                            aria-invalid={generalErrors.platformName ? 'true' : undefined}
                            onChange={(e) => handleGeneralChange('platformName', e.target.value)}
                            required
                          />
                          <div className={`field-error${generalErrors.platformName ? ' is-visible' : ''}`}>
                            {generalErrors.platformName || 'Platform Name is required.'}
                          </div>
                        </div>

                        <div className="field-group">
                          <label className="field-label" htmlFor="supportEmail">
                            Support Email<span className="req-star">*</span>
                          </label>
                          <input
                            type="email"
                            className={`text-input${generalErrors.supportEmail ? ' has-error' : ''}`}
                            id="supportEmail"
                            value={generalValues.supportEmail}
                            aria-invalid={generalErrors.supportEmail ? 'true' : undefined}
                            onChange={(e) => handleGeneralChange('supportEmail', e.target.value)}
                            required
                          />
                          <div className={`field-error${generalErrors.supportEmail ? ' is-visible' : ''}`}>
                            {generalErrors.supportEmail || 'Enter a valid support email address.'}
                          </div>
                        </div>

                        <div className="field-group">
                          <label className="field-label" htmlFor="contactNumber">
                            Contact Number<span className="req-star">*</span>
                          </label>
                          <input
                            type="tel"
                            className={`text-input${generalErrors.contactNumber ? ' has-error' : ''}`}
                            id="contactNumber"
                            value={generalValues.contactNumber}
                            aria-invalid={generalErrors.contactNumber ? 'true' : undefined}
                            onChange={(e) => handleGeneralChange('contactNumber', e.target.value)}
                            required
                          />
                          <div className={`field-error${generalErrors.contactNumber ? ' is-visible' : ''}`}>
                            {generalErrors.contactNumber || 'Enter a valid contact number.'}
                          </div>
                        </div>
                      </div>

                      <div className="media-col">
                        <div className="field-group">
                          <span className="field-label">Platform Logo</span>
                          <div className="media-box">
                            <div className="media-preview">
                              {logoSrc ? (
                                <img src={logoSrc} alt="Platform Logo preview" />
                              ) : (
                                <DefaultCapSvg width={60} height={48} label="Platform Logo" />
                              )}
                            </div>
                            <input
                              ref={logoInputRef}
                              type="file"
                              className="sr-only"
                              accept="image/*"
                              onChange={(e) => handleFileChange(e, setLogoSrc, 'Platform Logo')}
                            />
                            <div className="media-actions">
                              <button
                                type="button"
                                className="btn-outline"
                                onClick={() => logoInputRef.current?.click()}
                              >
                                Change Logo
                              </button>
                              {logoSrc && (
                                <button
                                  type="button"
                                  className="btn-outline btn-outline--danger"
                                  onClick={() =>
                                    handleRemoveImage(setLogoSrc, logoInputRef, 'Platform Logo')
                                  }
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="field-group">
                          <span className="field-label">Favicon</span>
                          <div className="media-box">
                            <div className="media-preview media-preview--small">
                              {faviconSrc ? (
                                <img src={faviconSrc} alt="Favicon preview" />
                              ) : (
                                <DefaultCapSvg width={44} height={36} label="Favicon" />
                              )}
                            </div>
                            <input
                              ref={faviconInputRef}
                              type="file"
                              className="sr-only"
                              accept="image/*"
                              onChange={(e) => handleFileChange(e, setFaviconSrc, 'Favicon')}
                            />
                            <div className="media-actions">
                              <button
                                type="button"
                                className="btn-outline"
                                onClick={() => faviconInputRef.current?.click()}
                              >
                                Change Favicon
                              </button>
                              {faviconSrc && (
                                <button
                                  type="button"
                                  className="btn-outline btn-outline--danger"
                                  onClick={() =>
                                    handleRemoveImage(setFaviconSrc, faviconInputRef, 'Favicon')
                                  }
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <PanelActions onReset={handleGeneralReset} />
                  </form>
                </div>
<div
                  className={`panel-section${activeTab === 'email' ? ' is-active' : ''}`}
                  id="panel-email"
                  role="tabpanel"
                  aria-labelledby="tab-email"
                >
                  <h2 className="panel-heading">Email Settings</h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      showToast('Settings saved', 'success');
                    }}
                  >
                    <div className="form-two-col">
                      <div className="form-fields-col">
                        <div className="field-group">
                          <label className="field-label" htmlFor="smtpHost">
                            SMTP Host<span className="req-star">*</span>
                          </label>
                          <input
                            type="text"
                            className="text-input"
                            id="smtpHost"
                            value={emailForm.smtpHost}
                            onChange={(e) => setEmailForm({ ...emailForm, smtpHost: e.target.value })}
                          />
                        </div>
                        <div className="field-group">
                          <label className="field-label" htmlFor="smtpPort">
                            SMTP Port<span className="req-star">*</span>
                          </label>
                          <input
                            type="text"
                            className="text-input"
                            id="smtpPort"
                            value={emailForm.smtpPort}
                            onChange={(e) => setEmailForm({ ...emailForm, smtpPort: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="form-fields-col">
                        <div className="field-group">
                          <label className="field-label" htmlFor="senderName">
                            Sender Name
                          </label>
                          <input
                            type="text"
                            className="text-input"
                            id="senderName"
                            value={emailForm.senderName}
                            onChange={(e) => setEmailForm({ ...emailForm, senderName: e.target.value })}
                          />
                        </div>
                        <ToggleRow
                          title="Use TLS Encryption"
                          desc="Encrypt outgoing platform emails"
                          checked={emailForm.useTls}
                          onChange={(useTls) => setEmailForm({ ...emailForm, useTls })}
                        />
                      </div>
                    </div>
                    <PanelActions
                      onReset={() => {
                        setEmailForm(emailDefaults);
                        showToast('Email Settings reset to defaults');
                      }}
                    />
                  </form>
                </div>
<div
                  className={`panel-section${activeTab === 'payment' ? ' is-active' : ''}`}
                  id="panel-payment"
                  role="tabpanel"
                  aria-labelledby="tab-payment"
                >
                  <h2 className="panel-heading">Payment Settings</h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      showToast('Settings saved', 'success');
                    }}
                  >
                    <div className="form-two-col">
                      <div className="form-fields-col">
                        <div className="field-group">
                          <label className="field-label" htmlFor="paymentGateway">
                            Default Gateway
                          </label>
                          <select
                            className="select-input"
                            id="paymentGateway"
                            value={paymentForm.gateway}
                            onChange={(e) => setPaymentForm({ ...paymentForm, gateway: e.target.value })}
                          >
                            <option value="Razorpay">Razorpay</option>
                            <option value="Stripe">Stripe</option>
                            <option value="PayPal">PayPal</option>
                          </select>
                        </div>
                        <div className="field-group">
                          <label className="field-label" htmlFor="currencyCode">
                            Default Currency
                          </label>
                          <select
                            className="select-input"
                            id="currencyCode"
                            value={paymentForm.currency}
                            onChange={(e) => setPaymentForm({ ...paymentForm, currency: e.target.value })}
                          >
                            <option value="INR">INR (₹)</option>
                            <option value="USD">USD ($)</option>
                            <option value="EUR">EUR (€)</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-fields-col">
                        <ToggleRow
                          title="Auto-Generate Invoices"
                          desc="Send PDF receipts on subscription renewal"
                          checked={paymentForm.autoInvoice}
                          onChange={(autoInvoice) => setPaymentForm({ ...paymentForm, autoInvoice })}
                        />
                        <ToggleRow
                          title="Test Mode"
                          desc="Use sandbox keys for payment testing"
                          checked={paymentForm.testMode}
                          onChange={(testMode) => setPaymentForm({ ...paymentForm, testMode })}
                        />
                      </div>
                    </div>
                    <PanelActions
                      onReset={() => {
                        setPaymentForm(paymentDefaults);
                        showToast('Payment Settings reset to defaults');
                      }}
                    />
                  </form>
                </div>
<div
                  className={`panel-section${activeTab === 'ai' ? ' is-active' : ''}`}
                  id="panel-ai"
                  role="tabpanel"
                  aria-labelledby="tab-ai"
                >
                  <h2 className="panel-heading">AI Settings</h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      showToast('Settings saved', 'success');
                    }}
                  >
                    <div className="form-two-col">
                      <div className="form-fields-col">
                        <div className="field-group">
                          <label className="field-label" htmlFor="aiModel">
                            Default AI Model
                          </label>
                          <select
                            className="select-input"
                            id="aiModel"
                            value={aiForm.aiModel}
                            onChange={(e) => setAiForm({ ...aiForm, aiModel: e.target.value })}
                          >
                            <option value="Gemini Pro">Gemini Pro</option>
                            <option value="Gemini Flash">Gemini Flash</option>
                          </select>
                        </div>
                        <div className="field-group">
                          <label className="field-label" htmlFor="tokenLimit">
                            Monthly Token Quota
                          </label>
                          <input
                            type="text"
                            className="text-input"
                            id="tokenLimit"
                            value={aiForm.tokenLimit}
                            onChange={(e) => setAiForm({ ...aiForm, tokenLimit: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="form-fields-col">
                        <ToggleRow
                          title="AI Assessment Grading"
                          desc="Assist faculty with rubric-based evaluations"
                          checked={aiForm.grading}
                          onChange={(grading) => setAiForm({ ...aiForm, grading })}
                        />
                        <ToggleRow
                          title="Smart Career Insights"
                          desc="Enable student skill-gap recommendations"
                          checked={aiForm.careerInsights}
                          onChange={(careerInsights) => setAiForm({ ...aiForm, careerInsights })}
                        />
                      </div>
                    </div>
                    <PanelActions
                      onReset={() => {
                        setAiForm(aiDefaults);
                        showToast('AI Settings reset to defaults');
                      }}
                    />
                  </form>
                </div>
<div
                  className={`panel-section${activeTab === 'notification' ? ' is-active' : ''}`}
                  id="panel-notification"
                  role="tabpanel"
                  aria-labelledby="tab-notification"
                >
                  <h2 className="panel-heading">Notification Settings</h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      showToast('Settings saved', 'success');
                    }}
                  >
                    <div className="form-fields-col">
                      <ToggleRow
                        title="New Institute Registration Alerts"
                        desc="Notify Super Admin when a new institute applies"
                        checked={notifForm.instituteAlerts}
                        onChange={(instituteAlerts) =>
                          setNotifForm({ ...notifForm, instituteAlerts })
                        }
                      />
                      <ToggleRow
                        title="Billing & Payment Alerts"
                        desc="Send alerts for failed or pending transactions"
                        checked={notifForm.billingAlerts}
                        onChange={(billingAlerts) =>
                          setNotifForm({ ...notifForm, billingAlerts })
                        }
                      />
                      <ToggleRow
                        title="Weekly Platform Digest"
                        desc="Receive weekly analytics summary via email"
                        checked={notifForm.weeklyDigest}
                        onChange={(weeklyDigest) => setNotifForm({ ...notifForm, weeklyDigest })}
                      />
                    </div>
                    <PanelActions
                      onReset={() => {
                        setNotifForm(notifDefaults);
                        showToast('Notification Settings reset to defaults');
                      }}
                    />
                  </form>
                </div>
<div
                  className={`panel-section${activeTab === 'appearance' ? ' is-active' : ''}`}
                  id="panel-appearance"
                  role="tabpanel"
                  aria-labelledby="tab-appearance"
                >
                  <h2 className="panel-heading">Appearance</h2>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      showToast('Settings saved', 'success');
                    }}
                  >
                    <div className="form-two-col">
                      <div className="form-fields-col">
                        <div className="field-group">
                          <label className="field-label" htmlFor="themeSelect">
                            Interface Theme
                          </label>
                          <select
                            className="select-input"
                            id="themeSelect"
                            value={appearanceForm.theme}
                            onChange={(e) =>
                              setAppearanceForm({ ...appearanceForm, theme: e.target.value })
                            }
                          >
                            <option value="Light">Light (Default)</option>
                            <option value="System">System</option>
                          </select>
                        </div>
                      </div>
                      <div className="form-fields-col">
                        <ToggleRow
                          title="Compact Sidebar"
                          desc="Use tighter vertical spacing in navigation"
                          checked={appearanceForm.compactSidebar}
                          onChange={(compactSidebar) =>
                            setAppearanceForm({ ...appearanceForm, compactSidebar })
                          }
                        />
                      </div>
                    </div>
                    <PanelActions
                      onReset={() => {
                        setAppearanceForm(appearanceDefaults);
                        showToast('Appearance reset to defaults');
                      }}
                    />
                  </form>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
      <div className="toast-region" aria-live="polite" aria-atomic="true">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast${toast.variant !== 'default' ? ` toast--${toast.variant}` : ''}`}
            role="status"
          >
            {toast.message}
          </div>
        ))}
      </div>
    </div>
  );
}
