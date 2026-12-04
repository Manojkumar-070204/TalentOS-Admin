import { useEffect, useId, useRef, useState } from 'react';
import './SuperAdmin.css';
import CreateAdmin from './createadmin';
import UserManagement from './user';
import ReportsAnalysis from './ReportsAnalysis';
import SettingsPage from './SettingsPage';
import SecurityAccess from './securityAccess';
import Subscription from './Subscription';
import gradCapImg from '../assets/artlysoft-cap.png';
import superAdminImg from '../assets/Superadmin.webp';
import {
  Bell, ChevronDown, Menu, X, Search,
  User, Settings, LogOut, Clock3, ArrowRight, Star, CreditCard, ClipboardCheck
} from 'lucide-react';

function Crown3DIllustration({ className = '' }) {
  return (
    <img
      src={superAdminImg}
      alt="Super Admin"
      className={className}
    />
  );
}

function BannerInstitutesIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 36 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 3L4 10.5H32L18 3Z" fill="currentColor" />
      <rect x="6" y="11.5" width="24" height="2.2" rx="0.6" fill="currentColor" />
      <rect x="8.2" y="15" width="3.8" height="9.2" rx="0.6" fill="currentColor" />
      <rect x="16.1" y="15" width="3.8" height="9.2" rx="0.6" fill="currentColor" />
      <rect x="24" y="15" width="3.8" height="9.2" rx="0.6" fill="currentColor" />
      <rect x="5.5" y="25.2" width="25" height="2.2" rx="0.8" fill="currentColor" />
      <rect x="3.5" y="28.2" width="29" height="2.4" rx="1" fill="currentColor" />
    </svg>
  );
}

function BannerStudentsIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      
      <circle cx="10" cy="12" r="3.6" fill="currentColor" />
      <path d="M4 25.5C4 21.4 6.7 18.5 10.2 18.5C11.4 18.5 12.5 18.8 13.4 19.4C11.7 21.1 10.7 23.6 10.6 26.5H5.2C4.5 26.5 4 26 4 25.5Z" fill="currentColor" />
      
      <circle cx="30" cy="12" r="3.6" fill="currentColor" />
      <path d="M36 25.5C36 26 35.5 26.5 34.8 26.5H29.4C29.3 23.6 28.3 21.1 26.6 19.4C27.5 18.8 28.6 18.5 29.8 18.5C33.3 18.5 36 21.4 36 25.5Z" fill="currentColor" />
      
      <circle cx="20" cy="10.2" r="4.6" fill="currentColor" />
      <path d="M12.2 26.8C12.2 21.5 15.6 17.8 20 17.8C24.4 17.8 27.8 21.5 27.8 26.8C27.8 27.6 27.2 28.2 26.4 28.2H13.6C12.8 28.2 12.2 27.6 12.2 26.8Z" fill="currentColor" />
    </svg>
  );
}

function BannerFacultyIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 36 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      
      <circle cx="24.5" cy="11.5" r="3.6" fill="currentColor" fillOpacity="0.92" />
      <path
        d="M23.5 17.5C27.5 17.5 30.8 20.6 30.8 25C30.8 25.8 30.2 26.4 29.4 26.4H24.6C24.5 23.2 23.4 20.4 21.5 18.3C22.1 17.8 22.8 17.5 23.5 17.5Z"
        fill="currentColor"
        fillOpacity="0.92"
      />
      
      <circle cx="14.5" cy="10.2" r="4.7" fill="currentColor" />
      <path
        d="M6.2 26.8C6.2 21.3 9.8 17.5 14.5 17.5C19.2 17.5 22.8 21.3 22.8 26.8C22.8 27.6 22.2 28.2 21.4 28.2H7.6C6.8 28.2 6.2 27.6 6.2 26.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function DashboardIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M20 5.5L4.5 18.8C3.6 19.6 4.1 21 5.3 21H8.5V33C8.5 34.4 9.6 35.5 11 35.5H15.8V26.2C15.8 24.1 17.6 22.5 20 22.5C22.4 22.5 24.2 24.1 24.2 26.2V35.5H29C30.4 35.5 31.5 34.4 31.5 33V21H34.7C35.9 21 36.4 19.6 35.5 18.8L20 5.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstitutesIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M20 4.5L4.5 12.8H35.5L20 4.5Z" fill="currentColor" />
      <rect x="6" y="14.3" width="28" height="2.7" rx="0.8" fill="currentColor" />
      <rect x="8.8" y="18.6" width="4.6" height="10.4" rx="0.7" fill="currentColor" />
      <rect x="17.7" y="18.6" width="4.6" height="10.4" rx="0.7" fill="currentColor" />
      <rect x="26.6" y="18.6" width="4.6" height="10.4" rx="0.7" fill="currentColor" />
      <rect x="5.5" y="30.4" width="29" height="2.6" rx="0.9" fill="currentColor" />
      <rect x="3.5" y="34" width="33" height="2.8" rx="1.1" fill="currentColor" />
    </svg>
  );
}

function CreateAdminIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="15.5" cy="13" r="6" fill="currentColor" />
      <path
        d="M4.5 32.5C4.5 26.2 9.4 21.5 15.5 21.5C21.6 21.5 26.5 26.2 26.5 32.5C26.5 33.6 25.6 34.5 24.5 34.5H6.5C5.4 34.5 4.5 33.6 4.5 32.5Z"
        fill="currentColor"
      />
      <path
        d="M31.5 15.5V26.5M26 21H37"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PendingRegistrationsIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      
      <circle cx="9.8" cy="15.5" r="4.2" fill="currentColor" />
      <path
        d="M3 31.2C3 26.5 6 23.2 10 23.2C11.4 23.2 12.7 23.6 13.7 24.3C11.8 26.4 10.6 29.2 10.5 32.5H4.4C3.6 32.5 3 31.9 3 31.2Z"
        fill="currentColor"
      />
      
      <circle cx="30.2" cy="15.5" r="4.2" fill="currentColor" />
      <path
        d="M37 31.2C37 31.9 36.4 32.5 35.6 32.5H29.5C29.4 29.2 28.2 26.4 26.3 24.3C27.3 23.6 28.6 23.2 30 23.2C34 23.2 37 26.5 37 31.2Z"
        fill="currentColor"
      />
      
      <circle cx="20" cy="13.5" r="5.3" fill="currentColor" />
      <path
        d="M11.6 32.6C11.6 26.7 15.3 22.4 20 22.4C24.7 22.4 28.4 26.7 28.4 32.6C28.4 33.5 27.7 34.2 26.8 34.2H13.2C12.3 34.2 11.6 33.5 11.6 32.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function UsersGroupIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      
      <circle cx="14.5" cy="13.5" r="5.4" fill="currentColor" />
      <path
        d="M4.2 32.6C4.2 26.5 8.8 22 14.5 22C20.2 22 24.8 26.5 24.8 32.6C24.8 33.6 24 34.4 23 34.4H6C5 34.4 4.2 33.6 4.2 32.6Z"
        fill="currentColor"
      />
      
      <circle cx="27.8" cy="15" r="4.6" fill="currentColor" />
      <path
        d="M24.2 22.8C25.3 22.2 26.6 21.9 28 21.9C32.7 21.9 36.2 25.6 36.2 31.1C36.2 32 35.4 32.8 34.5 32.8H26.9C26.8 28.8 25.8 25.3 24.2 22.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ReportsAnalyticsIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="5.5" y="21" width="7.4" height="13.5" rx="2.1" fill="currentColor" />
      <rect x="16.3" y="13.5" width="7.4" height="21" rx="2.1" fill="currentColor" />
      <rect x="27.1" y="6" width="7.4" height="28.5" rx="2.1" fill="currentColor" />
    </svg>
  );
}

function UsersManagementIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      
      <circle cx="16.5" cy="12.5" r="5.8" fill="currentColor" />
      <path
        d="M5.5 31.8C5.5 25.6 10.4 21 16.5 21C18.8 21 20.9 21.7 22.7 22.8C20.2 24.4 18.6 27.1 18.6 30.2C18.6 31.5 18.9 32.7 19.4 33.8H7.5C6.4 33.8 5.5 32.9 5.5 31.8Z"
        fill="currentColor"
      />
      
      <path
        d="M29.2 20.6L30.2 22.4C30.8 22.6 31.4 22.8 31.9 23.1L33.8 22.4L35.3 24.1L34.3 25.9C34.6 26.5 34.8 27.1 34.9 27.7L36.7 28.6V30.9L34.9 31.8C34.8 32.4 34.6 33 34.3 33.6L35.3 35.4L33.8 37.1L31.9 36.4C31.4 36.7 30.8 36.9 30.2 37.1L29.2 38.9H27L26 37.1C25.4 36.9 24.8 36.7 24.3 36.4L22.4 37.1L20.9 35.4L21.9 33.6C21.6 33 21.4 32.4 21.3 31.8L19.5 30.9V28.6L21.3 27.7C21.4 27.1 21.6 26.5 21.9 25.9L20.9 24.1L22.4 22.4L24.3 23.1C24.8 22.8 25.4 22.6 26 22.4L27 20.6H29.2Z"
        fill="currentColor"
      />
      <circle cx="28.1" cy="29.75" r="3.1" fill="#FFFFFF" />
    </svg>
  );
}

function PlansCrownIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M6.8 29.5L4.5 13.5L13.6 20.5L20 9.5L26.4 20.5L35.5 13.5L33.2 29.5C32.9 31 31.7 32 30.2 32H9.8C8.3 32 7.1 31 6.8 29.5Z"
        fill="currentColor"
      />
      <circle cx="4.5" cy="12.5" r="2.1" fill="currentColor" />
      <circle cx="20" cy="8.5" r="2.4" fill="currentColor" />
      <circle cx="35.5" cy="12.5" r="2.1" fill="currentColor" />
      <rect x="7.5" y="33.2" width="25" height="3" rx="1.5" fill="currentColor" />
    </svg>
  );
}

function BillingCardIcon({ className = '' }) {
  const maskId = useId();
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="40" height="40" fill="#FFFFFF" />
          <rect x="3" y="14" width="34" height="4.4" fill="#000000" />
          <rect x="7.5" y="22.2" width="7" height="4.6" rx="1" fill="#000000" />
          <rect x="17.2" y="23.5" width="9.5" height="2" rx="1" fill="#000000" />
        </mask>
      </defs>
      <rect x="3.5" y="8.5" width="33" height="23" rx="4" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}

