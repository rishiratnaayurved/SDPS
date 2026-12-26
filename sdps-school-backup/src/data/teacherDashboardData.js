export const teacherNavigation = [
  { label: 'Overview', path: '/teacher', icon: 'OV' },
  { label: 'My Profile', path: '/teacher/profile', icon: 'PR' },
  { label: 'Assigned Classes', path: '/teacher/classes', icon: 'CL' },
  { label: 'Student List', path: '/teacher/students', icon: 'ST' },
  { label: 'Attendance', path: '/teacher/attendance', icon: 'AT' },
  { label: 'Homework', path: '/teacher/homework', icon: 'HW' },
  { label: 'Classwork', path: '/teacher/classwork', icon: 'CW' },
  { label: 'Marks Entry', path: '/teacher/marks', icon: 'MK' },
  { label: 'Progress Reports', path: '/teacher/progress', icon: 'PR' },
  { label: 'Teacher Notices', path: '/teacher/notices', icon: 'NO' },
]

export const teacherClasses = [
  { id: 'group-a', label: 'DEMO • Assigned Group A' },
  { id: 'group-b', label: 'DEMO • Assigned Group B' },
]

export const demoLearners = [
  { id: 'DEMO-STU-001', classId: 'group-a' },
  { id: 'DEMO-STU-002', classId: 'group-a' },
  { id: 'DEMO-STU-003', classId: 'group-a' },
  { id: 'DEMO-STU-004', classId: 'group-b' },
  { id: 'DEMO-STU-005', classId: 'group-b' },
  { id: 'DEMO-STU-006', classId: 'group-b' },
]

export const teacherPages = {
  profile: {
    title: 'My Profile',
    description: 'Teacher profile preview. No real teacher identity or profile data is connected.',
  },
  classes: {
    title: 'My Assigned Classes',
    description: 'Only illustrative class groups are shown. Actual teacher assignments require authenticated school data.',
  },
  students: {
    title: 'Student List',
    description: 'Sample learner IDs are generated for this demo only; no real student details are displayed.',
  },
  attendance: {
    title: 'Attendance Management',
    description: 'Select a demo class and choose statuses to preview the attendance interface. Changes are not saved.',
  },
  homework: {
    title: 'Homework Management',
    description: 'Prepare a local preview of a homework draft. Nothing is published or stored.',
  },
  classwork: {
    title: 'Classwork Management',
    description: 'Prepare a local preview of a classwork draft. Nothing is published or stored.',
  },
  marks: {
    title: 'Marks Entry',
    description: 'Enter sample values to preview the form. Marks are not saved or associated with real learners.',
  },
  progress: {
    title: 'Student Progress Reports',
    description: 'Progress reports require approved, authorized student data and are unavailable in this demo.',
  },
  notices: {
    title: 'Teacher Notices',
    description: 'Notice board preview. School-issued notices are not connected.',
  },
}

export const teacherDemoActivities = [
  'DEMO • Sample class list opened',
  'DEMO • Attendance preview viewed',
  'DEMO • Homework draft preview prepared',
]
