import { useEffect, useMemo, useRef, useState } from 'react'
import './Pending Registration.css'

const STORAGE_KEY = 'talentos_pending_registrations_v1'
const BASE_TOTAL_STUDENTS = 1250
const BASE_MONTHLY_PROCESSED = 30
const PAGE_SIZE = 5
const REFERENCE_DATE = new Date('2026-11-26T23:59:59')

const INITIAL_REGISTRATIONS = [
  {
    id: 'REG-2026-1001',
    name: 'Arun Sharma',
    initials: 'AS',
    email: 'arun.sharma@gmail.com',
    phone: '+91 98451 22310',
    institute: 'ABC Engineering College',
    department: 'Computer Science',
    course: 'B.Tech (CSE)',
    registrationDate: '26 Nov 2026, 10:24 AM',
    isoDate: '2026-11-26T10:24:00',
    status: 'Pending',
    previousScore: '92.4% (XII)',
    guardian: 'Suresh Sharma',
    city: 'Bengaluru',
  },
  {
    id: 'REG-2026-1002',
    name: 'Priya Singh',
    initials: 'PS',
    email: 'priya.singh@gmail.com',
    phone: '+91 97400 88214',
    institute: 'ABC Engineering College',
    department: 'Data Science',
    course: 'B.Sc (DS)',
    registrationDate: '26 Nov 2026, 09:50 AM',
    isoDate: '2026-11-26T09:50:00',
    status: 'Pending',
    previousScore: '90.8% (XII)',
    guardian: 'Rajesh Singh',
    city: 'Pune',
  },
  {
    id: 'REG-2026-1003',
    name: 'Rahul Kumar',
    initials: 'RK',
    email: 'rahul.kumar@gmail.com',
    phone: '+91 99012 45129',
    institute: 'ABC Engineering College',
    department: 'AI & ML',
    course: 'B.Tech (AI)',
    registrationDate: '25 Nov 2026, 04:15 PM',
    isoDate: '2026-11-25T16:15:00',
    status: 'Pending',
    previousScore: '94.1% (XII)',
    guardian: 'Mahesh Kumar',
    city: 'Hyderabad',
  },
  {
    id: 'REG-2026-1004',
    name: 'Divya Patel',
    initials: 'DP',
    email: 'divya.patel@gmail.com',
    phone: '+91 98223 11408',
    institute: 'ABC Engineering College',
    department: 'Computer Science',
    course: 'B.Tech (CSE)',
    registrationDate: '25 Nov 2026, 02:30 PM',
    isoDate: '2026-11-25T14:30:00',
    status: 'Pending',
    previousScore: '91.2% (XII)',
    guardian: 'Kiran Patel',
    city: 'Ahmedabad',
  },
  {
    id: 'REG-2026-1005',
    name: 'Mohit Sharma',
    initials: 'MS',
    email: 'mohit.sharma@gmail.com',
    phone: '+91 98117 60342',
    institute: 'ABC Engineering College',
    department: 'Information Technology',
    course: 'B.Tech (IT)',
    registrationDate: '24 Nov 2026, 11:20 AM',
    isoDate: '2026-11-24T11:20:00',
    status: 'Pending',
    previousScore: '89.5% (XII)',
    guardian: 'Deepak Sharma',
    city: 'Jaipur',
  },
  {
    id: 'REG-2026-1006',
    name: 'Ananya Krishnan',
    initials: 'AK',
    email: 'ananya.krishnan@gmail.com',
    phone: '+91 94440 31890',
    institute: 'ABC Engineering College',
    department: 'Computer Science',
    course: 'B.Tech (CSE)',
    registrationDate: '23 Nov 2026, 03:45 PM',
    isoDate: '2026-11-23T15:45:00',
    status: 'Pending',
    previousScore: '95.0% (XII)',
    guardian: 'Venkat Krishnan',
    city: 'Chennai',
  },
  {
    id: 'REG-2026-1007',
    name: 'Vikram Reddy',
    initials: 'VR',
    email: 'vikram.reddy@gmail.com',
    phone: '+91 98852 77103',
    institute: 'ABC Engineering College',
    department: 'AI & ML',
    course: 'B.Tech (AI)',
    registrationDate: '22 Nov 2026, 11:10 AM',
    isoDate: '2026-11-22T11:10:00',
    status: 'Pending',
    previousScore: '90.2% (XII)',
    guardian: 'Prakash Reddy',
    city: 'Visakhapatnam',
  },
  {
    id: 'REG-2026-1008',
    name: 'Sneha Nair',
    initials: 'SN',
    email: 'sneha.nair@gmail.com',
    phone: '+91 94471 50922',
    institute: 'ABC Engineering College',
    department: 'Data Science',
    course: 'B.Sc (DS)',
    registrationDate: '21 Nov 2026, 01:05 PM',
    isoDate: '2026-11-21T13:05:00',
    status: 'Pending',
    previousScore: '93.6% (XII)',
    guardian: 'Gopakumar Nair',
    city: 'Kochi',
  },
  {
    id: 'REG-2026-1009',
    name: 'Karthik Menon',
    initials: 'KM',
    email: 'karthik.menon@gmail.com',
    phone: '+91 96112 88410',
    institute: 'ABC Engineering College',
    department: 'Information Technology',
    course: 'B.Tech (IT)',
    registrationDate: '19 Nov 2026, 05:30 PM',
    isoDate: '2026-11-19T17:30:00',
    status: 'Pending',
    previousScore: '88.7% (XII)',
    guardian: 'Ramesh Menon',
    city: 'Coimbatore',
  },
  {
    id: 'REG-2026-1010',
    name: 'Pooja Gupta',
    initials: 'PG',
    email: 'pooja.gupta@gmail.com',
    phone: '+91 98390 12045',
    institute: 'ABC Engineering College',
    department: 'Computer Science',
    course: 'B.Tech (CSE)',
    registrationDate: '17 Nov 2026, 10:15 AM',
    isoDate: '2026-11-17T10:15:00',
    status: 'Pending',
    previousScore: '91.9% (XII)',
    guardian: 'Anil Gupta',
    city: 'Lucknow',
  },
  {
    id: 'REG-2026-1011',
    name: 'Rohan Verma',
    initials: 'RV',
    email: 'rohan.verma@gmail.com',
    phone: '+91 98712 34098',
    institute: 'ABC Engineering College',
    department: 'AI & ML',
    course: 'B.Tech (AI)',
    registrationDate: '14 Nov 2026, 04:00 PM',
    isoDate: '2026-11-14T16:00:00',
    status: 'Pending',
    previousScore: '89.1% (XII)',
    guardian: 'Sanjay Verma',
    city: 'Noida',
  },
  {
    id: 'REG-2026-1012',
    name: 'Meera Joshi',
    initials: 'MJ',
    email: 'meera.joshi@gmail.com',
    phone: '+91 97654 21890',
    institute: 'ABC Engineering College',
    department: 'Data Science',
    course: 'B.Sc (DS)',
    registrationDate: '10 Nov 2026, 09:40 AM',
    isoDate: '2026-11-10T09:40:00',
    status: 'Pending',
    previousScore: '92.0% (XII)',
    guardian: 'Harish Joshi',
    city: 'Nagpur',
  },
]

