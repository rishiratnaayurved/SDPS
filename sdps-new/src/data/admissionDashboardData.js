export const admissionNavigation = [
  { label: 'Overview', path: '/admission-dashboard', icon: 'OV' },
  { label: 'New Enquiries', path: '/admission-dashboard/enquiries', icon: 'EN' },
  { label: 'Applications', path: '/admission-dashboard/applications', icon: 'AP' },
  { label: 'Applicant Details', path: '/admission-dashboard/applicants/DEMO-APP-001', icon: 'DT' },
  { label: 'Document Verification', path: '/admission-dashboard/documents', icon: 'DC' },
  { label: 'Application Status', path: '/admission-dashboard/status', icon: 'ST' },
  { label: 'Approved Applications', path: '/admission-dashboard/approved', icon: 'OK' },
  { label: 'Rejected Applications', path: '/admission-dashboard/rejected', icon: 'RJ' },
  { label: 'Admission Reports', path: '/admission-dashboard/reports', icon: 'RE' },
  { label: 'Admission Settings', path: '/admission-dashboard/settings', icon: 'SE' },
]

export const admissionClasses = [
  'Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4',
  'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
]

export const initialDemoApplicants = [
  {
    id: 'DEMO-ENQ-001',
    className: 'Nursery',
    stage: 'Enquiry',
    status: 'new-enquiry',
    documents: 'not-reviewed',
    note: 'DEMO enquiry record only',
  },
  {
    id: 'DEMO-ENQ-002',
    className: 'Class 1',
    stage: 'Enquiry',
    status: 'new-enquiry',
    documents: 'not-reviewed',
    note: 'DEMO enquiry record only',
  },
  {
    id: 'DEMO-APP-001',
    className: 'Class 3',
    stage: 'Application',
    status: 'pending-verification',
    documents: 'not-reviewed',
    note: 'No documents attached',
  },
  {
    id: 'DEMO-APP-002',
    className: 'Class 6',
    stage: 'Application',
    status: 'under-review',
    documents: 'not-reviewed',
    note: 'No documents attached',
  },
  {
    id: 'DEMO-APP-003',
    className: 'Class 9',
    stage: 'Application',
    status: 'under-review',
    documents: 'not-reviewed',
    note: 'No documents attached',
  },
]

export const statusLabels = {
  'new-enquiry': 'DEMO • New enquiry',
  'pending-verification': 'DEMO • Pending verification',
  'under-review': 'DEMO • Under review',
  'approved-preview': 'DEMO • Approval preview (not official)',
  'rejected-preview': 'DEMO • Rejection preview (not official)',
}

export const documentLabels = {
  'not-reviewed': 'DEMO • Not reviewed',
  'preview-noted': 'DEMO • Review note only — not verified',
}

export const admissionPages = {
  enquiries: {
    title: 'New Enquiries',
    description: 'Search and filter synthetic enquiry records. They are not real applicants or submitted enquiries.',
  },
  applications: {
    title: 'Admission Applications',
    description: 'Review sample application records. No real application has been submitted through this preview.',
  },
  details: {
    title: 'Applicant Details',
    description: 'Synthetic applicant details only; no student or parent personal information is displayed.',
  },
  documents: {
    title: 'Document Verification',
    description: 'Document status controls are demo notes only. No documents are attached or verified.',
  },
  status: {
    title: 'Application Status',
    description: 'Change a sample status in temporary demo state. No official admission decision is made.',
  },
  approved: {
    title: 'Approved Applications',
    description: 'This page lists only DEMO approval previews. These are not official approvals or admission confirmations.',
  },
  rejected: {
    title: 'Rejected Applications',
    description: 'This page lists only DEMO rejection previews. These are not official decisions.',
  },
  reports: {
    title: 'Admission Reports',
    description: 'Counts summarize the synthetic demo records in this browser session; they are not school reports.',
  },
  settings: {
    title: 'Admission Settings',
    description: 'Admissions configuration is read-only until authentication and backend integration are implemented.',
  },
}
