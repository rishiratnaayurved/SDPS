export const parentNavigation = [
  { label: 'Overview', path: '/parent', icon: 'OV' },
  { label: 'Parent Profile', path: '/parent/profile', icon: 'PR' },
  { label: 'My Children', path: '/parent/children', icon: 'CH' },
  { label: 'Student Profile', path: '/parent/student-profile', icon: 'ST' },
  { label: 'Attendance', path: '/parent/attendance', icon: 'AT' },
  { label: 'Entry & Exit Records', path: '/parent/entry-exit', icon: 'EN' },
  { label: 'Homework', path: '/parent/homework', icon: 'HW' },
  { label: 'Classwork', path: '/parent/classwork', icon: 'CW' },
  { label: 'Examination Results', path: '/parent/results', icon: 'EX' },
  { label: 'Progress Reports', path: '/parent/progress', icon: 'PR' },
  { label: 'Teacher Remarks', path: '/parent/remarks', icon: 'TR' },
  { label: 'Fee Details', path: '/parent/fees', icon: 'FE' },
  { label: 'Payment History', path: '/parent/payments', icon: 'PH' },
  { label: 'Fee Receipts', path: '/parent/receipts', icon: 'RC' },
  { label: 'School Notices', path: '/parent/notices', icon: 'NO' },
]

export const demoChildren = [
  { id: 'demo-child-001', label: 'DEMO Child 001', group: 'DEMO Group A' },
  { id: 'demo-child-002', label: 'DEMO Child 002', group: 'DEMO Group B' },
]

export const demoChildSummaries = {
  'demo-child-001': {
    present: 18,
    absent: 1,
    pendingHomework: 2,
    homework: [
      { id: 'demo-hw-001', title: 'DEMO • Reading practice', status: 'DEMO • Pending' },
      { id: 'demo-hw-002', title: 'DEMO • Number practice', status: 'DEMO • In progress' },
    ],
    classwork: [
      { id: 'demo-cw-001', title: 'DEMO • Guided reading activity', status: 'DEMO • In class' },
      { id: 'demo-cw-002', title: 'DEMO • Practice worksheet', status: 'DEMO • Review' },
    ],
  },
  'demo-child-002': {
    present: 17,
    absent: 2,
    pendingHomework: 1,
    homework: [
      { id: 'demo-hw-003', title: 'DEMO • Vocabulary practice', status: 'DEMO • Pending' },
    ],
    classwork: [
      { id: 'demo-cw-003', title: 'DEMO • Class discussion activity', status: 'DEMO • In class' },
    ],
  },
}

export const parentPages = {
  profile: {
    title: 'Parent Profile',
    description: 'Parent account preview. No real parent identity or contact information is connected.',
  },
  children: {
    title: 'My Children',
    description: 'Select a sample child to preview child-specific dashboard sections. These are synthetic demo profiles.',
  },
  studentProfile: {
    title: 'Student Profile',
    description: 'A privacy-conscious profile preview with no actual student personal information.',
  },
  attendance: {
    title: 'Attendance',
    description: 'Sample attendance values are illustrative only and are not school attendance records.',
  },
  entryExit: {
    title: 'Entry & Exit Records',
    description: 'Entry and exit tracking is not connected. No student movement or timestamps are shown.',
  },
  homework: {
    title: 'Homework',
    description: 'Sample assignments are shown as DEMO only and are not issued by SDPS.',
  },
  classwork: {
    title: 'Classwork',
    description: 'Sample classwork items are illustrative and are not connected to a classroom.',
  },
  results: {
    title: 'Examination Results',
    description: 'No examination results are connected. This page does not display sample marks.',
  },
  progress: {
    title: 'Progress Reports',
    description: 'No progress reports are connected. Actual reports require authorized school data.',
  },
  remarks: {
    title: 'Teacher Remarks',
    description: 'No teacher remarks are connected. No teacher identities or comments are fabricated.',
  },
  fees: {
    title: 'Fee Details',
    description: 'No fee schedule or balance is connected. No amounts are shown in this preview.',
  },
  payments: {
    title: 'Payment History',
    description: 'No payment service or transaction data is connected.',
  },
  receipts: {
    title: 'Fee Receipts',
    description: 'No receipts are available. This preview does not create, confirm, or download payment receipts.',
  },
  notices: {
    title: 'School Notices',
    description: 'No school notice feed or notifications are connected.',
  },
}
