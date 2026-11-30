import  { useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./ai assessment.css";

const stats = [
  { icon: "bi-clipboard2-check-fill", label: "Total Assessments", value: "24", tone: "blue" },
  { icon: "bi-people-fill", label: "Total Attempts", value: "1,280", tone: "green" },
  { icon: "bi-trophy-fill", label: "Average Score", value: "78.5%", tone: "orange" },
  { icon: "bi-clock-history", label: "This Month", value: "8", tone: "purple" },
];

const initialAssessments = [
  {
    no: 1,
    name: "Data Structures Test",
    subject: "DSA",
    date: "24 Nov 2026",
    attempts: "120",
    status: "Completed",
    avgScore: "81.4%",
    duration: "45 Mins",
    questions: 30,
  },
  {
    no: 2,
    name: "Web Development Quiz",
    subject: "Web Tech",
    date: "22 Nov 2026",
    attempts: "85",
    status: "Completed",
    avgScore: "76.8%",
    duration: "30 Mins",
    questions: 20,
  },
  {
    no: 3,
    name: "Python Basics Test",
    subject: "Python",
    date: "20 Nov 2026",
    attempts: "92",
    status: "Completed",
    avgScore: "84.0%",
    duration: "35 Mins",
    questions: 25,
  },
];

const extraAssessment = {
  no: 4,
  name: "Java Programming Test",
  subject: "Java",
  date: "18 Nov 2026",
  attempts: "76",
  status: "Completed",
  avgScore: "74.2%",
  duration: "40 Mins",
  questions: 28,
};

const quickLinks = [
  {
    id: "results",
    icon: "bi-bar-chart-line-fill",
    tone: "blue",
    title: "View Results",
    subtitle: "Check student performance",
  },
  {
    id: "analytics",
    icon: "bi-file-earmark-bar-graph-fill",
    tone: "purple",
    title: "Analytics",
    subtitle: "Detailed reports & insights",
  },
  {
    id: "question-bank",
    icon: "bi-gear-fill",
    tone: "orange",
    title: "Manage Question Bank",
    subtitle: "Add or organize questions",
  },
  {
    id: "history",
    icon: "bi-arrow-counterclockwise",
    tone: "green",
    title: "Assessment History",
    subtitle: "Track past assessments",
  },
];

function Icon({ name, className = "" }) {
  return <i className={`bi ${name} ${className}`} aria-hidden="true" />;
}

function ChipIllustration({ small = false }) {
  if (small) {
    return (
      <div className="chip-art chip-small" aria-hidden="true">
        <svg viewBox="0 0 180 170" className="chip-svg">
          <defs>
            <radialGradient id="purpleChipHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#c7ccff" stopOpacity="0.55" />
              <stop offset="70%" stopColor="#dfe3ff" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#f2f5ff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="purpleChipCore" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6678ff" />
              <stop offset="55%" stopColor="#4838d1" />
              <stop offset="100%" stopColor="#3924b8" />
            </linearGradient>
            <linearGradient id="purpleChipRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#89b8ff" />
              <stop offset="100%" stopColor="#776cf2" />
            </linearGradient>
          </defs>

          <circle cx="90" cy="85" r="68" fill="url(#purpleChipHalo)" />
          <circle
            cx="90"
            cy="85"
            r="52"
            fill="none"
            stroke="#c9cfff"
            strokeWidth="1"
            opacity="0.65"
          />

          <g stroke="#7c8ef7" strokeWidth="1.4" fill="none" opacity="0.75">
            <line x1="90" y1="22" x2="90" y2="45" />
            <line x1="90" y1="125" x2="90" y2="148" />
            <line x1="24" y1="85" x2="51" y2="85" />
            <line x1="129" y1="85" x2="156" y2="85" />
          </g>

          <circle cx="90" cy="21" r="6.5" fill="#3a86ff" />
          <circle cx="144" cy="36" r="7" fill="#9ea3f7" />
          <circle cx="158" cy="85" r="6.5" fill="#8f95f5" />
          <circle cx="142" cy="134" r="6.5" fill="#467ef7" />
          <circle cx="90" cy="149" r="6" fill="#858bf2" />
          <circle cx="34" cy="136" r="7" fill="#6b74f2" />
          <circle cx="24" cy="85" r="6.5" fill="#3582ff" />
          <circle cx="36" cy="40" r="5" fill="#b4b8fa" />

          <g fill="#6d78f2">
            <rect x="65" y="42" width="4.5" height="9" rx="2" />
            <rect x="78" y="42" width="4.5" height="9" rx="2" />
            <rect x="97.5" y="42" width="4.5" height="9" rx="2" />
            <rect x="110.5" y="42" width="4.5" height="9" rx="2" />
          </g>

          <g fill="#6d78f2">
            <rect x="65" y="119" width="4.5" height="9" rx="2" />
            <rect x="78" y="119" width="4.5" height="9" rx="2" />
            <rect x="97.5" y="119" width="4.5" height="9" rx="2" />
            <rect x="110.5" y="119" width="4.5" height="9" rx="2" />
          </g>

          <g fill="#6d78f2">
            <rect x="47" y="60" width="9" height="4.5" rx="2" />
            <rect x="47" y="73" width="9" height="4.5" rx="2" />
            <rect x="47" y="92.5" width="9" height="4.5" rx="2" />
            <rect x="47" y="105.5" width="9" height="4.5" rx="2" />
          </g>

          <g fill="#6d78f2">
            <rect x="124" y="60" width="9" height="4.5" rx="2" />
            <rect x="124" y="73" width="9" height="4.5" rx="2" />
            <rect x="124" y="92.5" width="9" height="4.5" rx="2" />
            <rect x="124" y="105.5" width="9" height="4.5" rx="2" />
          </g>

          <rect
            x="56"
            y="51"
            width="68"
            height="68"
            rx="14"
            fill="url(#purpleChipCore)"
            stroke="url(#purpleChipRim)"
            strokeWidth="4.5"
          />
          <rect
            x="62.5"
            y="57.5"
            width="55"
            height="55"
            rx="9.5"
            fill="none"
            stroke="rgba(220,235,255,0.45)"
            strokeWidth="1.4"
          />

          <text
            x="90"
            y="95"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Inter, Arial, sans-serif"
            fontWeight="800"
            fontSize="30"
            letterSpacing="0.5"
          >
            AI
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="chip-art chip-hero" aria-hidden="true">
      <svg viewBox="0 0 280 175" className="chip-svg">
        <defs>
          <radialGradient id="chipAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38d9ff" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#1b82ff" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#071d65" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="chipShell" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1167e6" />
            <stop offset="55%" stopColor="#09319c" />
            <stop offset="100%" stopColor="#061b69" />
          </linearGradient>
          <linearGradient id="chipNeonRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9cf2ff" />
            <stop offset="50%" stopColor="#38d6ff" />
            <stop offset="100%" stopColor="#5be4ff" />
          </linearGradient>
          <linearGradient id="baseBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38d6ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#72ecff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38d6ff" stopOpacity="0" />
          </linearGradient>
          <filter id="cyanGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="140" cy="86" rx="115" ry="78" fill="url(#chipAura)" />
        <rect x="26" y="156" width="228" height="3.5" rx="2" fill="url(#baseBeam)" />
        <ellipse cx="140" cy="157" rx="75" ry="8" fill="#46dcff" opacity="0.25" />

        <g
          fill="none"
          stroke="#46d4ff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.82"
        >
          <path d="M98 62H62L48 48H22" />
          <path d="M98 73H50L38 61H16" />
          <path d="M98 84H34" />
          <path d="M98 95H54L40 109H18" />
          <path d="M98 106H66L52 120H28" />
          <path d="M74 62V40L64 30" />
          <path d="M76 95V118L66 128" />
        </g>

        <g
          fill="none"
          stroke="#46d4ff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.82"
        >
          <path d="M182 62H216L230 48H256" />
          <path d="M182 73H226L238 61H262" />
          <path d="M182 84H246" />
          <path d="M182 95H224L238 109H260" />
          <path d="M182 106H212L226 120H250" />
          <path d="M204 62V40L214 30" />
          <path d="M202 95V118L212 128" />
        </g>

        <g fill="none" stroke="#46d4ff" strokeWidth="1.5" strokeLinecap="round" opacity="0.78">
          <path d="M120 46V26L112 18" />
          <path d="M133 46V16" />
          <path d="M147 46V16" />
          <path d="M160 46V26L168 18" />
          <path d="M120 124V142L112 150" />
          <path d="M133 124V152" />
          <path d="M147 124V152" />
          <path d="M160 124V142L168 150" />
        </g>

        <g fill="#7ceeff" filter="url(#cyanGlow)">
          <circle cx="22" cy="48" r="2.8" />
          <circle cx="16" cy="61" r="2.5" />
          <circle cx="34" cy="84" r="3" />
          <circle cx="18" cy="109" r="2.8" />
          <circle cx="28" cy="120" r="2.5" />
          <circle cx="64" cy="30" r="2.4" />
          <circle cx="256" cy="48" r="2.8" />
          <circle cx="262" cy="61" r="2.5" />
          <circle cx="246" cy="84" r="3" />
          <circle cx="260" cy="109" r="2.8" />
          <circle cx="250" cy="120" r="2.5" />
          <circle cx="214" cy="30" r="2.4" />
          <circle cx="112" cy="18" r="2.4" />
          <circle cx="133" cy="16" r="2.5" />
          <circle cx="147" cy="16" r="2.5" />
          <circle cx="168" cy="18" r="2.4" />
        </g>

        <g stroke="#7ceeff" strokeWidth="3.2" strokeLinecap="round" filter="url(#cyanGlow)">
          <line x1="116" y1="36" x2="116" y2="47" />
          <line x1="128" y1="36" x2="128" y2="47" />
          <line x1="140" y1="36" x2="140" y2="47" />
          <line x1="152" y1="36" x2="152" y2="47" />
          <line x1="164" y1="36" x2="164" y2="47" />
          <line x1="116" y1="123" x2="116" y2="134" />
          <line x1="128" y1="123" x2="128" y2="134" />
          <line x1="140" y1="123" x2="140" y2="134" />
          <line x1="152" y1="123" x2="152" y2="134" />
          <line x1="164" y1="123" x2="164" y2="134" />
          <line x1="90" y1="62" x2="101" y2="62" />
          <line x1="90" y1="73" x2="101" y2="73" />
          <line x1="90" y1="85" x2="101" y2="85" />
          <line x1="90" y1="97" x2="101" y2="97" />
          <line x1="90" y1="108" x2="101" y2="108" />
          <line x1="179" y1="62" x2="190" y2="62" />
          <line x1="179" y1="73" x2="190" y2="73" />
          <line x1="179" y1="85" x2="190" y2="85" />
          <line x1="179" y1="97" x2="190" y2="97" />
          <line x1="179" y1="108" x2="190" y2="108" />
        </g>

        <rect
          x="101"
          y="47"
          width="78"
          height="76"
          rx="14"
          fill="url(#chipShell)"
          stroke="url(#chipNeonRim)"
          strokeWidth="4.5"
          filter="url(#cyanGlow)"
        />
        <rect
          x="109"
          y="55"
          width="62"
          height="60"
          rx="9"
          fill="none"
          stroke="rgba(166, 244, 255, 0.55)"
          strokeWidth="1.6"
        />
        <text
          x="140"
          y="96"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="Inter, Arial, sans-serif"
          fontWeight="800"
          fontSize="33"
          letterSpacing="0.5"
          filter="url(#cyanGlow)"
        >
          AI
        </text>
      </svg>
    </div>
  );
}

function RobotIllustration() {
  return (
    <div className="robot-art" aria-hidden="true">
      <svg viewBox="0 0 385 180" className="robot-svg">
        <defs>
          <linearGradient id="robHeadRef" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="56%" stopColor="#e5f0ff" />
            <stop offset="100%" stopColor="#84b0f0" />
          </linearGradient>
          <linearGradient id="robTorsoRef" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="52%" stopColor="#d3e5ff" />
            <stop offset="100%" stopColor="#77a3e7" />
          </linearGradient>
          <linearGradient id="robArmRef" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#d7e7ff" />
            <stop offset="100%" stopColor="#8eb7f2" />
          </linearGradient>
          <linearGradient id="robVisorRef" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#031338" />
            <stop offset="55%" stopColor="#092461" />
            <stop offset="100%" stopColor="#041233" />
          </linearGradient>
          <linearGradient id="holoTabletRef" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7ae8ff" stopOpacity="0.94" />
            <stop offset="52%" stopColor="#2e98ff" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#1862de" stopOpacity="0.88" />
          </linearGradient>
          <linearGradient id="goldBookRef" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffba1e" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="blueBookRef" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2c75f7" />
            <stop offset="100%" stopColor="#184ec6" />
          </linearGradient>
          <linearGradient id="gradCapRef" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#20459c" />
            <stop offset="100%" stopColor="#0c1d4f" />
          </linearGradient>
          <filter id="eyeGlowRef" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="24" cy="70" r="2.2" fill="#5fd7ff" opacity="0.75" />
        <circle cx="52" cy="45" r="2.2" fill="#63d8ff" opacity="0.8" />
        <circle cx="242" cy="36" r="2.5" fill="#7ce5ff" opacity="0.85" />
        <circle cx="255" cy="64" r="1.8" fill="#63d8ff" opacity="0.7" />

        <path
          d="M118 180C118 130 132 104 160 104C186 104 200 128 200 180Z"
          fill="url(#robTorsoRef)"
          stroke="#c3deff"
          strokeWidth="1.5"
        />

        <path
          d="M132 115C142 120 162 120 172 115L168 145C156 149 144 149 135 145Z"
          fill="#2270e3"
          opacity="0.88"
        />
        <line x1="140" y1="124" x2="162" y2="124" stroke="#7fe4ff" strokeWidth="2.3" strokeLinecap="round" />
        <line x1="141" y1="131" x2="161" y2="131" stroke="#7fe4ff" strokeWidth="2.3" strokeLinecap="round" />
        <line x1="143" y1="138" x2="159" y2="138" stroke="#7fe4ff" strokeWidth="2.1" strokeLinecap="round" />

        <circle cx="122" cy="116" r="12.5" fill="#e8f2ff" stroke="#9ec4f7" strokeWidth="1.4" />
        <path
          d="M118 124C102 128 80 135 52 138"
          fill="none"
          stroke="url(#robArmRef)"
          strokeWidth="15"
          strokeLinecap="round"
        />

        <rect x="148" y="88" width="21" height="16" rx="6" fill="#7aa6e8" />

        <rect x="109" y="47" width="10" height="25" rx="5" fill="#77a6eb" />
        <ellipse cx="114" cy="59.5" rx="2.8" ry="6.5" fill="#3282f6" />
        <rect x="195" y="45" width="12" height="28" rx="6" fill="#9bc3f7" />
        <ellipse cx="201.5" cy="59" rx="3.8" ry="8.5" fill="#4696ff" />

        <g transform="rotate(-5 158 56)">
          <rect
            x="115"
            y="20"
            width="86"
            height="72"
            rx="34"
            fill="url(#robHeadRef)"
            stroke="#d6e9ff"
            strokeWidth="1.8"
          />
          <ellipse cx="149" cy="30" rx="21" ry="5.5" fill="#ffffff" opacity="0.85" />

          <rect
            x="120"
            y="42"
            width="64"
            height="32"
            rx="16"
            fill="url(#robVisorRef)"
            stroke="#6caeff"
            strokeWidth="1.8"
          />

          <g filter="url(#eyeGlowRef)" transform="translate(-3, 2)">
            <ellipse cx="137" cy="57.5" rx="6.2" ry="4.3" fill="#3be4ff" />
            <ellipse cx="165" cy="57.5" rx="6.2" ry="4.3" fill="#3be4ff" />
            <path
              d="M143 57.5Q151 60.5 159 57.5"
              fill="none"
              stroke="#27b5ff"
              strokeWidth="1.35"
              opacity="0.72"
            />
          </g>
        </g>

        <g transform="translate(0, 2) skewY(10)">
          <rect x="44" y="88" width="80" height="62" rx="7" fill="#47d7ff" opacity="0.22" />
          <rect
            x="48"
            y="92"
            width="76"
            height="58"
            rx="6"
            fill="url(#holoTabletRef)"
            stroke="#b5f4ff"
            strokeWidth="2"
          />

          <circle cx="63" cy="107" r="3.4" fill="#e9fdff" />
          <line x1="73" y1="107" x2="110" y2="107" stroke="#e9fdff" strokeWidth="2.8" strokeLinecap="round" />

          <line x1="63" y1="119" x2="105" y2="119" stroke="#e9fdff" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="63" y1="130" x2="96" y2="130" stroke="#e9fdff" strokeWidth="2.8" strokeLinecap="round" />
        </g>

        <g transform="translate(38, 121) rotate(-13)">
          <path
            d="M4 2C8 0 12 2 12 6V24C12 27 8 28 4 26C1 24 0 18 0 13C0 8 1 4 4 2Z"
            fill="#eef6ff"
            stroke="#8bb5f2"
            strokeWidth="1.2"
          />
          <rect x="8" y="3" width="11.5" height="4.4" rx="2.2" fill="#ffffff" stroke="#8bb5f2" strokeWidth="1.15" />
          <rect x="8.5" y="8.2" width="12" height="4.4" rx="2.2" fill="#f5f9ff" stroke="#8bb5f2" strokeWidth="1.15" />
          <rect x="8.5" y="13.4" width="11.5" height="4.4" rx="2.2" fill="#ebf3ff" stroke="#8bb5f2" strokeWidth="1.15" />
          <rect x="8" y="18.6" width="10" height="4.2" rx="2.1" fill="#e0ecff" stroke="#8bb5f2" strokeWidth="1.15" />
        </g>

        <circle cx="192" cy="120" r="14.5" fill="url(#robArmRef)" stroke="#9ec4f7" strokeWidth="1.5" />

        <path
          d="M193 130C193 145 186 157 174 162"
          fill="none"
          stroke="url(#robArmRef)"
          strokeWidth="18"
          strokeLinecap="round"
        />

        <circle cx="174" cy="161" r="8.5" fill="#17387a" />

        <path
          d="M172 160L138 152"
          fill="none"
          stroke="url(#robArmRef)"
          strokeWidth="15.5"
          strokeLinecap="round"
        />

        <line
          x1="138"
          y1="152"
          x2="132"
          y2="150.5"
          stroke="#14326e"
          strokeWidth="14"
          strokeLinecap="butt"
        />

        <g transform="translate(101, 139) rotate(4)">
          <path
            d="M16 3C22 3 31 6 32 11C33 16 28 19 20 19H12C9 19 8 16 9 12C10 7 12 3 16 3Z"
            fill="url(#robArmRef)"
            stroke="#8bb5f2"
            strokeWidth="1.2"
          />
          <rect x="11" y="1" width="12" height="4.2" rx="2.1" fill="#ffffff" stroke="#8bb5f2" strokeWidth="1.1" />
          <rect x="0" y="5.5" width="15" height="3.8" rx="1.9" fill="#ffffff" stroke="#8bb5f2" strokeWidth="1.1" />
          <rect x="-1.5" y="9.8" width="16.5" height="3.8" rx="1.9" fill="#f4f9ff" stroke="#8bb5f2" strokeWidth="1.1" />
          <rect x="0" y="14.1" width="15" height="3.8" rx="1.9" fill="#e8f2ff" stroke="#8bb5f2" strokeWidth="1.1" />
          <rect x="3" y="18.2" width="12.5" height="3.6" rx="1.8" fill="#dce9ff" stroke="#8bb5f2" strokeWidth="1.1" />
        </g>

        <g transform="translate(242, 134)">
          <rect x="0" y="0" width="128" height="32" rx="7" fill="url(#blueBookRef)" />
          <path
            d="M14 5H124V27H14C9 27 6 22 6 16C6 10 9 5 14 5Z"
            fill="#eef5ff"
          />
          <line x1="16" y1="11" x2="122" y2="11" stroke="#b9d2fa" strokeWidth="1.5" />
          <line x1="16" y1="16" x2="122" y2="16" stroke="#b9d2fa" strokeWidth="1.5" />
          <line x1="16" y1="21" x2="122" y2="21" stroke="#b9d2fa" strokeWidth="1.5" />
          <rect x="0" y="0" width="128" height="5" rx="2.5" fill="#3a85ff" />
          <rect x="0" y="27" width="128" height="5" rx="2.5" fill="#1747b8" />
        </g>

        <g transform="translate(254, 106)">
          <rect x="0" y="0" width="112" height="28" rx="6.5" fill="url(#goldBookRef)" />
          <path
            d="M13 4.5H108V23.5H13C8.5 23.5 5.5 19.5 5.5 14C5.5 8.5 8.5 4.5 13 4.5Z"
            fill="#fffbeb"
          />
          <line x1="15" y1="10" x2="106" y2="10" stroke="#fde08d" strokeWidth="1.5" />
          <line x1="15" y1="14.5" x2="106" y2="14.5" stroke="#fde08d" strokeWidth="1.5" />
          <line x1="15" y1="19" x2="106" y2="19" stroke="#fde08d" strokeWidth="1.5" />
          <rect x="0" y="0" width="112" height="4.5" rx="2.25" fill="#ffd24c" />
          <rect x="0" y="23.5" width="112" height="4.5" rx="2.25" fill="#d97706" />
        </g>

        <g transform="translate(256, 48)">
          <path
            d="M26 36V49C26 54 39 58 55 58C71 58 84 54 84 49V36L55 46L26 36Z"
            fill="#142d70"
          />
          <polygon
            points="55,10 106,28 55,46 4,28"
            fill="url(#gradCapRef)"
            stroke="#345ec4"
            strokeWidth="1.2"
          />
          <ellipse cx="55" cy="28" rx="4" ry="2.2" fill="#3a66d4" />
          <path
            d="M55 28L92 36V53"
            fill="none"
            stroke="#ffbd22"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="92" cy="54" r="2.8" fill="#ffd24c" />
          <path
            d="M90 56L88.5 64M92 56.5V65M94 56L95.5 64"
            stroke="#ffbd22"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

function QuizClockIllustration() {
  return (
    <div className="quiz-art" aria-hidden="true">
      <svg viewBox="0 0 210 155" className="quiz-svg">
        <defs>
          <radialGradient id="quizSoftBg" cx="45%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#e7efff" />
            <stop offset="75%" stopColor="#f2f6ff" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="stopwatchRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#589bff" />
            <stop offset="55%" stopColor="#2668f0" />
            <stop offset="100%" stopColor="#1646c4" />
          </linearGradient>
        </defs>

        <ellipse cx="96" cy="78" rx="76" ry="66" fill="url(#quizSoftBg)" />

        <rect
          x="44"
          y="16"
          width="96"
          height="122"
          rx="10"
          fill="#ffffff"
          stroke="#d5e3ff"
          strokeWidth="1.8"
        />
        <path
          d="M44 26C44 20.5 48.5 16 54 16H130C135.5 16 140 20.5 140 26V32H44V26Z"
          fill="#5a94ff"
        />
        <circle cx="126" cy="24" r="2.2" fill="#dceaff" />

        <rect
          x="56"
          y="43"
          width="18"
          height="18"
          rx="4"
          fill="#e9f1ff"
          stroke="#2f74f5"
          strokeWidth="2.4"
        />
        <path
          d="M60.5 52.5L64 56L70 48"
          fill="none"
          stroke="#139c67"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="82" y="48" width="44" height="5" rx="2.5" fill="#cbd9f7" />
        <rect x="82" y="56" width="30" height="3.5" rx="1.75" fill="#dfe8fb" />

        <rect
          x="56"
          y="71"
          width="18"
          height="18"
          rx="4"
          fill="#e9f1ff"
          stroke="#2f74f5"
          strokeWidth="2.4"
        />
        <path
          d="M60.5 80.5L64 84L70 76"
          fill="none"
          stroke="#139c67"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="82" y="76" width="44" height="5" rx="2.5" fill="#cbd9f7" />
        <rect x="82" y="84" width="26" height="3.5" rx="1.75" fill="#dfe8fb" />

        <rect
          x="56"
          y="99"
          width="18"
          height="18"
          rx="4"
          fill="#e9f1ff"
          stroke="#2f74f5"
          strokeWidth="2.4"
        />
        <path
          d="M60.5 108.5L64 112L70 104"
          fill="none"
          stroke="#139c67"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="82" y="104" width="38" height="5" rx="2.5" fill="#cbd9f7" />
        <rect x="82" y="112" width="24" height="3.5" rx="1.75" fill="#dfe8fb" />

        <rect x="143" y="48" width="12" height="7" rx="2.5" fill="#2563eb" />
        <rect x="146.5" y="54" width="5" height="6" fill="#1d4ed8" />
        <rect
          x="171"
          y="59"
          width="9"
          height="5"
          rx="2"
          transform="rotate(38 171 59)"
          fill="#3b82f6"
        />

        <circle
          cx="149"
          cy="97"
          r="35"
          fill="#ffffff"
          stroke="url(#stopwatchRim)"
          strokeWidth="7.5"
        />
        <circle
          cx="149"
          cy="97"
          r="27.5"
          fill="#f8fbff"
          stroke="#dce8ff"
          strokeWidth="1.5"
        />

        <line x1="149" y1="73" x2="149" y2="77" stroke="#9bb8f5" strokeWidth="2" strokeLinecap="round" />
        <line x1="173" y1="97" x2="169" y2="97" stroke="#9bb8f5" strokeWidth="2" strokeLinecap="round" />
        <line x1="149" y1="121" x2="149" y2="117" stroke="#9bb8f5" strokeWidth="2" strokeLinecap="round" />
        <line x1="125" y1="97" x2="129" y2="97" stroke="#9bb8f5" strokeWidth="2" strokeLinecap="round" />

        <line
          x1="149"
          y1="97"
          x2="149"
          y2="78"
          stroke="#1d4ed8"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <line
          x1="149"
          y1="97"
          x2="163"
          y2="86"
          stroke="#7aa4f8"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="149" cy="97" r="4.2" fill="#1d4ed8" />
      </svg>
    </div>
  );
}

function ModalPopup({ popup, onClose, quizProgress, setQuizProgress, onAddAssessment }) {
  const [aiTopic, setAiTopic] = useState("Python Functions & OOP");
  const [aiCount, setAiCount] = useState("15");
  const [aiDifficulty, setAiDifficulty] = useState("Medium");
  const [manualTitle, setManualTitle] = useState("DBMS Normalization Quiz");
  const [manualSubject, setManualSubject] = useState("DBMS");
  const [manualQuestions, setManualQuestions] = useState("20");
  const [submittedNote, setSubmittedNote] = useState("");

  if (!popup) return null;

  const handleAiSubmit = (e) => {
    e.preventDefault();
    onAddAssessment({
      name: `${aiTopic} AI Quiz`,
      subject: aiTopic.split(" ")[0] || "AI",
      date: "27 Nov 2026",
      attempts: "1",
      status: "Completed",
      avgScore: "85.0%",
      duration: "25 Mins",
      questions: Number(aiCount) || 15,
    });
    setSubmittedNote(`Generated "${aiTopic} AI Quiz" with ${aiCount} ${aiDifficulty} questions.`);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    onAddAssessment({
      name: manualTitle || "Custom Assessment",
      subject: manualSubject || "General",
      date: "27 Nov 2026",
      attempts: "1",
      status: "Completed",
      avgScore: "80.0%",
      duration: "30 Mins",
      questions: Number(manualQuestions) || 20,
    });
    setSubmittedNote(`Created manual assessment "${manualTitle}".`);
  };

  return (
    
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-badge-icon">
              <Icon name={popup.icon || "bi-grid-1x2-fill"} />
            </span>
            <div>
              <h3>{popup.title}</h3>
              {popup.subtitle && <p>{popup.subtitle}</p>}
            </div>
          </div>

          <button className="modal-close" onClick={onClose} aria-label="Close popup">
            <Icon name="bi-x-lg" />
          </button>
        </div>

        <div className="modal-body">
          {popup.type === "continue-quiz" && (
            <div className="popup-stack">
              <div className="popup-info-box">
                <strong>Python Fundamentals Quiz</strong>
                <span>B.Tech CSE · Semester 1 · 15 of 25 Questions Attempted</span>
              </div>

              <div className="popup-progress-bar">
                <div className="popup-progress-top">
                  <span>Completion Progress</span>
                  <strong>{quizProgress}%</strong>
                </div>
                <div className="progress-track">
                  <span style={{ width: `${quizProgress}%` }} />
                </div>
              </div>

              <div className="popup-actions">
                <button
                  type="button"
                  className="primary-button popup-btn"
                  onClick={() => {
                    const next = Math.min(100, quizProgress + 20);
                    setQuizProgress(next);
                    setSubmittedNote(
                      next === 100
                        ? "Quiz completed! Final submission ready."
                        : `Saved progress at ${next}%. Resuming Question ${Math.ceil((next / 100) * 25)}.`
                    );
                  }}
                >
                  <Icon name="bi-play-fill" />
                  {quizProgress >= 100 ? "Review Completed Quiz" : "Resume Next Question"}
                </button>
              </div>
            </div>
          )}

          {popup.type === "create-ai" && (
            <form className="popup-form" onSubmit={handleAiSubmit}>
              <label>
                <span>Topic / Syllabus</span>
                <input
                  type="text"
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  required
                />
              </label>

              <div className="popup-row-2">
                <label>
                  <span>Questions</span>
                  <input
                    type="number"
                    min="5"
                    max="100"
                    value={aiCount}
                    onChange={(e) => setAiCount(e.target.value)}
                    required
                  />
                </label>

                <label>
                  <span>Difficulty</span>
                  <select
                    value={aiDifficulty}
                    onChange={(e) => setAiDifficulty(e.target.value)}
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </label>
              </div>

              <button type="submit" className="primary-button popup-btn">
                <span>✦</span>
                Generate & Add Assessment
              </button>
            </form>
          )}

          {popup.type === "create-manual" && (
            <form className="popup-form" onSubmit={handleManualSubmit}>
              <label>
                <span>Assessment Title</span>
                <input
                  type="text"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  required
                />
              </label>

              <div className="popup-row-2">
                <label>
                  <span>Subject</span>
                  <input
                    type="text"
                    value={manualSubject}
                    onChange={(e) => setManualSubject(e.target.value)}
                    required
                  />
                </label>

                <label>
                  <span>Total Questions</span>
                  <input
                    type="number"
                    min="1"
                    max="150"
                    value={manualQuestions}
                    onChange={(e) => setManualQuestions(e.target.value)}
                    required
                  />
                </label>
              </div>

              <button type="submit" className="primary-button popup-btn">
                <Icon name="bi-plus-circle-fill" />
                Save Manual Assessment
              </button>
            </form>
          )}

          {popup.type === "assessment-detail" && popup.data && (
            <div className="popup-stack">
              <div className="popup-metrics-grid">
                <div className="popup-metric">
                  <small>Subject</small>
                  <strong>{popup.data.subject}</strong>
                </div>
                <div className="popup-metric">
                  <small>Date</small>
                  <strong>{popup.data.date}</strong>
                </div>
                <div className="popup-metric">
                  <small>Attempts</small>
                  <strong>{popup.data.attempts}</strong>
                </div>
                <div className="popup-metric">
                  <small>Avg Score</small>
                  <strong>{popup.data.avgScore || "79.0%"}</strong>
                </div>
              </div>
              <p className="popup-desc">
                Duration: <strong>{popup.data.duration || "30 Mins"}</strong> · Total Questions:{" "}
                <strong>{popup.data.questions || 25}</strong> · Status:{" "}
                <span className="status-pill">{popup.data.status}</span>
              </p>
            </div>
          )}

          {popup.type === "quick-link" && (
            <div className="popup-stack">
              <div className="popup-metrics-grid">
                <div className="popup-metric">
                  <small>Active Batch</small>
                  <strong>B.Tech CSE</strong>
                </div>
                <div className="popup-metric">
                  <small>Pass Rate</small>
                  <strong>91.4%</strong>
                </div>
                <div className="popup-metric">
                  <small>Question Bank</small>
                  <strong>640 Items</strong>
                </div>
                <div className="popup-metric">
                  <small>Last Sync</small>
                  <strong>Just Now</strong>
                </div>
              </div>
              <p className="popup-desc">{popup.description}</p>
            </div>
          )}

          {submittedNote && (
            <div className="popup-confirmation">
              <Icon name="bi-check-circle-fill" />
              <span>{submittedNote}</span>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="outline-button modal-close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AIAssessment() {
  const [showAll, setShowAll] = useState(false);
  const [assessmentRows, setAssessmentRows] = useState(initialAssessments);
  const [quizProgress, setQuizProgress] = useState(60);
  const [popup, setPopup] = useState(null);

  const openPopup = (config) => {
    setPopup(config);
  };

  const handleAddAssessment = (newItem) => {
    setAssessmentRows((prev) => {
      const nextNo = prev.length + 1;
      return [{ ...newItem, no: nextNo }, ...prev];
    });
  };

  const displayedRows = showAll ? [...assessmentRows, extraAssessment] : assessmentRows;

  return (
     <div className="assessment">
    <div className="ai-dashboard">
      
      <main className="ai-main">
        <div className="page-content">
          
          <section className="hero-banner">
            <div className="hero-chip">
              <ChipIllustration />
            </div>

            <div className="hero-copy">
              <h1>AI Assessment</h1>

              <p>
                Create smart assessments powered by AI and evaluate
                <br className="desktop-break" />
                student performance with ease.
              </p>
            </div>

            <RobotIllustration />

            <div className="hero-glow" />
          </section>

          
          <section className="stats-grid" aria-label="Assessment statistics">
            {stats.map((item) => (
              <article className="stat-card" key={item.label}>
                <div className={`stat-icon ${item.tone}`}>
                  <Icon name={item.icon} />
                </div>

                <div className="stat-meta">
                  <p>{item.label}</p>
                  <strong>{item.value}</strong>
                </div>
              </article>
            ))}
          </section>

          
          <section className="feature-grid">
            <article className="active-assessment panel-card">
              <div className="panel-heading active-heading">
                <h2>
                  <Icon name="bi-shield-plus" className="active-heading-icon" />
                  <span>Active Assessment</span>
                </h2>

                <span className="live-pill">
                  <i />
                  Live Now
                </span>
              </div>

              <div className="active-body">
                <QuizClockIllustration />

                <div className="quiz-details">
                  <h3>Python Fundamentals Quiz</h3>

                  <p className="quiz-subtitle">
                    For: B.Tech CSE <span>•</span> Semester 1
                  </p>

                  <ul>
                    <li>
                      <Icon name="bi-calendar3" />
                      <b>Start Time :</b>
                      <span className="quiz-meta-value">26 Nov 2026, 10:00 AM</span>
                    </li>

                    <li>
                      <Icon name="bi-calendar3" />
                      <b>End Time :</b>
                      <span className="quiz-meta-value">26 Nov 2026, 12:00 PM</span>
                    </li>

                    <li>
                      <Icon name="bi-hourglass-split" />
                      <b>Duration :</b>
                      <span className="quiz-meta-value">30 Minutes</span>
                    </li>

                    <li>
                      <Icon name="bi-question-circle-fill" />
                      <b>Total Questions :</b>
                      <span className="quiz-meta-value">25</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="progress-row">
                <b>Progress</b>

                <div className="progress-track">
                  <span style={{ width: `${quizProgress}%` }} />
                </div>

                <strong>{quizProgress}%</strong>
              </div>

              <button
                className="primary-button continue-button"
                onClick={() =>
                  openPopup({
                    type: "continue-quiz",
                    icon: "bi-play-circle-fill",
                    title: "Continue Assessment",
                    subtitle: "Python Fundamentals Quiz · Live Session",
                  })
                }
              >
                <Icon name="bi-play-fill" />
                Continue Assessment
                <Icon name="bi-arrow-right" />
              </button>
            </article>

            
            <article className="create-card panel-card">
              <div className="create-text">
                <h2>
                  <span className="sparkle">✦</span>
                  Create New Assessment
                </h2>

                <p>
                  Generate AI-powered questions based on course,
                  subject or topic.
                </p>

                <button
                  className="primary-button create-ai"
                  onClick={() =>
                    openPopup({
                      type: "create-ai",
                      icon: "bi-stars",
                      title: "Create with AI",
                      subtitle: "Generate smart questions by topic & difficulty",
                    })
                  }
                >
                  <span>✦</span>
                  Create with AI
                </button>

                <div className="or-divider">
                  <span />
                  or
                  <span />
                </div>

                <button
                  className="outline-button"
                  onClick={() =>
                    openPopup({
                      type: "create-manual",
                      icon: "bi-file-earmark-text-fill",
                      title: "Create Manually",
                      subtitle: "Build a custom assessment from scratch",
                    })
                  }
                >
                  <Icon name="bi-file-earmark-text-fill" />
                  Create Manually
                </button>
              </div>

              <div className="create-chip">
                <ChipIllustration small />
              </div>
            </article>
          </section>

          
          <section className="bottom-grid">
            <article className="recent-card panel-card">
              <div className="section-heading">
                <h2>
                  <Icon name="bi-clock-history" />
                  Recent Assessments
                </h2>

                <button onClick={() => setShowAll(!showAll)}>
                  {showAll ? "Show Less" : "View All"}
                  <Icon name="bi-arrow-right" />
                </button>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Assessment Name</th>
                      <th>Subject</th>
                      <th>Date</th>
                      <th>Attempts</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {displayedRows.map((item) => (
                      <tr key={item.no}>
                        <td>{item.no}</td>
                        <td className="assessment-name">{item.name}</td>
                        <td>{item.subject}</td>
                        <td>{item.date}</td>
                        <td>{item.attempts}</td>
                        <td>
                          <span className="status-pill">
                            {item.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="view-button"
                            aria-label={`View ${item.name}`}
                            onClick={() =>
                              openPopup({
                                type: "assessment-detail",
                                icon: "bi-eye-fill",
                                title: item.name,
                                subtitle: `Assessment #${item.no} Summary`,
                                data: item,
                              })
                            }
                          >
                            <Icon name="bi-eye-fill" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            
            <article className="quick-card panel-card">
              <div className="section-heading quick-heading">
                <h2>
                  <Icon name="bi-lightning-charge-fill" />
                  Quick Links
                </h2>
              </div>

              <div className="quick-grid">
                {quickLinks.map((link) => (
                  <button
                    key={link.id}
                    className="quick-link"
                    onClick={() =>
                      openPopup({
                        type: "quick-link",
                        icon: link.icon,
                        title: link.title,
                        subtitle: link.subtitle,
                        description: `${link.title}: ${link.subtitle} across active student cohorts in TalentOS.`,
                      })
                    }
                  >
                    <span className={`quick-icon ${link.tone}`}>
                      <Icon name={link.icon} />
                    </span>

                    <span className="quick-copy">
                      <b>{link.title}</b>
                      <small>{link.subtitle}</small>
                    </span>
                  </button>
                ))}
              </div>
            </article>
          </section>
        </div>
      </main>

      <ModalPopup
        popup={popup}
        onClose={() => setPopup(null)}
        quizProgress={quizProgress}
        setQuizProgress={setQuizProgress}
        onAddAssessment={handleAddAssessment}
      />
    </div>
    </div>
  );
}