import { useEffect, useMemo, useRef, useState } from 'react';
import './ReportsAnalysis.css';

const SearchIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20L16.3 16.3" />
  </svg>
);

const ChevronDownIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9L12 15L18 9" />
  </svg>
);

const KpiInstituteSvg = () => (
  <svg viewBox="0 0 32 32" width="38" height="38" fill="none" aria-hidden="true">
    <path d="M16 3.5L3 10.5H29L16 3.5Z" fill="#0d5bd9" />
    <rect x="5" y="11.5" width="22" height="2.4" rx="1.1" fill="#0d5bd9" />
    <rect x="7.2" y="14.8" width="3.4" height="9.4" rx="0.9" fill="#0d5bd9" />
    <rect x="14.3" y="14.8" width="3.4" height="9.4" rx="0.9" fill="#0d5bd9" />
    <rect x="21.4" y="14.8" width="3.4" height="9.4" rx="0.9" fill="#0d5bd9" />
    <path d="M11.6 19.2C13.2 18 14.9 18.3 16 19.6C17.1 18.3 18.8 18 20.4 19.2V23.4C18.8 22.4 17.1 22.6 16 23.7C14.9 22.6 13.2 22.4 11.6 23.4V19.2Z" fill="#e8f0fe" stroke="#0d5bd9" strokeWidth="1.4" />
    <rect x="3.5" y="25" width="25" height="3.2" rx="1.5" fill="#0d5bd9" />
  </svg>
);

