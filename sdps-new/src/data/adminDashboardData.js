export const adminNavigation = [
  { label: 'Overview', path: '/admin', icon: 'OV' },
  { label: 'Students', path: '/admin/students', icon: 'ST' },
  { label: 'Teachers', path: '/admin/teachers', icon: 'TE' },
  { label: 'Parents', path: '/admin/parents', icon: 'PA' },
  { label: 'Admissions', path: '/admin/admissions', icon: 'AD' },
  { label: 'Classes & Sections', path: '/admin/classes', icon: 'CL' },
  { label: 'Attendance', path: '/admin/attendance', icon: 'AT' },
  { label: 'Homework', path: '/admin/homework', icon: 'HW' },
  { label: 'Exams & Results', path: '/admin/examinations', icon: 'EX' },
  { label: 'Fee Management', path: '/admin/fees', icon: 'FE' },
  { label: 'Scholarships', path: '/admin/scholarships', icon: 'SH' },
  { label: 'Notices', path: '/admin/notices', icon: 'NO' },
  { label: 'Reports', path: '/admin/reports', icon: 'RE' },
  { label: 'Settings', path: '/admin/settings', icon: 'SE' },
]

export const adminPageConfig = {
  students: {
    title: 'Student Management',
    description: 'A frontend preview of student record management.',
    columns: ['Demo record', 'Class', 'Status'],
    rows: [
      ['DEMO RECORD 001', 'Sample class', 'DEMO ONLY'],
      ['DEMO RECORD 002', 'Sample class', 'DEMO ONLY'],
      ['DEMO RECORD 003', 'Sample class', 'DEMO ONLY'],
    ],
    filterOptions: ['All statuses', 'DEMO ONLY'],
  },
  teachers: {
    title: 'Teacher Management',
    description: 'A frontend preview of teacher record management.',
    columns: ['Demo record', 'Assignment', 'Status'],
    rows: [
      ['DEMO RECORD 001', 'Sample assignment', 'DEMO ONLY'],
      ['DEMO RECORD 002', 'Sample assignment', 'DEMO ONLY'],
    ],
    filterOptions: ['All statuses', 'DEMO ONLY'],
  },
  parents: {
    title: 'Parent Management',
    description: 'A frontend preview of parent record management.',
    columns: ['Demo record', 'Relationship', 'Status'],
    rows: [
      ['DEMO RECORD 001', 'Sample relationship', 'DEMO ONLY'],
      ['DEMO RECORD 002', 'Sample relationship', 'DEMO ONLY'],
    ],
    filterOptions: ['All statuses', 'DEMO ONLY'],
  },
  admissions: {
    title: 'Admission Management',
    description: 'Admission enquiry management will be available after secure services are implemented.',
    emptyTitle: 'No admission enquiries connected',
    emptyDescription: 'This preview does not accept or confirm admissions. Connect an approved admissions service before managing enquiries.',
    columns: ['Enquiry', 'Class', 'Status'],
  },
  classes: {
    title: 'Class & Section Management',
    description: 'A workspace for school-approved class and section setup.',
    emptyTitle: 'No class records configured',
    emptyDescription: 'School-approved sections and enrollment data have not been connected.',
    columns: ['Class', 'Section', 'Students'],
  },
  attendance: {
    title: 'Attendance Management',
    description: 'Attendance records are not connected in this frontend preview.',
    emptyTitle: 'No attendance records',
    emptyDescription: 'No student attendance information is shown or stored here.',
    columns: ['Date', 'Class', 'Attendance'],
  },
  homework: {
    title: 'Homework Management',
    description: 'A preview of the homework administration workspace.',
    emptyTitle: 'No homework published',
    emptyDescription: 'Approved homework content will appear here after a school service is connected.',
    columns: ['Assignment', 'Class', 'Due date'],
  },
  examinations: {
    title: 'Examinations & Results',
    description: 'Examination planning and results workspace preview.',
    emptyTitle: 'No examination data',
    emptyDescription: 'No dates, marks, or student results are displayed in this preview.',
    columns: ['Assessment', 'Class', 'Status'],
  },
  fees: {
    title: 'Fee Management',
    description: 'Fee management interface preview; no payment service is connected.',
    emptyTitle: 'No fee or payment records',
    emptyDescription: 'No balances, payment data, or payment actions are available in this frontend.',
    columns: ['Record', 'Class', 'Status'],
  },
  scholarships: {
    title: 'Scholarship Management',
    description: 'A workspace preview for administering approved scholarship programmes.',
    emptyTitle: 'No scholarship applications',
    emptyDescription: 'No applicant or award records are connected.',
    columns: ['Application', 'Programme', 'Status'],
  },
  notices: {
    title: 'Notices',
    description: 'A preview of the school notice management workspace.',
    emptyTitle: 'No notices created',
    emptyDescription: 'No notice has been published from this preview.',
    columns: ['Notice', 'Audience', 'Status'],
  },
  reports: {
    title: 'Reports',
    description: 'Reporting tools will require authorized, connected school data.',
    emptyTitle: 'Reports are not available',
    emptyDescription: 'No reports can be generated until secure data services are connected.',
    columns: ['Report', 'Period', 'Status'],
  },
  settings: {
    title: 'Admin Settings',
    description: 'Configuration is unavailable until admin authentication and backend services are implemented.',
    emptyTitle: 'Settings are not connected',
    emptyDescription: 'This preview does not save account, school, or system settings.',
    columns: ['Setting', 'Value', 'Status'],
  },
}

export const overviewMetrics = [
  { label: 'Total students', value: '1,248', change: 'DEMO figure', icon: 'ST' },
  { label: 'Total teachers', value: '54', change: 'DEMO figure', icon: 'TE' },
  { label: 'Total parents', value: '1,106', change: 'DEMO figure', icon: 'PA' },
  { label: 'New admission enquiries', value: '18', change: 'DEMO figure', icon: 'AD' },
]

export const demoActivities = [
  'DEMO • Sample student record updated',
  'DEMO • Sample notice draft prepared',
  'DEMO • Sample attendance view opened',
]