function loadStoredRegistrations() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return INITIAL_REGISTRATIONS
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed
    }
  } catch {
    return INITIAL_REGISTRATIONS
  }
  return INITIAL_REGISTRATIONS
}

function getDaysDifference(isoDate) {
  const itemDate = new Date(isoDate)
  const diffMs = REFERENCE_DATE.getTime() - itemDate.getTime()
  return diffMs / (1000 * 60 * 60 * 24)
}

function formatCsvValue(value) {
  const text = String(value ?? '')
  return `"${text.replace(/"/g, '""')}"`
}

function filterRegistrationsList(registrations, statusTab, filters, globalQuery) {
  const query = globalQuery.trim().toLowerCase()

  return registrations.filter((item) => {
    if (statusTab !== 'All' && item.status !== statusTab) return false

    if (
      filters.institute !== 'All Institutes' &&
      item.institute !== filters.institute
    ) {
      return false
    }

    if (
      filters.department !== 'All Departments' &&
      item.department !== filters.department
    ) {
      return false
    }

    if (filters.course !== 'All Courses' && item.course !== filters.course) {
      return false
    }

    const daysAgo = getDaysDifference(item.isoDate)
    if (filters.dateRange === 'Today' && daysAgo > 1) return false
    if (filters.dateRange === 'Last 7 Days' && daysAgo > 7) return false
    if (filters.dateRange === 'Last 30 Days' && daysAgo > 30) return false

    if (query) {
      const haystack =
        `${item.name} ${item.email} ${item.department} ${item.course} ${item.id}`.toLowerCase()
      if (!haystack.includes(query)) return false
    }

    return true
  })
}

