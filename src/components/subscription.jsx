import { useEffect, useRef, useState } from "react";
import { Check, ArrowRight, X, Minus, Plus } from "lucide-react";
import "./subscription.css";

const PLANS = [
  {
    id: "basic",
    name: "Basic Plan",
    price: 50,
    features: ["AI-Assisted Notes", "Resume Builder", "Basic Analytics"],
  },
  {
    id: "premium",
    name: "Premium Plan",
    price: 100,
    popular: true,
    features: ["Advanced Analytics", "Priority Support", "AI Features"],
  },
  {
    id: "enterprise",
    name: "Enterprise Plan",
    price: 150,
    features: ["Custom Features", "Dedicated Support", "Advanced Reports"],
  },
];

const HIDE_AMOUNT = true;

const formatINR = (n) =>
  HIDE_AMOUNT
    ? "₹" + "x".repeat(String(Math.round(Number(n))).length)
    : "₹" + Number(n).toLocaleString("en-IN");

const CrownArt = () => (
  <svg className="sub-crown" viewBox="0 0 140 120" aria-hidden="true">
    <defs>
      <linearGradient id="subGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe27a" />
        <stop offset="0.55" stopColor="#f7b928" />
        <stop offset="1" stopColor="#d9890b" />
      </linearGradient>
      <linearGradient id="subGoldDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f2a91c" />
        <stop offset="1" stopColor="#c47a06" />
      </linearGradient>
    </defs>
    <path
      d="M22 90 L12 40 L48 64 L70 22 L92 64 L128 40 L118 90 Z"
      fill="url(#subGold)"
      stroke="#d9890b"
      strokeWidth="2"
      strokeLinejoin="round"/>
    <rect x="18" y="88" width="104" height="20" rx="10" fill="url(#subGoldDark)" />
    <circle cx="12" cy="36" r="9" fill="url(#subGold)" stroke="#d9890b" strokeWidth="1.5" />
    <circle cx="70" cy="18" r="9" fill="url(#subGold)" stroke="#d9890b" strokeWidth="1.5" />
    <circle cx="128" cy="36" r="9" fill="url(#subGold)" stroke="#d9890b" strokeWidth="1.5" />
    <circle cx="9" cy="33" r="2.5" fill="#fff6c9" />
    <circle cx="67" cy="15" r="2.5" fill="#fff6c9" />
    <circle cx="125" cy="33" r="2.5" fill="#fff6c9" />
    <path d="M70 56 L77 66 L70 76 L63 66 Z" fill="#fff4c4" stroke="#d9890b" strokeWidth="1.2" />
    <circle cx="40" cy="98" r="3" fill="#fff0b0" />
    <circle cx="70" cy="98" r="3" fill="#fff0b0" />
    <circle cx="100" cy="98" r="3" fill="#fff0b0" />
  </svg>
);

const CardsArt = () => (
  <svg
    className="sub-cards-art"
    viewBox="0 0 300 150"
    preserveAspectRatio="xMaxYMax meet"
    aria-hidden="true">
    <defs>
      <linearGradient id="subGlassBack" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0.16" />
      </linearGradient>
      <linearGradient id="subGlassFront" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="1" stopColor="#d9e7ff" stopOpacity="0.72" />
      </linearGradient>
      <linearGradient id="subBar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#4f86f7" />
        <stop offset="1" stopColor="#93b5ff" />
      </linearGradient>
    </defs>

    <g transform="rotate(-8 115 72)">
      <rect
        x="40" y="22" width="150" height="100" rx="14"
        fill="url(#subGlassBack)" stroke="#fff" strokeOpacity="0.45"/>
      <rect x="58" y="42" width="22" height="22" rx="6" fill="#fff" opacity="0.92" />
      <path d="M63 53 l5 5 l8 -10" fill="none" stroke="#3a78f2" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="90" y="45" width="84" height="7" rx="3.5" fill="#fff" opacity="0.9" />
      <rect x="90" y="57" width="58" height="5" rx="2.5" fill="#fff" opacity="0.5" />
      <rect x="60" y="82" width="18" height="18" rx="5" fill="#fff" opacity="0.85" />
      <path d="M64 91 l4 4 l6 -8" fill="none" stroke="#3a78f2" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="90" y="84" width="72" height="6" rx="3" fill="#fff" opacity="0.8" />
      <rect x="90" y="95" width="48" height="5" rx="2.5" fill="#fff" opacity="0.45" />
    </g>

    <g transform="rotate(9 210 112)">
      <rect
        x="136" y="48" width="146" height="132" rx="14"
        fill="url(#subGlassFront)" stroke="#fff" strokeOpacity="0.85"/>
      <circle cx="158" cy="76" r="5.5" fill="#5b8cff" />
      <rect x="171" y="71" width="92" height="10" rx="5" fill="url(#subBar)" />
      <rect x="154" y="97" width="110" height="10" rx="5" fill="url(#subBar)" opacity="0.85" />
      <rect x="154" y="122" width="90" height="10" rx="5" fill="url(#subBar)" opacity="0.7" />
      <rect x="154" y="147" width="104" height="10" rx="5" fill="url(#subBar)" opacity="0.55" />
    </g>
  </svg>
);