const KpiStudentsSvg = () => (
  <svg viewBox="0 0 32 32" width="40" height="40" fill="none" aria-hidden="true">

    <circle cx="7" cy="12" r="3.1" fill="#fbbf24" />
    <path d="M2.2 24.4C2.2 20.7 4.5 18.3 7.3 18.3C10.1 18.3 12.2 20.7 12.2 24.4H2.2Z" fill="#fbbf24" />
    <circle cx="25" cy="12" r="3.1" fill="#fbbf24" />
    <path d="M19.8 24.4C19.8 20.7 21.9 18.3 24.7 18.3C27.5 18.3 29.8 20.7 29.8 24.4H19.8Z" fill="#fbbf24" />

    <circle cx="16" cy="9.8" r="4.5" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.4" />
    <path d="M8.6 25.5C8.6 20.2 11.8 16.8 16 16.8C20.2 16.8 23.4 20.2 23.4 25.5H8.6Z" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

const KpiFacultySvg = () => (
  <svg viewBox="0 0 32 32" width="38" height="38" fill="none" aria-hidden="true">
    <circle cx="11.8" cy="10.6" r="4.5" fill="#6d28d9" />
    <path d="M4 25.6C4 20.6 7.4 17.1 11.8 17.1C16.2 17.1 19.6 20.6 19.6 25.6H4Z" fill="#6d28d9" />

    <path d="M23.6 7.2L25.4 11.5L29.6 13.2L25.4 15L23.6 19.2L21.8 15L17.6 13.2L21.8 11.5L23.6 7.2Z" fill="#6d28d9" />
    <circle cx="23.6" cy="22.4" r="2.3" fill="#7c3aed" />
    <circle cx="27.5" cy="18.2" r="1.4" fill="#8b5cf6" />
  </svg>
);

const KpiAssessmentsSvg = () => (
  <svg viewBox="0 0 32 32" width="38" height="38" fill="none" aria-hidden="true">
    <rect x="5" y="6" width="18.5" height="21.5" rx="3.5" fill="#0d9488" />
    <rect x="10.2" y="3.4" width="8.2" height="4.4" rx="1.8" fill="#14b8a6" />
    <path d="M10.2 16.8L13.5 20.1L19.8 13.4" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="23.8" cy="23.2" r="5" fill="#0f766e" stroke="#e0f7f4" strokeWidth="1.9" />
    <path d="M21.8 23.2L23.2 24.6L26 21.7" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HeroLeftBarsSvg = () => (
  <svg className="ra-hero-bars-svg" viewBox="0 0 92 80" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="heroGoldBar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="50%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
      <linearGradient id="heroBarShadow" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#1e40af" stopOpacity="0.28" />
      </linearGradient>
      <linearGradient id="heroSwoosh" x1="18" y1="54" x2="66" y2="8" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.95" />
      </linearGradient>
    </defs>

    <path d="M16 55C32 42 48 20 66 8C57 17 44 38 22 57Z" fill="url(#heroSwoosh)" />

    <rect x="10" y="42" width="15" height="30" rx="6.5" fill="url(#heroGoldBar)" />
    <rect x="19" y="42" width="6" height="30" rx="3" fill="url(#heroBarShadow)" />

    <rect x="33" y="29" width="15" height="43" rx="6.5" fill="url(#heroGoldBar)" />
    <rect x="42" y="29" width="6" height="43" rx="3" fill="url(#heroBarShadow)" />

    <rect x="56" y="16" width="16" height="56" rx="7" fill="url(#heroGoldBar)" />
    <rect x="65" y="16" width="7" height="56" rx="3.5" fill="url(#heroBarShadow)" />
  </svg>
);

const HeroRightIllustrationSvg = () => (
  <svg className="ra-hero-right-svg" viewBox="0 0 246 100" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="rightGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
      <linearGradient id="rightGhostBar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.12" />
      </linearGradient>
    </defs>
    <circle cx="94" cy="28" r="7" fill="#93c5fd" opacity="0.35" />

    <rect x="68" y="64" width="17" height="36" rx="5" fill="url(#rightGhostBar)" />
    <rect x="110" y="46" width="20" height="54" rx="5" fill="url(#rightGhostBar)" />
    <rect x="158" y="34" width="20" height="66" rx="5" fill="url(#rightGhostBar)" />
    <rect x="206" y="24" width="20" height="76" rx="5" fill="url(#rightGhostBar)" />

    <rect x="86" y="68" width="24" height="32" rx="6" fill="url(#rightGold)" />
    <rect x="132" y="50" width="26" height="50" rx="6" fill="url(#rightGold)" />
    <rect x="180" y="38" width="26" height="62" rx="6" fill="url(#rightGold)" />

    <path
      d="M66 68L106 34L138 42L194 12"
      stroke="#ffffff"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M178 10L198 10L193 29"
      stroke="#ffffff"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InstituteBadgeSvg = () => (
  <svg viewBox="0 0 32 32" width="37" height="37" fill="none" aria-hidden="true">

    <path d="M16 4.2L3.8 11.2H28.2L16 4.2Z" fill="#0b5ed7" />
    <circle cx="16" cy="8.5" r="1.3" fill="#edf3fc" />

    <rect x="5.4" y="11.8" width="21.2" height="2" rx="0.9" fill="#0b5ed7" />

    <rect x="7.4" y="14.7" width="3" height="8.5" rx="0.6" fill="#0b5ed7" />
    <rect x="12.2" y="14.7" width="2.8" height="8.5" rx="0.6" fill="#0b5ed7" />
    <rect x="17" y="14.7" width="2.8" height="8.5" rx="0.6" fill="#0b5ed7" />
    <rect x="21.6" y="14.7" width="3" height="8.5" rx="0.6" fill="#0b5ed7" />

    <rect x="5.2" y="23.8" width="21.6" height="2.1" rx="0.9" fill="#0b5ed7" />
    <rect x="3.8" y="26.3" width="24.4" height="2.6" rx="1.2" fill="#0b5ed7" />
  </svg>
);

const INSTITUTES_DATA = [
  {
    id: 'pmc',
    name: 'PMC College',
    students: 520,
    faculty: 48,
    assessments: 290,
    rank: '1st/3rd',
    completion: 80,
    barColor: '#0b5ed7',
    trackWidth: 164,
    departmentShare: { all: 1, cs: 0.42, ece: 0.31, mech: 0.27 },
  },
  {
    id: 'abc',
    name: 'ABC Engineering College',
    students: 480,
    faculty: 42,
    assessments: 245,
    rank: '2nd/3rd',
    completion: 67,
    barColor: '#1b6ee8',
    trackWidth: 124,
    departmentShare: { all: 1, cs: 0.39, ece: 0.34, mech: 0.27 },
  },
  {
    id: 'svi',
    name: 'Sri Venkateswara Institute',
    students: 250,
    faculty: 30,
    assessments: 145,
    rank: '3rd/3rd',
    completion: 40,
    barColor: '#589bf6',
    trackWidth: 108,
    departmentShare: { all: 1, cs: 0.45, ece: 0.29, mech: 0.26 },
  },
];
const BASE_SERIES_6M = [
  { label: 'Jun', tick: 'Jun', students: 500, faculty: 180 },
  { label: 'Mid Jun', tick: '', students: 635, faculty: 265 },
  { label: 'Jul', tick: 'Jul', students: 775, faculty: 350 },
  { label: 'Mid Jul', tick: '', students: 960, faculty: 455 },
  { label: 'Aug', tick: 'Aug', students: 1080, faculty: 550 },
  { label: 'Mid Aug', tick: '', students: 1140, faculty: 635 },
  { label: 'Sep', tick: 'Sep', students: 1175, faculty: 720 },
  { label: 'Mid Sep', tick: '', students: 1265, faculty: 815 },
  { label: 'Oct', tick: 'Oct', students: 1420, faculty: 920 },
  { label: 'Mid Oct', tick: '', students: 1475, faculty: 970 },
  { label: 'Nov', tick: 'Nov', students: 1570, faculty: 1035 },
];

const SERIES_3M = [
  { label: 'Sep', tick: 'Sep', students: 1175, faculty: 720 },
  { label: 'Mid Sep', tick: '', students: 1265, faculty: 815 },
  { label: 'Oct', tick: 'Oct', students: 1420, faculty: 920 },
  { label: 'Mid Oct', tick: '', students: 1475, faculty: 970 },
  { label: 'Nov', tick: 'Nov', students: 1570, faculty: 1035 },
];

const SERIES_12M = [
  { label: 'Dec', tick: 'Dec', students: 220, faculty: 80 },
  { label: 'Feb', tick: 'Feb', students: 310, faculty: 115 },
  { label: 'Apr', tick: 'Apr', students: 410, faculty: 145 },
  { label: 'Jun', tick: 'Jun', students: 500, faculty: 180 },
  { label: 'Jul', tick: 'Jul', students: 775, faculty: 350 },
  { label: 'Aug', tick: 'Aug', students: 1080, faculty: 550 },
  { label: 'Sep', tick: 'Sep', students: 1175, faculty: 720 },
  { label: 'Oct', tick: 'Oct', students: 1420, faculty: 920 },
  { label: 'Nov', tick: 'Nov', students: 1570, faculty: 1035 },
];

const PlatformGrowthChart = ({ data }) => {
  const containerRef = useRef(null);
  const [chartWidth, setChartWidth] = useState(600);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [showStudents, setShowStudents] = useState(true);
  const [showFaculty, setShowFaculty] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;

    const updateWidth = () => {
      const next = Math.round(el.clientWidth);
      if (next > 0) setChartWidth(next);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const width = Math.max(chartWidth, 320);
  const height = width < 440 ? 158 : width < 520 ? 176 : 196;
  const padLeft = 50;
  const padRight = 18;
  const padTop = 14;
  const padBottom = 26;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxVal = useMemo(() => {
    const peak = Math.max(...data.map((d) => Math.max(d.students, d.faculty)), 1500);
    return peak <= 1650 ? 1650 : Math.ceil(peak / 500) * 500;
  }, [data]);

  const yTicks = useMemo(() => {
    if (maxVal <= 1650) return [0, 500, 1000, 1500];
    const step = Math.ceil(maxVal / 3 / 100) * 100;
    return [0, step, step * 2, step * 3];
  }, [maxVal]);

  const coords = useMemo(() => {
    const count = Math.max(data.length - 1, 1);
    return data.map((point, idx) => {
      const x = padLeft + (idx / count) * plotW;
      const yStudents = padTop + plotH - (point.students / maxVal) * plotH;
      const yFaculty = padTop + plotH - (point.faculty / maxVal) * plotH;
      return { ...point, x, yStudents, yFaculty };
    });
  }, [data, maxVal, plotH, plotW]);

  const studentsLinePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.yStudents.toFixed(1)}`)
    .join(' ');
  const facultyLinePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.yFaculty.toFixed(1)}`)
    .join(' ');

  const baselineY = padTop + plotH;
  const studentsAreaPath =
    coords.length > 0
      ? `${studentsLinePath} L ${coords[coords.length - 1].x.toFixed(1)} ${baselineY} L ${coords[0].x.toFixed(1)} ${baselineY} Z`
      : '';
  const facultyAreaPath =
    coords.length > 0
      ? `${facultyLinePath} L ${coords[coords.length - 1].x.toFixed(1)} ${baselineY} L ${coords[0].x.toFixed(1)} ${baselineY} Z`
      : '';

  const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : null;

  return (
    <div className="ra-chart-container" ref={containerRef}>
      <svg
        className="ra-chart-svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Platform Growth line chart comparing Students and Faculty over time"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        <defs>
          <linearGradient id="studentsAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d6efd" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#3b82f6" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id="facultyAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.24" />
            <stop offset="75%" stopColor="#fbbf24" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.01" />
          </linearGradient>
        </defs>


        {yTicks.map((tick) => {
          const y = padTop + plotH - (tick / maxVal) * plotH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={tick === 0 ? '#cbd5e1' : '#eef2f7'}
                strokeWidth={tick === 0 ? '1.3' : '1'}
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="12.5"
                fontWeight="600"
                fill="#0f172a"
              >
                {tick.toLocaleString()}
              </text>
            </g>
          );
        })}


        <line
          x1={padLeft}
          y1={padTop}
          x2={padLeft}
          y2={baselineY}
          stroke="#cbd5e1"
          strokeWidth="1.2"
        />


        {coords.map((pt, idx) => (
          <g key={`vgrid-${idx}`}>
            {idx > 0 && (
              <line
                x1={pt.x}
                y1={padTop}
                x2={pt.x}
                y2={baselineY}
                stroke={pt.tick ? '#eef2f7' : '#f4f7fb'}
                strokeWidth="1"
              />
            )}
            {pt.tick && (
              <text
                x={pt.x}
                y={baselineY + 21}
                textAnchor="middle"
                fontSize="12.5"
                fontWeight="600"
                fill="#090e1a"
              >
                {pt.tick}
              </text>
            )}
          </g>
        ))}


        {showStudents && <path d={studentsAreaPath} fill="url(#studentsAreaGrad)" />}
        {showFaculty && <path d={facultyAreaPath} fill="url(#facultyAreaGrad)" />}


        {activePoint && (
          <line
            x1={activePoint.x}
            y1={padTop}
            x2={activePoint.x}
            y2={baselineY}
            stroke="#94a3b8"
            strokeDasharray="3 3"
            strokeWidth="1.2"
          />
        )}


        {showStudents && (
          <path
            d={studentsLinePath}
            fill="none"
            stroke="#0b5ed7"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {showFaculty && (
          <path
            d={facultyLinePath}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}


        {coords.map((pt, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <g key={`pt-${idx}`} onMouseEnter={() => setHoveredIdx(idx)}>
              {showStudents && (
                <circle
                  className="ra-chart-point"
                  cx={pt.x}
                  cy={pt.yStudents}
                  r={isHovered ? 6.5 : 5.2}
                  fill="#0b5ed7"
                  stroke={isHovered ? '#ffffff' : 'none'}
                  strokeWidth={isHovered ? 2 : 0}
                />
              )}
              {showFaculty && (
                <circle
                  className="ra-chart-point"
                  cx={pt.x}
                  cy={pt.yFaculty}
                  r={isHovered ? 6 : 4.8}
                  fill="#f59e0b"
                  stroke={isHovered ? '#ffffff' : 'none'}
                  strokeWidth={isHovered ? 2 : 0}
                />
              )}

              <rect
                x={pt.x - plotW / (coords.length * 2)}
                y={padTop}
                width={plotW / coords.length}
                height={plotH}
                fill="transparent"
                style={{ cursor: 'pointer' }}
              />
            </g>
          );
        })}


        {activePoint && (
          <g
            transform={`translate(${
              activePoint.x > width - 165 ? activePoint.x - 134 : activePoint.x + 12
            }, ${Math.max(padTop, Math.min(activePoint.yStudents - 18, baselineY - 64))})`}
            style={{ pointerEvents: 'none' }}
          >
            <rect
              width="122"
              height="56"
              rx="8"
              fill="#0f172a"
              fillOpacity="0.94"
              stroke="#334155"
              strokeWidth="1"
            />
            <text x="10" y="17" fontSize="11" fontWeight="700" fill="#f8fafc">
              {activePoint.label}
            </text>
            <circle cx="14" cy="31" r="3.5" fill="#3b82f6" />
            <text x="23" y="34.5" fontSize="11" fill="#e2e8f0">
              Students: {activePoint.students.toLocaleString()}
            </text>
            <circle cx="14" cy="45" r="3.5" fill="#f59e0b" />
            <text x="23" y="48.5" fontSize="11" fill="#e2e8f0">
              Faculty: {activePoint.faculty.toLocaleString()}
            </text>
          </g>
        )}
      </svg>


      <div className="ra-chart-legend">
        <button
          type="button"
          className={`ra-legend-item ${showStudents ? '' : 'muted'}`}
          onClick={() => setShowStudents((v) => !v)}
          aria-pressed={showStudents}
        >
          <span className="ra-legend-marker students">
            <span className="ra-legend-line" />
            <span className="ra-legend-dot" />
          </span>
          <span>Students</span>
        </button>

        <button
          type="button"
          className={`ra-legend-item ${showFaculty ? '' : 'muted'}`}
          onClick={() => setShowFaculty((v) => !v)}
          aria-pressed={showFaculty}
        >
          <span className="ra-legend-marker faculty">
            <span className="ra-legend-line" />
            <span className="ra-legend-dot" />
          </span>
          <span>Faculty</span>
        </button>
      </div>
    </div>
  );
};

export default function ReportsAnalysis() {

  const [dateRange, setDateRange] = useState('6m');
  const [selectedInstitute, setSelectedInstitute] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [showAllInstitutes, setShowAllInstitutes] = useState(false);
  const [reportNotice, setReportNotice] = useState('');

  const filteredInstitutes = useMemo(() => {
    return INSTITUTES_DATA.filter((inst) => {
      const matchesSelect = selectedInstitute === 'all' || inst.id === selectedInstitute;
      return matchesSelect;
    }).map((inst) => {
      const factor = inst.departmentShare[selectedDepartment] ?? 1;
      return {
        ...inst,
        displayStudents: Math.round(inst.students * factor),
        displayFaculty: Math.round(inst.faculty * factor),
        displayAssessments: Math.round(inst.assessments * factor),
      };
    });
  }, [selectedInstitute, selectedDepartment]);

  const kpis = useMemo(() => {
    const totalInstitutes = filteredInstitutes.length;
    const totalStudents = filteredInstitutes.reduce((sum, i) => sum + i.displayStudents, 0);
    const totalFaculty = filteredInstitutes.reduce((sum, i) => sum + i.displayFaculty, 0);
    const totalAssessments = filteredInstitutes.reduce((sum, i) => sum + i.displayAssessments, 0);
    return { totalInstitutes, totalStudents, totalFaculty, totalAssessments };
  }, [filteredInstitutes]);

  const chartData = useMemo(() => {
    const base =
      dateRange === '3m' ? SERIES_3M : dateRange === '12m' ? SERIES_12M : BASE_SERIES_6M;

    const totalBaseStudents = 1250;
    const instRatio =
      selectedInstitute === 'all'
        ? 1
        : (INSTITUTES_DATA.find((i) => i.id === selectedInstitute)?.students ?? 1250) /
          totalBaseStudents;
    const deptRatio =
      selectedDepartment === 'all'
        ? 1
        : selectedDepartment === 'cs'
          ? 0.42
          : selectedDepartment === 'ece'
            ? 0.31
            : 0.27;

    const scale = instRatio * deptRatio;
    if (scale === 1) return base;

    return base.map((pt) => ({
      ...pt,
      students: Math.round(pt.students * scale),
      faculty: Math.round(pt.faculty * scale),
    }));
  }, [dateRange, selectedInstitute, selectedDepartment]);

  const handleGenerateReport = () => {
    const rangeLabel =
      dateRange === '3m' ? 'Last 3 Months' : dateRange === '12m' ? 'Last 12 Months' : 'Last 6 Months';
    const instLabel =
      selectedInstitute === 'all'
        ? 'All Institutes'
        : INSTITUTES_DATA.find((i) => i.id === selectedInstitute)?.name || 'Selected Institute';
    const deptLabel =
      selectedDepartment === 'all'
        ? 'All Departments'
        : selectedDepartment === 'cs'
          ? 'Computer Science'
          : selectedDepartment === 'ece'
            ? 'Electronics'
            : 'Mechanical';

    setReportNotice(
      `Report generated for ${rangeLabel} • ${instLabel} • ${deptLabel} (${kpis.totalStudents.toLocaleString()} students, ${kpis.totalAssessments.toLocaleString()} assessments).`
    );
  };

  const visibleInstitutes = showAllInstitutes
    ? filteredInstitutes
    : filteredInstitutes.slice(0, 3);

  return (
    <div className='report'>
    <div className="ra-shell" style={{ display: "block", width: "100%", minWidth: 0 }}>
      <div className="ra-main" style={{ width: "100%", marginLeft: 0 }}>



        <main className="ra-content">

          <section className="ra-hero-banner" aria-label="Reports & Analytics Overview">
            <svg className="ra-hero-bg-waves" viewBox="0 0 1200 140" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M540 140C680 60 830 20 1020 0H1200V140H540Z"
                fill="rgba(255,255,255,0.06)"
              />
              <path
                d="M720 140C840 75 970 40 1200 22V140H720Z"
                fill="rgba(147,197,253,0.09)"
              />
            </svg>

            <div className="ra-hero-left">
              <HeroLeftBarsSvg />
              <div className="ra-hero-copy">
                <h1 className="ra-hero-title">Reports &amp; Analytics</h1>
                <p className="ra-hero-subtitle">
                  Get detailed insights into platform usage and performance
                </p>
              </div>
            </div>

            <HeroRightIllustrationSvg />
          </section>


          <section className="ra-filter-row" aria-label="Report Filters">
            <div className="ra-select-wrap">
              <select
                className="ra-select"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                aria-label="Select time range"
              >
                <option value="6m">Last 6 Months</option>
                <option value="3m">Last 3 Months</option>
                <option value="12m">Last 12 Months</option>
              </select>
              <span className="ra-select-chevron">
                <ChevronDownIcon size={16} />
              </span>
            </div>

            <div className="ra-select-wrap">
              <select
                className="ra-select"
                value={selectedInstitute}
                onChange={(e) => setSelectedInstitute(e.target.value)}
                aria-label="Select institute"
              >
                <option value="all">All Institutes</option>
                {INSTITUTES_DATA.map((inst) => (
                  <option key={inst.id} value={inst.id}>
                    {inst.name}
                  </option>
                ))}
              </select>
              <span className="ra-select-chevron">
                <ChevronDownIcon size={16} />
              </span>
            </div>

            <div className="ra-select-wrap">
              <select
                className="ra-select"
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                aria-label="Select department"
              >
                <option value="all">All Departments</option>
                <option value="cs">Computer Science</option>
                <option value="ece">Electronics</option>
                <option value="mech">Mechanical</option>
              </select>
              <span className="ra-select-chevron">
                <ChevronDownIcon size={16} />
              </span>
            </div>

            <button
              type="button"
              className="ra-generate-btn"
              onClick={handleGenerateReport}
            >
              <SearchIcon size={16} />
              <span>Generate Report</span>
            </button>
          </section>

          {reportNotice && (
            <div className="ra-toast" role="status">
              <span>{reportNotice}</span>
              <button
                type="button"
                className="ra-toast-close"
                onClick={() => setReportNotice('')}
                aria-label="Dismiss report notification"
              >
                ×
              </button>
            </div>
          )}


          <section className="ra-kpi-grid" aria-label="Key Performance Metrics">
            <article className="ra-kpi-card">
              <div className="ra-kpi-icon-circle blue">
                <KpiInstituteSvg />
              </div>
              <div className="ra-kpi-info">
                <span className="ra-kpi-label">Total Institutes</span>
                <span className="ra-kpi-value">{kpis.totalInstitutes}</span>
              </div>
            </article>

            <article className="ra-kpi-card">
              <div className="ra-kpi-icon-circle amber">
                <KpiStudentsSvg />
              </div>
              <div className="ra-kpi-info">
                <span className="ra-kpi-label">Total Students</span>
                <span className="ra-kpi-value">{kpis.totalStudents.toLocaleString()}</span>
              </div>
            </article>

            <article className="ra-kpi-card">
              <div className="ra-kpi-icon-circle purple">
                <KpiFacultySvg />
              </div>
              <div className="ra-kpi-info">
                <span className="ra-kpi-label">Total Faculty</span>
                <span className="ra-kpi-value">{kpis.totalFaculty.toLocaleString()}</span>
              </div>
            </article>

            <article className="ra-kpi-card">
              <div className="ra-kpi-icon-circle teal">
                <KpiAssessmentsSvg />
              </div>
              <div className="ra-kpi-info">
                <span className="ra-kpi-label">Total Assessments</span>
                <span className="ra-kpi-value">{kpis.totalAssessments.toLocaleString()}</span>
              </div>
            </article>
          </section>


          <section className="ra-panels-grid">
            <article className="ra-card">
              <div className="ra-card-header">
                <div className="ra-card-title-wrap">
                  <span className="ra-card-accent" />
                  <h2 className="ra-card-title">Platform Growth</h2>
                </div>
              </div>

              <PlatformGrowthChart data={chartData} />
            </article>

            <article className="ra-card">
              <div className="ra-card-header">
                <div className="ra-card-title-wrap">
                  <span className="ra-card-accent" />
                  <h2 className="ra-card-title">Top Institutes</h2>
                </div>
                <button
                  type="button"
                  className="ra-view-all-btn"
                  onClick={() => setShowAllInstitutes((prev) => !prev)}
                >
                  <span>{showAllInstitutes ? 'Show Top' : 'View All'}</span>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12H19" />
                    <path d="M13 6L19 12L13 18" />
                  </svg>
                </button>
              </div>

              <div className="ra-institutes-list">
                {visibleInstitutes.length === 0 ? (
                  <div className="ra-empty-state">
                    No institutes match your current filters.
                  </div>
                ) : (
                  visibleInstitutes.map((inst) => (
                    <div key={inst.id} className="ra-institute-row">
                      <div className="ra-institute-left">
                        <div className="ra-institute-badge">
                          <InstituteBadgeSvg />
                        </div>
                        <div className="ra-institute-meta">
                          <span className="ra-institute-name">{inst.name}</span>
                          <span className="ra-institute-students">
                            {inst.displayStudents.toLocaleString()} Students
                          </span>
                        </div>
                      </div>

                      <div className="ra-institute-right">
                        <span className="ra-institute-rank">{inst.rank}</span>
                        <div
                          className="ra-progress-track"
                          style={{ '--ra-track-width': `${inst.trackWidth}px` }}
                          aria-label={`${inst.completion}% complete`}
                        >
                          <div
                            className="ra-progress-fill"
                            style={{
                              width: `${inst.completion}%`,
                              background: inst.barColor,
                            }}
                          />
                        </div>
                        <span className="ra-institute-pct">{inst.completion}% Complete</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </article>
          </section>
        </main>
      </div>
    </div>
    </div>
  );
}