function SecurityShieldIcon({ className = '' }) {
  const maskId = useId();
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="40" height="40" fill="#FFFFFF" />
          <path
            d="M14 20.4L18.2 24.6L26.5 16"
            stroke="#000000"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
      </defs>
      <path
        d="M20 4.5L7.5 9.6V19.2C7.5 27.4 12.8 33.8 20 36.2C27.2 33.8 32.5 27.4 32.5 19.2V9.6L20 4.5Z"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

function SettingsGearIcon({ className = '' }) {
  const maskId = useId();
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="40" height="40" fill="#FFFFFF" />
          <circle cx="20" cy="20.8" r="5.6" fill="#000000" />
        </mask>
      </defs>
      <path
        d="M22.4 5.2L23.5 8.2C24.5 8.5 25.5 8.9 26.4 9.4L29.3 8.1L32.7 11.5L31.4 14.4C31.9 15.3 32.3 16.3 32.6 17.3L35.6 18.4V23.2L32.6 24.3C32.3 25.3 31.9 26.3 31.4 27.2L32.7 30.1L29.3 33.5L26.4 32.2C25.5 32.7 24.5 33.1 23.5 33.4L22.4 36.4H17.6L16.5 33.4C15.5 33.1 14.5 32.7 13.6 32.2L10.7 33.5L7.3 30.1L8.6 27.2C8.1 26.3 7.7 25.3 7.4 24.3L4.4 23.2V18.4L7.4 17.3C7.7 16.3 8.1 15.3 8.6 14.4L7.3 11.5L10.7 8.1L13.6 9.4C14.5 8.9 15.5 8.5 16.5 8.2L17.6 5.2H22.4Z"
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

function OverviewTrendArrowIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M6 28.5L14.5 20L20.5 25L33 12"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.5 12H33V20.5"
        stroke="currentColor"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlatformOverviewIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 132"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="overviewWaveBg" x1="20" y1="125" x2="235" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DCE8FF" stopOpacity="0.15" />
          <stop offset="55%" stopColor="#CFE0FF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#C1D6FF" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="overviewLaptopBezel" x1="72" y1="26" x2="184" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2F72F6" />
          <stop offset="100%" stopColor="#1550D6" />
        </linearGradient>
        <linearGradient id="overviewBarGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#144FD8" />
        </linearGradient>
        <linearGradient id="overviewArrowGrad" x1="76" y1="74" x2="198" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="overviewBaseGrad" x1="56" y1="104" x2="200" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#296BF2" />
          <stop offset="50%" stopColor="#1C5BE3" />
          <stop offset="100%" stopColor="#296BF2" />
        </linearGradient>
      </defs>

      
      <path
        d="M0 132C48 124 70 86 112 72C155 58 188 18 240 24V132H0Z"
        fill="url(#overviewWaveBg)"
      />
      <circle cx="128" cy="64" r="52" fill="#C9DCFF" fillOpacity="0.52" />
      <circle cx="52" cy="58" r="14" fill="#BDD3FF" fillOpacity="0.48" />
      <circle cx="195" cy="68" r="22" fill="#9BBDFD" fillOpacity="0.45" />

      
      <ellipse cx="128" cy="115" rx="74" ry="4" fill="#93B4F8" fillOpacity="0.38" />

      
      <rect x="72" y="27" width="112" height="77" rx="7" fill="url(#overviewLaptopBezel)" />
      <rect x="77" y="32" width="102" height="67" rx="4" fill="#FFFFFF" />

      
      <rect x="85" y="40" width="22" height="4" rx="2" fill="#DCE6FA" />
      <rect x="85" y="48" width="15" height="3.5" rx="1.75" fill="#E6EEFC" />

      
      <rect x="87" y="79" width="15" height="15" rx="2.5" fill="url(#overviewBarGrad)" />
      <rect x="108" y="71" width="15" height="23" rx="2.5" fill="url(#overviewBarGrad)" />
      <rect x="129" y="61" width="15" height="33" rx="2.5" fill="url(#overviewBarGrad)" />
      <rect x="150" y="50" width="15" height="44" rx="2.5" fill="url(#overviewBarGrad)" />

      
      <path
        d="M57 104H199C200.1 104 201 104.9 201 106C201 108.8 197.8 111 194 111H62C58.2 111 55 108.8 55 106C55 104.9 55.9 104 57 104Z"
        fill="url(#overviewBaseGrad)"
      />
      <rect x="114" y="104" width="28" height="3" rx="1.5" fill="#93B7FF" />

      
      <path
        d="M84 71L104 57L114 63L136 44L145 49L189 19"
        stroke="url(#overviewArrowGrad)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M174 15L197 12L190 34L174 15Z"
        fill="url(#overviewArrowGrad)"
      />
    </svg>
  );
}

function SupportHeadsetIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M10 25V22C10 14.27 16.27 8 24 8C31.73 8 38 14.27 38 22V25"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <rect x="6" y="21" width="7.5" height="13.5" rx="3.75" fill="currentColor" />
      <rect x="34.5" y="21" width="7.5" height="13.5" rx="3.75" fill="currentColor" />
      <path
        d="M37 33.5C37 38 32.5 40.5 26 40.5"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect x="21" y="38.2" width="6.5" height="4.4" rx="2.2" fill="currentColor" />
    </svg>
  );
}

function WalletFilledIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M6 10.5C6 8.6 7.6 7 9.5 7H27.5C28.9 7 30 8.1 30 9.5V11H9.5C8.7 11 8 11.7 8 12.5C8 13.3 8.7 14 9.5 14H30.5C31.6 14 32.5 14.9 32.5 16V27C32.5 28.9 30.9 30.5 29 30.5H9.5C7.6 30.5 6 28.9 6 27V10.5Z"
        fill="currentColor"
      />
      <rect x="23" y="18.5" width="9.5" height="6.5" rx="2.2" fill="#FFFFFF" fillOpacity="0.28" />
      <circle cx="26.5" cy="21.75" r="1.6" fill="#FFFFFF" />
    </svg>
  );
}

function CalendarRenewIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="5" y="7.5" width="26" height="23.5" rx="3.5" fill="currentColor" />
      <path d="M5 13.5H31" stroke="#FFFFFF" strokeWidth="2.2" />
      <rect x="10.5" y="4" width="3" height="6" rx="1.5" fill="currentColor" />
      <rect x="22.5" y="4" width="3" height="6" rx="1.5" fill="currentColor" />
      <rect x="9.5" y="17" width="4" height="3.5" rx="0.8" fill="#FFFFFF" />
      <rect x="16" y="17" width="4" height="3.5" rx="0.8" fill="#FFFFFF" />
      <rect x="22.5" y="17" width="4" height="3.5" rx="0.8" fill="#FFFFFF" />
      <rect x="9.5" y="23" width="4" height="3.5" rx="0.8" fill="#FFFFFF" />
      <rect x="16" y="23" width="4" height="3.5" rx="0.8" fill="#FFFFFF" />
    </svg>
  );
}

function StatusCheckIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 22 22" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="11" cy="11" r="9.5" fill="currentColor" />
      <path
        d="M6.8 11.2L9.7 14.1L15.4 8.2"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StatusClockIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 22 22" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="11" cy="11" r="9.5" fill="currentColor" />
      <path
        d="M11 6.2V11.2L14.2 13"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const navigation = [
  { label: 'Dashboard', icon: DashboardIcon },
  { label: 'Institutes', icon: InstitutesIcon },
  { label: 'Create Admin', icon: CreateAdminIcon },
  { label: 'Pending Registrations', icon: PendingRegistrationsIcon },
  { label: 'Users', icon: UsersGroupIcon },
  { label: 'Plans & Subscriptions', icon: PlansCrownIcon },
  { label: 'Billing & Payments', icon: BillingCardIcon },
  { label: 'Reports & Analytics', icon: ReportsAnalyticsIcon },
  { label: 'Security & Access', icon: SecurityShieldIcon },
  { label: 'Settings', icon: SettingsGearIcon }
];

const modules = [
  { title: 'Institutes Management', description: 'Add, manage and monitor institutes across the platform.', link: 'Institutes', linkText: 'Go to Institutes', icon: InstitutesIcon, tone: 'blue', status: 'ready' },
  { title: 'Create Admin', description: 'Create and manage institute admins and principals.', link: 'Create Admin', linkText: 'Go to Create Admin', icon: CreateAdminIcon, tone: 'blue', status: 'ready' },
  { title: 'Pending Registrations', description: 'Review and approve student registration requests.', link: 'Pending Registrations', linkText: 'Go to Pending Registrations', icon: PendingRegistrationsIcon, tone: 'blue', status: 'ready' },
  { title: 'Reports & Analytics', description: 'View detailed reports and platform analytics.', link: 'Reports & Analytics', linkText: 'Go to Reports', icon: ReportsAnalyticsIcon, tone: 'blue', status: 'ready' },
  { title: 'Users Management', description: 'Manage students, faculty and other users.', link: 'Users', linkText: 'Go to Users', icon: UsersManagementIcon, tone: 'blue', status: 'ready' },
  { title: 'Plans & Subscriptions', description: 'Manage subscription plans and institute subscriptions.', link: 'Plans & Subscriptions', linkText: 'Go to Plans', icon: PlansCrownIcon, tone: 'gold', status: 'ready' },
  { title: 'Billing & Payments', description: 'Handle payments, invoices and transaction records.', link: 'Billing & Payments', linkText: 'Go to Payments', icon: BillingCardIcon, tone: 'gold', status: 'pending', tinted: true },
  { title: 'Security & Access', description: 'Configure roles, permissions and security settings.', link: 'Security & Access', linkText: 'Go to Security', icon: SecurityShieldIcon, tone: 'gold', status: 'pending' },
  { title: 'Settings', description: 'Configure platform settings and preferences.', link: 'Settings', linkText: 'Go to Settings', icon: SettingsGearIcon, tone: 'blue', status: 'ready' }
];