export default function PendingRegistration() {
  const [registrations, setRegistrations] = useState(loadStoredRegistrations)

  const [globalQuery, setGlobalQuery] = useState('')
  const [draftInstitute, setDraftInstitute] = useState('ABC Engineering College')
  const [draftDepartment, setDraftDepartment] = useState('All Departments')
  const [draftCourse, setDraftCourse] = useState('All Courses')
  const [draftDateRange, setDraftDateRange] = useState('Last 30 Days')

  const [appliedFilters, setAppliedFilters] = useState({
    institute: 'ABC Engineering College',
    department: 'All Departments',
    course: 'All Courses',
    dateRange: 'Last 30 Days',
  })
  const [statusTab, setStatusTab] = useState('Pending')
  const [currentPage, setCurrentPage] = useState(1)

  const [selectedStudent, setSelectedStudent] = useState(null)
  const [decisionModal, setDecisionModal] = useState(null)
  const [decisionNote, setDecisionNote] = useState('')
  const [infoModal, setInfoModal] = useState(null)
  const [toast, setToast] = useState(null)

  const toastTimerRef = useRef(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations))
    } catch {
      return
    }
  }, [registrations])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedStudent(null)
        setDecisionModal(null)
        setInfoModal(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const showToast = (message, undoData = null) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ message, undoData })
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
    }, 5000)
  }

  const institutes = useMemo(() => {
    const unique = Array.from(new Set(registrations.map((r) => r.institute)))
    return ['All Institutes', ...unique]
  }, [registrations])

  const departments = useMemo(() => {
    const scoped =
      draftInstitute === 'All Institutes'
        ? registrations
        : registrations.filter((r) => r.institute === draftInstitute)
    const unique = Array.from(new Set(scoped.map((r) => r.department)))
    return ['All Departments', ...unique]
  }, [registrations, draftInstitute])

  const courses = useMemo(() => {
    const scoped = registrations.filter((r) => {
      if (draftInstitute !== 'All Institutes' && r.institute !== draftInstitute) {
        return false
      }
      if (
        draftDepartment !== 'All Departments' &&
        r.department !== draftDepartment
      ) {
        return false
      }
      return true
    })
    const unique = Array.from(new Set(scoped.map((r) => r.course)))
    return ['All Courses', ...unique]
  }, [registrations, draftInstitute, draftDepartment])

  const hasPendingFilterChanges =
    draftInstitute !== appliedFilters.institute ||
    draftDepartment !== appliedFilters.department ||
    draftCourse !== appliedFilters.course ||
    draftDateRange !== appliedFilters.dateRange

  const hasActiveNarrowing =
    appliedFilters.department !== 'All Departments' ||
    appliedFilters.course !== 'All Courses' ||
    appliedFilters.dateRange === 'Today' ||
    appliedFilters.dateRange === 'Last 7 Days' ||
    (appliedFilters.institute !== 'ABC Engineering College' &&
      appliedFilters.institute !== 'All Institutes') ||
    globalQuery.trim() !== ''

  const tableSectionRef = useRef(null)

  const stats = useMemo(() => {
    const pendingCount = registrations.filter((r) => r.status === 'Pending').length
    const approvedCount = registrations.filter((r) => r.status === 'Approved').length
    const rejectedCount = registrations.filter((r) => r.status === 'Rejected').length
    const instituteCount = new Set(registrations.map((r) => r.institute)).size
    const thisMonthCount =
      BASE_MONTHLY_PROCESSED +
      registrations.filter((r) => getDaysDifference(r.isoDate) <= 30).length

    return {
      pendingCount,
      approvedCount,
      rejectedCount,
      totalStudents: BASE_TOTAL_STUDENTS + approvedCount,
      instituteCount,
      thisMonthCount,
    }
  }, [registrations])

  const filteredRegistrations = useMemo(
    () =>
      filterRegistrationsList(
        registrations,
        statusTab,
        appliedFilters,
        globalQuery
      ),
    [registrations, statusTab, appliedFilters, globalQuery]
  )

  const totalItems = filteredRegistrations.length
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * PAGE_SIZE
  const paginatedRows = filteredRegistrations.slice(
    startIndex,
    startIndex + PAGE_SIZE
  )

  const showingFrom = totalItems === 0 ? 0 : startIndex + 1
  const showingTo = Math.min(startIndex + PAGE_SIZE, totalItems)

  const handleSelectInstitute = (value) => {
    setDraftInstitute(value)
    setDraftDepartment('All Departments')
    setDraftCourse('All Courses')
  }

  const handleSelectDepartment = (value) => {
    setDraftDepartment(value)
    const validCourses = registrations
      .filter((r) => {
        if (draftInstitute !== 'All Institutes' && r.institute !== draftInstitute) {
          return false
        }
        if (value !== 'All Departments' && r.department !== value) {
          return false
        }
        return true
      })
      .map((r) => r.course)

    if (draftCourse !== 'All Courses' && !validCourses.includes(draftCourse)) {
      setDraftCourse('All Courses')
    }
  }

  const handleSelectCourse = (value) => {
    setDraftCourse(value)
  }

  const handleSelectDateRange = (value) => {
    setDraftDateRange(value)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const nextFilters = {
      institute: draftInstitute,
      department: draftDepartment,
      course: draftCourse,
      dateRange: draftDateRange,
    }
    setAppliedFilters(nextFilters)
    setCurrentPage(1)

    const matchCount = filterRegistrationsList(
      registrations,
      statusTab,
      nextFilters,
      globalQuery
    ).length
    showToast(
      matchCount === 0
        ? 'No registrations match the selected filters.'
        : `Found ${matchCount} matching registration${matchCount === 1 ? '' : 's'}.`
    )
    tableSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  const handleResetFilters = () => {
    setGlobalQuery('')
    setDraftInstitute('All Institutes')
    setDraftDepartment('All Departments')
    setDraftCourse('All Courses')
    setDraftDateRange('All Time')
    setAppliedFilters({
      institute: 'All Institutes',
      department: 'All Departments',
      course: 'All Courses',
      dateRange: 'All Time',
    })
    setStatusTab('Pending')
    setCurrentPage(1)
    showToast('All search filters cleared.')
  }

  const updateStudentStatus = (student, nextStatus, note = '') => {
    const previousStatus = student.status
    const previousReason = student.rejectionReason || ''
    const previousApprovalNote = student.approvalNote || ''

    setRegistrations((prev) =>
      prev.map((row) =>
        row.id === student.id
          ? {
              ...row,
              status: nextStatus,
              rejectionReason: nextStatus === 'Rejected' ? note : undefined,
              approvalNote:
                nextStatus === 'Approved' && note ? note : undefined,
            }
          : row
      )
    )

    if (selectedStudent?.id === student.id) {
      setSelectedStudent((prev) =>
        prev
          ? {
              ...prev,
              status: nextStatus,
              rejectionReason: nextStatus === 'Rejected' ? note : undefined,
              approvalNote:
                nextStatus === 'Approved' && note ? note : undefined,
            }
          : null
      )
    }

    const actionWord =
      nextStatus === 'Approved'
        ? 'approved'
        : nextStatus === 'Rejected'
          ? 'rejected'
          : 'restored to Pending'

    showToast(`${student.name} has been ${actionWord}.`, {
      id: student.id,
      previousStatus,
      previousReason,
      previousApprovalNote,
    })
  }

  const handleUndo = () => {
    if (!toast?.undoData) return
    const { id, previousStatus, previousReason, previousApprovalNote } =
      toast.undoData
    setRegistrations((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              status: previousStatus,
              rejectionReason: previousReason || undefined,
              approvalNote: previousApprovalNote || undefined,
            }
          : row
      )
    )
    setToast(null)
  }

  const openDecisionModal = (type, student) => {
    setSelectedStudent(null)
    setDecisionModal({ type, student })
    setDecisionNote('')
  }

  const handleConfirmDecision = (e) => {
    e.preventDefault()
    if (!decisionModal) return

    const { type, student } = decisionModal
    if (type === 'approve') {
      updateStudentStatus(student, 'Approved', decisionNote.trim())
    } else {
      updateStudentStatus(
        student,
        'Rejected',
        decisionNote.trim() || 'Application declined by Institute Admin'
      )
    }
    setDecisionModal(null)
    setDecisionNote('')
  }

  const handleExportCsv = () => {
    const headers = [
      'Application ID',
      'Student Name',
      'Email',
      'Institute',
      'Department',
      'Course',
      'Registration Date',
      'Status',
    ]
    const lines = [
      headers.map(formatCsvValue).join(','),
      ...filteredRegistrations.map((row) =>
        [
          row.id,
          row.name,
          row.email,
          row.institute,
          row.department,
          row.course,
          row.registrationDate,
          row.status,
        ]
          .map(formatCsvValue)
          .join(',')
      ),
    ]

    const blob = new Blob([lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `pending-registrations-${statusTab.toLowerCase()}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    showToast(`Exported ${filteredRegistrations.length} registration record(s) to CSV.`)
  }

  const tableHeadingLabel =
    statusTab === 'Pending'
      ? `Pending Student Registrations (${totalItems})`
      : statusTab === 'All'
        ? `All Student Registrations (${totalItems})`
        : `${statusTab} Student Registrations (${totalItems})`

  return (
    <div className="pending">
      <div className="tos-page-content">
        <div className="tos-main">


        <main className="tos-content">
          <>
              <section className="tos-hero-banner">
                <svg
                  className="tos-hero-wave-bg"
                  viewBox="0 0 1100 110"
                  preserveAspectRatio="xMaxYMid slice"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="tosBannerWave1" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#C7DBFD" stopOpacity="0.15" />
                      <stop offset="60%" stopColor="#BDD4FC" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#B4CEFC" stopOpacity="0.58" />
                    </linearGradient>
                    <linearGradient id="tosBannerWave2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="140" cy="18" rx="220" ry="70" fill="url(#tosBannerWave2)" />
                  <path
                    d="M620,110 C715,82 775,28 945,0 L1100,0 L1100,110 Z"
                    fill="url(#tosBannerWave1)"
                  />
                  <path
                    d="M725,110 C820,88 890,42 1030,0 L1100,0 L1100,110 Z"
                    fill="#B7D0FB"
                    fillOpacity="0.34"
                  />
                </svg>

                <div className="tos-hero-left">
                  <div className="tos-hero-icon" aria-hidden="true">
                    <svg width="84" height="70" viewBox="0 0 76 62" fill="none">
                      <defs>
                        <linearGradient id="tosHeroUserGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#1D63F5" />
                          <stop offset="100%" stopColor="#0E47DB" />
                        </linearGradient>
                        <linearGradient id="tosHeroClock" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FBBF24" />
                          <stop offset="100%" stopColor="#F59E0B" />
                        </linearGradient>

                        <mask id="tosSideFiguresMask">
                          <rect x="0" y="0" width="76" height="62" fill="#FFFFFF" />
                          <circle cx="32" cy="15.5" r="10.4" fill="#000000" />
                          <path
                            d="M13.6 44.2C13.6 32.2 21.1 24.6 32 24.6C42.9 24.6 50.4 32.2 50.4 44.2V48.5H13.6V44.2Z"
                            fill="#000000"
                          />
                          <circle cx="54" cy="44.5" r="14.4" fill="#000000" />
                        </mask>

                        <mask id="tosCenterFigureMask">
                          <rect x="0" y="0" width="76" height="62" fill="#FFFFFF" />
                          <circle cx="54" cy="44.5" r="14.4" fill="#000000" />
                        </mask>
                      </defs>

                      <g mask="url(#tosSideFiguresMask)" fill="url(#tosHeroUserGrad)">
                        <circle cx="15.5" cy="18.8" r="5.6" />
                        <path d="M6.5 44.2C6.5 34.2 10.9 27.6 17.4 27.6C22.4 27.6 26.2 31.8 26.5 44.2V44.7C26.5 45.4 25.9 46 25.2 46H7.8C7.1 46 6.5 45.4 6.5 44.7V44.2Z" />

                        <circle cx="48.5" cy="18.8" r="5.6" />
                        <path d="M37.5 44.2C37.8 31.8 41.6 27.6 46.6 27.6C53.1 27.6 57.5 34.2 57.5 44.2V44.7C57.5 45.4 56.9 46 56.2 46H38.8C38.1 46 37.5 45.4 37.5 44.7V44.2Z" />
                      </g>

                      <g mask="url(#tosCenterFigureMask)" fill="url(#tosHeroUserGrad)">
                        <circle cx="32" cy="15.5" r="8" />
                        <path d="M16 44C16 33.4 22.4 27 32 27C41.6 27 48 33.4 48 44V44.5C48 45.3 47.3 46 46.5 46H17.5C16.7 46 16 45.3 16 44.5V44Z" />
                      </g>

                      <circle cx="54" cy="44.5" r="12" fill="url(#tosHeroClock)" />
                      <path
                        d="M54 38.2V44.5L57.8 48.2"
                        stroke="#FFFFFF"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <h1 className="tos-hero-title">Pending Registrations</h1>
                    <p className="tos-hero-subtitle">
                      Review and approve student registration requests
                    </p>
                  </div>
                </div>

                <div className="tos-hero-art" aria-hidden="true">
                  <svg width="176" height="98" viewBox="0 0 164 92" fill="none">
                    <defs>
                      <linearGradient id="tosDocSheetMain" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                        <stop offset="100%" stopColor="#ECF3FF" stopOpacity="0.9" />
                      </linearGradient>
                      <linearGradient id="tosDocSheetBack" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#DCE8FE" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#B8D0FB" stopOpacity="0.72" />
                      </linearGradient>
                      <linearGradient id="tosDocCheckGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1BAE52" />
                        <stop offset="100%" stopColor="#138E40" />
                      </linearGradient>
                      <filter id="tosCheckShadow" x="96" y="38" width="56" height="56" filterUnits="userSpaceOnUse">
                        <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#15803D" floodOpacity="0.28" />
                      </filter>
                      <filter id="tosDocShadow" x="52" y="2" width="84" height="90" filterUnits="userSpaceOnUse">
                        <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#1E3A8A" floodOpacity="0.08" />
                      </filter>
                    </defs>

                    <g transform="rotate(-17 44 62)">
                      <rect
                        x="26"
                        y="32"
                        width="46"
                        height="58"
                        rx="6"
                        fill="url(#tosDocSheetBack)"
                        stroke="#A8C3F5"
                        strokeWidth="1.6"
                      />
                      <rect x="26" y="32" width="6" height="58" rx="3" fill="#9BB9F2" fillOpacity="0.6" />
                      <rect x="37" y="45" width="24" height="4" rx="2" fill="#9FBDF3" fillOpacity="0.55" />
                      <rect x="37" y="54" width="19" height="4" rx="2" fill="#9FBDF3" fillOpacity="0.45" />
                    </g>

                    <g filter="url(#tosDocShadow)">
                      <path
                        d="M62 15C62 10.6 65.6 7 70 7H109L126 24V76C126 80.4 122.4 84 118 84H70C65.6 84 62 80.4 62 76V15Z"
                        fill="url(#tosDocSheetMain)"
                        stroke="#B3CBF7"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M109 7V19C109 21.8 111.2 24 114 24H126L109 7Z"
                        fill="#D4E3FC"
                        stroke="#B3CBF7"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                      <rect x="74" y="24" width="23" height="5.5" rx="2.75" fill="#B7CCF4" />
                      <rect x="74" y="36" width="38" height="4.8" rx="2.4" fill="#C4D7F8" />
                      <rect x="74" y="46.5" width="31" height="4.8" rx="2.4" fill="#C4D7F8" />
                      <rect x="74" y="57" width="24" height="4.8" rx="2.4" fill="#C4D7F8" />
                    </g>

                    <g filter="url(#tosCheckShadow)">
                      <circle cx="124" cy="61" r="18" fill="url(#tosDocCheckGreen)" />
                      <path
                        d="M116.2 61.3L121.4 66.5L132 55.8"
                        stroke="#FFFFFF"
                        strokeWidth="3.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                  </svg>
                </div>
              </section>

              <section className="tos-kpi-grid" aria-label="Registration summary statistics">
                <div className="tos-kpi-card">
                  <div className="tos-kpi-icon-box is-blue" aria-hidden="true">
                    <svg width="40" height="32" viewBox="0 0 64 50" fill="none">
                      <defs>
                        <linearGradient id="tosKpiBlueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#2666F6" />
                          <stop offset="100%" stopColor="#0E47DB" />
                        </linearGradient>
                        <mask id="tosKpiSideMask">
                          <rect x="0" y="0" width="64" height="50" fill="#FFFFFF" />
                          <circle cx="32" cy="14.5" r="10.2" fill="#000000" />
                          <path
                            d="M14.2 42.5C14.2 31.2 21.4 24.2 32 24.2C42.6 24.2 49.8 31.2 49.8 42.5V46H14.2V42.5Z"
                            fill="#000000"
                          />
                        </mask>
                      </defs>
                      <g mask="url(#tosKpiSideMask)" fill="url(#tosKpiBlueGrad)">
                        <circle cx="15.5" cy="18" r="5.4" />
                        <path d="M6.5 42.5C6.5 33 10.9 26.8 17.4 26.8C22.4 26.8 26 30.8 26.4 42.5V43C26.4 43.7 25.8 44.2 25.1 44.2H7.8C7.1 44.2 6.5 43.7 6.5 43V42.5Z" />
                        <circle cx="48.5" cy="18" r="5.4" />
                        <path d="M37.6 42.5C38 30.8 41.6 26.8 46.6 26.8C53.1 26.8 57.5 33 57.5 42.5V43C57.5 43.7 56.9 44.2 56.2 44.2H38.9C38.2 44.2 37.6 43.7 37.6 43V42.5Z" />
                      </g>
                      <g fill="url(#tosKpiBlueGrad)">
                        <circle cx="32" cy="14.5" r="7.8" />
                        <path d="M16.5 42.3C16.5 32.3 22.8 26.4 32 26.4C41.2 26.4 47.5 32.3 47.5 42.3V42.8C47.5 43.6 46.8 44.2 46 44.2H18C17.2 44.2 16.5 43.6 16.5 42.8V42.3Z" />
                      </g>
                    </svg>
                  </div>
                  <div className="tos-kpi-info">
                    <div className="tos-kpi-value">{stats.pendingCount}</div>
                    <div className="tos-kpi-label">Pending Registrations</div>
                  </div>
                </div>

                <div className="tos-kpi-card">
                  <div className="tos-kpi-icon-box is-green" aria-hidden="true">
                    <svg width="34" height="34" viewBox="0 0 28 28" fill="none">
                      <defs>
                        <linearGradient id="tosKpiGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#1CAE50" />
                          <stop offset="100%" stopColor="#128A3C" />
                        </linearGradient>
                      </defs>
                      <circle cx="14" cy="14" r="12" fill="url(#tosKpiGreenGrad)" />
                      <path
                        d="M9 14.3L12.3 17.6L19.2 10.6"
                        stroke="#FFFFFF"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="tos-kpi-info">
                    <div className="tos-kpi-value">
                      {stats.totalStudents.toLocaleString('en-US')}
                    </div>
                    <div className="tos-kpi-label">Total Students</div>
                  </div>
                </div>

                <div className="tos-kpi-card">
                  <div className="tos-kpi-icon-box is-purple" aria-hidden="true">
                    <svg width="33" height="33" viewBox="0 0 26 26" fill="none">
                      <defs>
                        <linearGradient id="tosKpiPurpleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#7E3AF2" />
                          <stop offset="100%" stopColor="#5B21B6" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M13 2.5L3 8.8H23L13 2.5Z"
                        fill="url(#tosKpiPurpleGrad)"
                      />
                      <circle cx="13" cy="6.4" r="1.25" fill="#F4EEFE" />
                      <rect x="4" y="9.8" width="18" height="1.8" rx="0.8" fill="url(#tosKpiPurpleGrad)" />
                      <rect x="6" y="12.4" width="2.6" height="7" rx="0.5" fill="url(#tosKpiPurpleGrad)" />
                      <rect x="11.7" y="12.4" width="2.6" height="7" rx="0.5" fill="url(#tosKpiPurpleGrad)" />
                      <rect x="17.4" y="12.4" width="2.6" height="7" rx="0.5" fill="url(#tosKpiPurpleGrad)" />
                      <rect x="4" y="20" width="18" height="1.7" rx="0.7" fill="url(#tosKpiPurpleGrad)" />
                      <rect x="2.5" y="22.3" width="21" height="2" rx="0.9" fill="url(#tosKpiPurpleGrad)" />
                    </svg>
                  </div>
                  <div className="tos-kpi-info">
                    <div className="tos-kpi-value">{stats.instituteCount}</div>
                    <div className="tos-kpi-label">Institutes</div>
                  </div>
                </div>

                <div className="tos-kpi-card">
                  <div className="tos-kpi-icon-box is-amber" aria-hidden="true">
                    <svg width="33" height="33" viewBox="0 0 26 26" fill="none">
                      <defs>
                        <linearGradient id="tosKpiAmberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FBBF24" />
                          <stop offset="100%" stopColor="#F59E0B" />
                        </linearGradient>
                      </defs>
                      <rect x="7.5" y="2.2" width="2.6" height="4.2" rx="1.3" fill="url(#tosKpiAmberGrad)" />
                      <rect x="15.9" y="2.2" width="2.6" height="4.2" rx="1.3" fill="url(#tosKpiAmberGrad)" />
                      <rect
                        x="3.2"
                        y="4.8"
                        width="19.6"
                        height="18"
                        rx="3.2"
                        fill="#FFFFFF"
                        stroke="url(#tosKpiAmberGrad)"
                        strokeWidth="2.1"
                      />
                      <path
                        d="M3.2 8C3.2 6.2 4.6 4.8 6.4 4.8H19.6C21.4 4.8 22.8 6.2 22.8 8V10.6H3.2V8Z"
                        fill="url(#tosKpiAmberGrad)"
                      />
                      <rect x="6.5" y="13" width="3.2" height="3" rx="0.8" fill="url(#tosKpiAmberGrad)" />
                      <rect x="11.4" y="13" width="3.2" height="3" rx="0.8" fill="url(#tosKpiAmberGrad)" />
                      <rect x="16.3" y="13" width="3.2" height="3" rx="0.8" fill="url(#tosKpiAmberGrad)" />
                      <rect x="6.5" y="17.5" width="3.2" height="3" rx="0.8" fill="url(#tosKpiAmberGrad)" />
                      <rect x="11.4" y="17.5" width="3.2" height="3" rx="0.8" fill="url(#tosKpiAmberGrad)" />
                      <rect x="16.3" y="17.5" width="3.2" height="3" rx="0.8" fill="url(#tosKpiAmberGrad)" />
                    </svg>
                  </div>
                  <div className="tos-kpi-info">
                    <div className="tos-kpi-value">{stats.thisMonthCount}</div>
                    <div className="tos-kpi-label">This Month</div>
                  </div>
                </div>
              </section>

              <form className="tos-filter-bar" onSubmit={handleSearchSubmit}>
                <div className="tos-filter-field">
                  <label className="tos-filter-label" htmlFor="filter-institute">
                    Institute
                  </label>
                  <div className="tos-select-wrap">
                    <select
                      id="filter-institute"
                      className="tos-select"
                      value={draftInstitute}
                      onChange={(e) => handleSelectInstitute(e.target.value)}
                    >
                      {institutes.map((inst) => (
                        <option key={inst} value={inst}>
                          {inst}
                        </option>
                      ))}
                    </select>
                    <span className="tos-select-chevron" aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="tos-filter-field">
                  <label className="tos-filter-label" htmlFor="filter-department">
                    Department
                  </label>
                  <div className="tos-select-wrap">
                    <select
                      id="filter-department"
                      className="tos-select"
                      value={draftDepartment}
                      onChange={(e) => handleSelectDepartment(e.target.value)}
                    >
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                    <span className="tos-select-chevron" aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="tos-filter-field">
                  <label className="tos-filter-label" htmlFor="filter-course">
                    Course
                  </label>
                  <div className="tos-select-wrap">
                    <select
                      id="filter-course"
                      className="tos-select"
                      value={draftCourse}
                      onChange={(e) => handleSelectCourse(e.target.value)}
                    >
                      {courses.map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                    <span className="tos-select-chevron" aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="tos-filter-field">
                  <label className="tos-filter-label" htmlFor="filter-date">
                    Date Range
                  </label>
                  <div className="tos-select-wrap">
                    <span className="tos-select-leading-icon" aria-hidden="true">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <rect x="3" y="4" width="18" height="17" rx="2" />
                        <path d="M8 2v4M16 2v4M3 9h18" />
                      </svg>
                    </span>
                    <select
                      id="filter-date"
                      className="tos-select has-leading-icon"
                      value={draftDateRange}
                      onChange={(e) => handleSelectDateRange(e.target.value)}
                    >
                      <option value="Last 30 Days">Last 30 Days</option>
                      <option value="Last 7 Days">Last 7 Days</option>
                      <option value="Today">Today</option>
                      <option value="All Time">All Time</option>
                    </select>
                    <span className="tos-select-chevron" aria-hidden="true">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className={`tos-search-btn ${
                    hasPendingFilterChanges ? 'has-pending-changes' : ''
                  }`}
                  title={
                    hasPendingFilterChanges
                      ? 'Apply selected filters'
                      : 'Search registrations'
                  }
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <circle cx="11" cy="11" r="7.5" />
                    <path d="M20 20l-3.5-3.5" />
                  </svg>
                  <span>Search</span>
                  {hasPendingFilterChanges && (
                    <span className="tos-search-pending-dot" aria-hidden="true" />
                  )}
                </button>
              </form>

              <section className="tos-table-card" ref={tableSectionRef}>
                <div className="tos-table-card-header">
                  <div className="tos-table-title-wrap">
                    <span className="tos-table-badge-icon" aria-hidden="true">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      >
                        <circle cx="12" cy="8" r="3.5" />
                        <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
                      </svg>
                    </span>
                    <h2 className="tos-table-title">{tableHeadingLabel}</h2>
                    {hasActiveNarrowing && (
                      <button
                        type="button"
                        className="tos-clear-filters-chip"
                        onClick={handleResetFilters}
                      >
                        Clear filters ×
                      </button>
                    )}
                  </div>

                  <div className="tos-table-header-actions">
                    <div
                      className="tos-status-tabs"
                      role="tablist"
                      aria-label="Registration status filter"
                    >
                      {[
                        { key: 'Pending', label: `Pending (${stats.pendingCount})` },
                        { key: 'Approved', label: `Approved (${stats.approvedCount})` },
                        { key: 'Rejected', label: `Rejected (${stats.rejectedCount})` },
                        { key: 'All', label: `All (${registrations.length})` },
                      ].map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={statusTab === tab.key}
                          className={`tos-status-tab ${
                            statusTab === tab.key ? 'is-active' : ''
                          }`}
                          onClick={() => {
                            setStatusTab(tab.key)
                            setCurrentPage(1)
                          }}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="tos-export-btn"
                      onClick={handleExportCsv}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 3.5V13.2"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                        <path
                          d="M7.8 10.6L12 15.2L16.2 10.6H7.8Z"
                          fill="currentColor"
                        />
                        <path
                          d="M4.5 15.5V18.2C4.5 19.2 5.3 20 6.3 20H17.7C18.7 20 19.5 19.2 19.5 18.2V15.5"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Export List</span>
                    </button>
                  </div>
                </div>

                <div className="tos-table-scroll">
                  {paginatedRows.length === 0 ? (
                    <div className="tos-empty-state">
                      <div className="tos-empty-title">
                        No {statusTab === 'All' ? '' : statusTab.toLowerCase()}{' '}
                        registrations match your filters
                      </div>
                      <p className="tos-empty-sub">
                        Try clearing your search query or adjusting the department,
                        course, or status tab.
                      </p>
                      <button
                        type="button"
                        className="tos-reset-inline-btn"
                        onClick={handleResetFilters}
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    <table className="tos-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Student Name</th>
                          <th>Email</th>
                          <th>Department</th>
                          <th>Course</th>
                          <th>Registration Date</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {paginatedRows.map((student, idx) => {
                          const rowNumber = startIndex + idx + 1
                          const statusClass =
                            student.status === 'Approved'
                              ? 'is-approved'
                              : student.status === 'Rejected'
                                ? 'is-rejected'
                                : 'is-pending'

                          return (
                            <tr key={student.id}>
                              <td className="tos-row-index" data-label="#">
                                {rowNumber}
                              </td>
                              <td className="tos-cell-student" data-label="Student">
                                <div className="tos-student-cell">
                                  <span className="tos-student-avatar">
                                    {student.initials}
                                  </span>
                                  <span className="tos-student-name">
                                    {student.name}
                                  </span>
                                </div>
                              </td>
                              <td className="tos-cell-email" data-label="Email">
                                {student.email}
                              </td>
                              <td className="tos-dept-cell" data-label="Department">
                                {student.department}
                              </td>
                              <td data-label="Course">{student.course}</td>
                              <td data-label="Registered">
                                {student.registrationDate}
                              </td>
                              <td data-label="Status">
                                <span className={`tos-status-pill ${statusClass}`}>
                                  {student.status === 'Pending' && (
                                    <svg
                                      width="12"
                                      height="12"
                                      viewBox="0 0 24 24"
                                      fill="currentColor"
                                      aria-hidden="true"
                                    >
                                      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 11h-5v-2h3V6h2z" />
                                    </svg>
                                  )}
                                  {student.status === 'Approved' && (
                                    <svg
                                      width="12"
                                      height="12"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2.8"
                                      strokeLinecap="round"
                                      aria-hidden="true"
                                    >
                                      <path d="M5 13l4 4L19 7" />
                                    </svg>
                                  )}
                                  {student.status === 'Rejected' && (
                                    <svg
                                      width="12"
                                      height="12"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2.8"
                                      strokeLinecap="round"
                                      aria-hidden="true"
                                    >
                                      <path d="M6 6l12 12M18 6L6 18" />
                                    </svg>
                                  )}
                                  <span>{student.status}</span>
                                </span>
                              </td>
                              <td className="tos-cell-actions" data-label="Actions">
                                <div className="tos-actions-group">
                                  <button
                                    type="button"
                                    className="tos-action-btn is-view"
                                    onClick={() => setSelectedStudent(student)}
                                  >
                                    <svg
                                      width="13"
                                      height="13"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2.1"
                                      strokeLinecap="round"
                                    >
                                      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                                      <circle cx="12" cy="12" r="3" />
                                    </svg>
                                    <span>View</span>
                                  </button>

                                  {student.status === 'Pending' ? (
                                    <>
                                      <button
                                        type="button"
                                        className="tos-action-btn is-approve"
                                        onClick={() =>
                                          openDecisionModal('approve', student)
                                        }
                                      >
                                        <svg
                                          width="13"
                                          height="13"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2.6"
                                          strokeLinecap="round"
                                        >
                                          <path d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>Approve</span>
                                      </button>
                                      <button
                                        type="button"
                                        className="tos-action-btn is-reject"
                                        onClick={() =>
                                          openDecisionModal('reject', student)
                                        }
                                      >
                                        <svg
                                          width="12"
                                          height="12"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2.6"
                                          strokeLinecap="round"
                                        >
                                          <path d="M6 6l12 12M18 6L6 18" />
                                        </svg>
                                        <span>Reject</span>
                                      </button>
                                    </>
                                  ) : (
                                    <button
                                      type="button"
                                      className="tos-action-btn is-restore"
                                      onClick={() =>
                                        updateStudentStatus(student, 'Pending')
                                      }
                                    >
                                      <span>Move to Pending</span>
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  )}
                </div>

                <div className="tos-table-footer">
                  <div className="tos-showing-text">
                    Showing {showingFrom} to {showingTo} of {totalItems} registrations
                  </div>

                  <div className="tos-pagination" aria-label="Pagination">
                    <button
                      type="button"
                      className="tos-page-btn"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      aria-label="Previous page"
                    >
                      ‹
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (pageNum) => (
                        <button
                          key={pageNum}
                          type="button"
                          className={`tos-page-btn ${
                            safePage === pageNum ? 'is-active' : ''
                          }`}
                          onClick={() => setCurrentPage(pageNum)}
                        >
                          {pageNum}
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      className="tos-page-btn"
                      disabled={safePage >= totalPages}
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      aria-label="Next page"
                    >
                      ›
                    </button>
                  </div>
                </div>

                <div className="tos-info-banner">
                  <div className="tos-info-banner-left">
                    <span className="tos-info-icon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2zm0-8h-2V7h2z" />
                      </svg>
                    </span>
                    <span>
                      Once approved, the student will be able to access their dashboard
                      and complete their profile.
                    </span>
                  </div>
                  <button
                    type="button"
                    className="tos-learn-more-btn"
                    onClick={() => setInfoModal('workflow')}
                  >
                    <span>Learn More →</span>
                  </button>
                </div>
              </section>
          </>
        </main>
      </div>

      {selectedStudent && (
        <div
          className="tos-modal-backdrop"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="tos-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="student-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tos-modal-head">
              <h3 id="student-modal-title" className="tos-modal-title">
                Student Registration Details
              </h3>
              <button
                type="button"
                className="tos-modal-close"
                onClick={() => setSelectedStudent(null)}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>
            <div className="tos-modal-body">
              <div className="tos-modal-student-hero">
                <div className="tos-modal-student-id">
                  <span className="tos-modal-avatar-lg">
                    {selectedStudent.initials}
                  </span>
                  <div>
                    <div className="tos-student-name" style={{ fontSize: 15 }}>
                      {selectedStudent.name}
                    </div>
                    <div style={{ fontSize: 12, color: '#64748b' }}>
                      {selectedStudent.id} · {selectedStudent.email}
                    </div>
                  </div>
                </div>
                <span
                  className={`tos-status-pill ${
                    selectedStudent.status === 'Approved'
                      ? 'is-approved'
                      : selectedStudent.status === 'Rejected'
                        ? 'is-rejected'
                        : 'is-pending'
                  }`}
                >
                  {selectedStudent.status}
                </span>
              </div>

              <div className="tos-detail-grid">
                <div>
                  <div className="tos-detail-item-label">Institute</div>
                  <div className="tos-detail-item-val">
                    {selectedStudent.institute}
                  </div>
                </div>
                <div>
                  <div className="tos-detail-item-label">Department</div>
                  <div className="tos-detail-item-val">
                    {selectedStudent.department}
                  </div>
                </div>
                <div>
                  <div className="tos-detail-item-label">Course</div>
                  <div className="tos-detail-item-val">{selectedStudent.course}</div>
                </div>
                <div>
                  <div className="tos-detail-item-label">Registration Date</div>
                  <div className="tos-detail-item-val">
                    {selectedStudent.registrationDate}
                  </div>
                </div>
                <div>
                  <div className="tos-detail-item-label">Phone Number</div>
                  <div className="tos-detail-item-val">{selectedStudent.phone}</div>
                </div>
                <div>
                  <div className="tos-detail-item-label">Academic Score</div>
                  <div className="tos-detail-item-val">
                    {selectedStudent.previousScore}
                  </div>
                </div>
                <div>
                  <div className="tos-detail-item-label">Parent / Guardian</div>
                  <div className="tos-detail-item-val">
                    {selectedStudent.guardian}
                  </div>
                </div>
                <div>
                  <div className="tos-detail-item-label">City</div>
                  <div className="tos-detail-item-val">{selectedStudent.city}</div>
                </div>
              </div>

              {selectedStudent.approvalNote && (
                <div
                  style={{
                    marginTop: 14,
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: '#ecfdf5',
                    border: '1px solid #bbf7d0',
                    color: '#15803d',
                    fontSize: 12.5,
                  }}
                >
                  <strong>Approval Note:</strong>{' '}
                  {selectedStudent.approvalNote}
                </div>
              )}

              {selectedStudent.rejectionReason && (
                <div
                  style={{
                    marginTop: 14,
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    color: '#b91c1c',
                    fontSize: 12.5,
                  }}
                >
                  <strong>Rejection Note:</strong>{' '}
                  {selectedStudent.rejectionReason}
                </div>
              )}
            </div>
            <div className="tos-modal-foot">
              <button
                type="button"
                className="tos-btn-secondary"
                onClick={() => setSelectedStudent(null)}
              >
                Close
              </button>
              {selectedStudent.status === 'Pending' && (
                <>
                  <button
                    type="button"
                    className="tos-btn-reject-solid"
                    onClick={() => openDecisionModal('reject', selectedStudent)}
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    className="tos-btn-approve-solid"
                    onClick={() => openDecisionModal('approve', selectedStudent)}
                  >
                    Approve Student
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {decisionModal && (
        <div
          className="tos-modal-backdrop"
          onClick={() => setDecisionModal(null)}
        >
          <form
            className="tos-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="decision-modal-title"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleConfirmDecision}
          >
            <div className="tos-modal-head">
              <h3 id="decision-modal-title" className="tos-modal-title">
                {decisionModal.type === 'approve'
                  ? 'Approve Registration Request'
                  : 'Reject Registration Request'}
              </h3>
              <button
                type="button"
                className="tos-modal-close"
                onClick={() => setDecisionModal(null)}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>
            <div className="tos-modal-body">
              <p style={{ margin: '0 0 8px' }}>
                Are you sure you want to{' '}
                {decisionModal.type === 'approve' ? 'approve' : 'reject'}{' '}
                <strong>{decisionModal.student.name}</strong> (
                {decisionModal.student.course})?
              </p>
              <label
                htmlFor="decision-note-input"
                className="tos-filter-label"
              >
                {decisionModal.type === 'approve'
                  ? 'Note for approval (optional)'
                  : 'Reason for rejection (optional)'}
              </label>
              <textarea
                id="decision-note-input"
                className="tos-textarea"
                placeholder={
                  decisionModal.type === 'approve'
                    ? 'e.g., Documents verified, approved for batch enrollment...'
                    : 'e.g., Incomplete academic transcript or duplicate application...'
                }
                value={decisionNote}
                onChange={(e) => setDecisionNote(e.target.value)}
              />
            </div>
            <div className="tos-modal-foot">
              <button
                type="button"
                className="tos-btn-secondary"
                onClick={() => setDecisionModal(null)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={
                  decisionModal.type === 'approve'
                    ? 'tos-btn-approve-solid'
                    : 'tos-btn-reject-solid'
                }
              >
                {decisionModal.type === 'approve'
                  ? 'Confirm Approve'
                  : 'Confirm Reject'}
              </button>
            </div>
          </form>
        </div>
      )}

      {infoModal && (
        <div className="tos-modal-backdrop" onClick={() => setInfoModal(null)}>
          <div
            className="tos-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tos-modal-head">
              <h3 className="tos-modal-title">
                {infoModal === 'upgrade'
                  ? 'TalentOS Premium Institute'
                  : 'Student Approval Workflow'}
              </h3>
              <button
                type="button"
                className="tos-modal-close"
                onClick={() => setInfoModal(null)}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>
            <div className="tos-modal-body">
              {infoModal === 'upgrade' ? (
                <p style={{ margin: 0, lineHeight: 1.6 }}>
                  Upgrade to <strong>Premium Institute</strong> to enable
                  automated document verification, bulk CSV registration imports,
                  multi-campus analytics, and automated SMS/email onboarding for
                  students.
                </p>
              ) : (
                <p style={{ margin: 0, lineHeight: 1.6 }}>
                  When an Institute Admin approves a registration request, the
                  student receives dashboard access credentials, gets added to
                  the active student directory, and can complete their batch
                  enrollment and profile verification.
                </p>
              )}
            </div>
            <div className="tos-modal-foot">
              <button
                type="button"
                className="tos-search-btn"
                onClick={() => setInfoModal(null)}
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="tos-toast" role="status" aria-live="polite">
          <span>{toast.message}</span>
          {toast.undoData && (
            <button
              type="button"
              className="tos-toast-undo"
              onClick={handleUndo}
            >
              Undo
            </button>
          )}
        </div>
      )}
    </div>
    </div>
  )
}