export default function Subscription() {
  const [activePlan, setActivePlan] = useState(null);
  const [students, setStudents] = useState({});
  const [chooser, setChooser] = useState(null);
  const [count, setCount] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [toast, setToast] = useState("");
  const countInputRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setChooser(null);
        setShowAll(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (chooser && countInputRef.current && document.activeElement !== countInputRef.current) {
      countInputRef.current.focus({ preventScroll: true });
    }
  }, [chooser]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const openChooser = (plan) => {
    setShowAll(false);
    setChooser(plan);
    setCount(students[plan.id] || 1);
  };

  const changeCount = (value) => {
    const n = parseInt(value, 10);
    if (Number.isNaN(n)) return setCount("");
    setCount(Math.min(100000, Math.max(1, n)));
  };

  const confirmPlan = () => {
    const n = Number(count) || 1;
    setActivePlan(chooser.id);
    setStudents((s) => ({ ...s, [chooser.id]: n }));
    setToast(`${chooser.name} selected for ${n} student${n > 1 ? "s" : ""}`);
    setChooser(null);
  };

  const total = chooser ? chooser.price * (Number(count) || 1) : 0;

  return (
   <div className="subs">
    <div className="sub-app">
      <div className="sub-wrap">
        <section className="sub-banner">
          <CrownArt />
          <div className="sub-banner-text">
            <h1>Plans &amp; Subscriptions</h1>
            <p>Manage subscription plans and view payments</p>
          </div>
          <CardsArt />
        </section>

        <section className="sub-card">
          <div className="sub-head">
            <h2>Subscription Plans</h2>
            <button type="button" className="sub-viewall" onClick={() => setShowAll(true)}>
              View All <ArrowRight size={20} strokeWidth={2.5} />
            </button>
          </div>

          <div className="sub-grid">
            {PLANS.map((plan) => {
              const isActive = activePlan === plan.id;
              return (
                <article
                  key={plan.id}
                  className={`sub-plan ${plan.popular ? "popular" : ""} ${
                    isActive ? "active" : ""}`}>
                  {plan.popular && <span className="sub-pill">Most Popular</span>}

                  <h3>{plan.name}</h3>

                  <p className="sub-price">
                    <strong>{formatINR(plan.price)}</strong> / Student / Month
                  </p>

                  <ul>
                    {plan.features.map((f) => (
                      <li key={f}>
                        <span className="sub-tick">
                          <Check size={13} strokeWidth={3.5} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="sub-btn"
                    onClick={() => openChooser(plan)}>
                    {isActive
                      ? `Selected · ${students[plan.id]} × ${formatINR(plan.price)}`
                      : "Choose Plan"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      {chooser && (
        <div className="sub-modal-bg" onClick={() => setChooser(null)}>
          <div
            className="sub-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sub-x"
              onClick={() => setChooser(null)}
              aria-label="Close">
              <X size={20} />
            </button>

            <h3>{chooser.name}</h3>
            <p className="sub-modal-sub">How many students?</p>

            <div className="sub-stepper">
              <button
                type="button"
                onClick={() => changeCount((Number(count) || 1) - 1)}
                aria-label="Decrease">
                <Minus size={18} />
              </button>
              <input
                ref={countInputRef}
                type="number"
                min="1"
                value={count}
                onChange={(e) => changeCount(e.target.value)}/>
              <button
                type="button"
                onClick={() => changeCount((Number(count) || 1) + 1)}
                aria-label="Increase">
                <Plus size={18} />
              </button>
            </div>

            <div className="sub-total">
              <div className="sub-total-row">
                <span>{formatINR(chooser.price)}</span>
                <span className="sub-times">×</span>
                <span>{Number(count) || 1}</span>
                <span className="sub-eq">=</span>
                <strong>{formatINR(total)}</strong>
              </div>
              <small>per month</small>
            </div>

            <div className="sub-modal-actions">
              <button
                type="button"
                className="sub-btn"
                onClick={() => setChooser(null)}>
                Cancel
              </button>
              <button type="button" className="sub-btn solid" onClick={confirmPlan}>
                Confirm Plan
              </button>
            </div>
          </div>
        </div>
      )}

      {showAll && (
        <div className="sub-modal-bg" onClick={() => setShowAll(false)}>
          <div
            className="sub-modal wide"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sub-x"
              onClick={() => setShowAll(false)}
              aria-label="Close">
              <X size={20} />
            </button>

            <h3>All Plans</h3>

            <div className="sub-table-wrap">
              <table className="sub-table">
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Price</th>
                    <th>Features</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {PLANS.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <strong>{p.name}</strong>
                        {p.popular && <em>Most Popular</em>}
                      </td>
                      <td>{formatINR(p.price)} / Student / Month</td>
                      <td>{p.features.join(", ")}</td>
                      <td>
                        <button
                          type="button"
                          className="sub-btn small"
                          onClick={() => openChooser(p)}>
                          Choose
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="sub-toast">{toast}</div>}
    </div>
    </div>
  );
}