const initialNotifications = [
  {
    id: 1,
    title: 'New institute registered',
    message: 'PMC College has been registered and is ready for review.',
    time: '2 hours ago',
    target: 'Institutes',
    tone: 'amber',
    unread: true
  },
  {
    id: 2,
    title: 'Payment received – ₹150',
    message: 'Subscription invoice payment completed successfully.',
    time: '3 hours ago',
    target: 'Billing & Payments',
    tone: 'green',
    unread: true
  },
  {
    id: 3,
    title: 'Admin created – Institute Admin',
    message: 'A new Institute Admin account was added to TalentOS.',
    time: '1 day ago',
    target: 'Create Admin',
    tone: 'blue',
    unread: true
  }
];

export default function SuperAdmin({ onLogout }) {
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [searchValue, setSearchValue] = useState('');
  const profileDropdownRef = useRef(null);
  const notificationRef = useRef(null);

  const unreadCount = notifications.filter((item) => item.unread).length;

  useEffect(() => {
    const handleOutside = (event) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setProfileDropdownOpen(false);
        setNotificationsOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavClick = (menu) => {
    setActiveMenu(menu);
    setMobileMenuOpen(false);
    setProfileDropdownOpen(false);
    setNotificationsOpen(false);
  };

  const handleNotificationClick = (id, target) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
    handleNavClick(target);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  return (
    <div className="super">
    <div className="talentos-dashboard-container">
      {mobileMenuOpen && <button className="sidebar-backdrop active" onClick={() => setMobileMenuOpen(false)} aria-label="Close navigation" />}

      <aside id="superadmin-sidebar" className={`talentos-sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`} aria-label="Super admin sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo-badge">
            <img src={gradCapImg} alt="Artlysoft TalentOS Graduation Cap" className="brand-cap-img" />
          </div>
          <div className="brand-text-wrap">
            <div className="brand-company"><span className="brand-artly">Artly</span><span className="brand-soft">soft</span></div>
            <div className="brand-title"><span className="brand-talent">Talent</span><span className="brand-os">OS</span></div>
          </div>
          <button type="button" className="sidebar-close-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close navigation"><X size={20} /></button>
        </div>

        <nav className="sidebar-nav" aria-label="Super admin navigation">
          {navigation.map(({ label, icon: Icon }) => (
            <button key={label} type="button" className={`nav-item ${activeMenu === label ? 'active' : ''}`} onClick={() => handleNavClick(label)}>
              <Icon className={`nav-icon nav-icon-${label.toLowerCase().replaceAll(' ', '-')}`} />
              <span className="nav-label">{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-promo-card">
          <div className="promo-heading">
            <Star size={19} fill="#ffbd28" color="#ffbd28" />
            <span>TalentOS Premium</span>
          </div>

          <p className="promo-sub">
            Build a smarter<br />
            education ecosystem
          </p>

          <button type="button" className="promo-btn" onClick={() => handleNavClick('Plans & Subscriptions')}>
            Upgrade Plan <ArrowRight size={15} strokeWidth={2.4} />
          </button>
        </div>
        <div className="sidebar-copyright">© 2026 TalentOS. All rights reserved.</div>
      </aside>

      <main className="talentos-main-area">
        <header className="talentos-top-header">
          <div className="header-left-wrap">
            <button type="button" className="mobile-hamburger-btn" onClick={() => setMobileMenuOpen(true)} aria-label="Open navigation" aria-expanded={mobileMenuOpen} aria-controls="superadmin-sidebar"><Menu size={25} /></button>
            <label className="topbar-search">
              <Search size={20} />
              <input value={searchValue} onChange={(event) => setSearchValue(event.target.value)} placeholder="Search in TalentOS..." aria-label="Search dashboard" />
              {searchValue && <button type="button" onClick={() => setSearchValue('')} aria-label="Clear search"><X size={16} /></button>}
            </label>
          </div>
          <div className="header-right-wrap">
            <div className="notification-container" ref={notificationRef}>
              <button
                type="button"
                className={`notification-bell-btn ${notificationsOpen ? 'active' : ''}`}
                onClick={() => {
                  setNotificationsOpen((open) => !open);
                  setProfileDropdownOpen(false);
                }}
                aria-label="Notifications"
                aria-haspopup="true"
                aria-expanded={notificationsOpen}
              >
                <Bell className="bell-icon" size={22} />
                {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
              </button>
              {notificationsOpen && (
                <div className="notification-dropdown" role="menu" aria-label="Notifications">
                  <div className="notification-dropdown-header">
                    <div className="notification-dropdown-title">
                      <strong>Notifications</strong>
                      {unreadCount > 0 && <span className="notification-count-pill">{unreadCount} new</span>}
                    </div>
                    {unreadCount > 0 && (
                      <button type="button" className="notification-mark-read" onClick={handleMarkAllRead}>
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="notification-list">
                    {notifications.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`notification-item ${item.unread ? 'unread' : ''}`}
                        onClick={() => handleNotificationClick(item.id, item.target)}
                      >
                        <span className={`notification-dot ${item.tone}`} aria-hidden="true" />
                        <span className="notification-item-body">
                          <strong>{item.title}</strong>
                          <span>{item.message}</span>
                          <time>{item.time}</time>
                        </span>
                        {item.unread && <span className="notification-unread-dot" aria-label="Unread" />}
                      </button>
                    ))}
                  </div>
                  <div className="notification-dropdown-footer">
                    <button type="button" onClick={() => handleNavClick('Pending Registrations')}>
                      View Pending Registrations <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="admin-profile-container" ref={profileDropdownRef}>
              <button type="button" className={`admin-profile-pill ${profileDropdownOpen ? 'active' : ''}`} onClick={() => { setProfileDropdownOpen((open) => !open); setNotificationsOpen(false); }} aria-haspopup="true" aria-expanded={profileDropdownOpen}>
                <span className="admin-avatar-circle">SA</span>
                <span className="admin-info-box">
                  <span className="admin-name">Super Admin</span>
                  <span className="admin-role">Administrator</span>
                </span>
                <ChevronDown className={`admin-chevron ${profileDropdownOpen ? 'rotated' : ''}`} size={16} />
              </button>
              {profileDropdownOpen && (
                <div className="admin-profile-dropdown" role="menu">
                  <div className="dropdown-user-header">
                    <span className="dropdown-avatar-circle">SA</span>
                    <span className="dropdown-user-details"><strong className="dropdown-user-name">Super Admin</strong><span className="dropdown-user-email">super@talentos.com</span></span>
                  </div>
                  <div className="dropdown-divider" />
                  <button type="button" className="dropdown-menu-item" onClick={() => setProfileDropdownOpen(false)}><User size={17} /> My Profile</button>
                  <button type="button" className="dropdown-menu-item" onClick={() => handleNavClick('Settings')}><Settings size={17} /> Settings</button>
                  <button type="button" className="dropdown-menu-item dropdown-logout-item" onClick={() => { setProfileDropdownOpen(false); onLogout?.(); }}><LogOut size={17} /> Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="talentos-dashboard-content">
          {activeMenu === 'Users' ? (
            <UserManagement />
          ) : activeMenu === 'Create Admin' ? (
            <CreateAdmin />
          ) : activeMenu === 'Reports & Analytics' ? (
            <ReportsAnalysis />
          ) : activeMenu === 'Settings' ? (
            <SettingsPage />
          ) : activeMenu === 'Security & Access' ? (
            <SecurityAccess />
            ) : activeMenu === 'Plans & Subscriptions' ? (
  <Subscription />
          ) : (
            <>
          <section className="welcome-banner-card">
            <div className="welcome-crown"><Crown3DIllustration className="welcome-crown-svg" /></div>
            <div className="welcome-text-content">
              <h1 className="welcome-heading">Super Admin Workspace</h1>
              <p className="welcome-subtitle">Manage the entire TalentOS platform with advanced control and insights.</p>
            </div>
            <div className="welcome-stats">
              <div className="welcome-stat"><BannerInstitutesIcon className="welcome-stat-icon" /><strong>3</strong><span>Institutes</span></div>
              <div className="welcome-stat"><BannerStudentsIcon className="welcome-stat-icon" /><strong>1,250</strong><span>Total Students</span></div>
              <div className="welcome-stat"><BannerFacultyIcon className="welcome-stat-icon" /><strong>120</strong><span>Faculty</span></div>
            </div>
          </section>

          <section className="module-grid" aria-label="Platform modules">
            {modules.map(({ title, description, link, linkText, icon: Icon, tone, status, tinted }) => (
              <button type="button" className={`module-card ${tone === 'gold' ? 'module-gold' : ''} ${tinted ? 'module-tinted-gold' : ''}`} key={title} onClick={() => handleNavClick(link)}>
                <span className={`module-icon ${tone}`}><Icon className="module-icon-svg" /></span>
                <span className="module-copy"><strong>{title}</strong><span>{description}</span><em>{linkText} <ArrowRight size={15} /></em></span>
                <span className={`module-status ${status}`} aria-label={status === 'ready' ? 'Available' : 'Needs verification'}>{status === 'ready' ? <StatusCheckIcon className="status-badge-svg" /> : <StatusClockIcon className="status-badge-svg" />}</span>
              </button>
            ))}
            <div className="platform-overview-card">
              <div className="overview-trend-icon"><OverviewTrendArrowIcon className="overview-trend-svg" /></div>
              <div className="overview-copy"><strong>Platform Overview</strong><span>Monitor platform performance and key metrics.</span><button type="button" onClick={() => handleNavClick('Reports & Analytics')}>View Analytics <ArrowRight size={15} /></button></div>
              <div className="overview-illustration"><PlatformOverviewIllustration className="overview-laptop-svg" /></div>
            </div>
            <div className="help-card">
              <SupportHeadsetIcon className="help-headset-svg" />
              <div><strong>Need Help?</strong><span>Get support from our team for any assistance.</span><button type="button" className="help-support-btn" onClick={() => handleNavClick('Settings')}>Contact Support <ArrowRight size={15} /></button></div>
            </div>
          </section>

          <section className="dashboard-bottom-grid">
            <div className="summary-panel">
              <div className="panel-heading"><span><CreditCard size={18} /> Billing & Subscription Summary</span><button type="button" onClick={() => handleNavClick('Billing & Payments')}>View Details <ArrowRight size={14} /></button></div>
              <div className="billing-summary">
                <div className="billing-metric"><WalletFilledIcon className="billing-metric-svg" /><strong>₹450</strong><span>Total Due</span></div>
                <div className="billing-metric"><CalendarRenewIcon className="billing-metric-svg" /><strong>Oct 15, 2026</strong><span>Next Renewal</span></div>
                <div className="billing-metric"><PendingRegistrationsIcon className="billing-metric-svg" /><strong>3 Institutes</strong><span>Subscribed</span></div>
              </div>
            </div>
            <div className="summary-panel activity-panel">
              <div className="panel-heading"><span><Clock3 size={18} /> Recent Activities</span><button type="button" onClick={() => handleNavClick('Reports & Analytics')}>View All <ArrowRight size={14} /></button></div>
              <div className="recent-activity-list">
                <div><i className="activity-dot amber" /><span>New institute registered – PMC College</span><time>2 hours ago</time></div>
                <div><i className="activity-dot green" /><span>Payment received – ₹150</span><time>3 hours ago</time></div>
                <div><i className="activity-dot amber" /><span>Admin created – Institute Admin</span><time>1 day ago</time></div>
              </div>
            </div>
            <div className="summary-panel status-panel">
              <div className="panel-heading"><span><ClipboardCheck size={18} /> Module Status</span></div>
              <div className="status-row"><StatusCheckIcon className="status-legend-svg" /><span>Previously covered in our design discussions</span></div>
              <div className="status-row warning"><StatusClockIcon className="status-legend-svg" /><span>Still to design / verify</span></div>
            </div>
          </section>
            </>
          )}
        </div>
      </main>
    </div>
    </div>
  );
}
