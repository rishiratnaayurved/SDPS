import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { Home } from '../pages/Home'
import { About } from '../pages/About'
import { Academics } from '../pages/Academics'
import { Admissions } from '../pages/Admissions'
import { AiEducation } from '../pages/AiEducation'
import { SmartClassrooms } from '../pages/SmartClassrooms'
import { Facilities } from '../pages/Facilities'
import { Scholarships } from '../pages/Scholarships'
import { Contact } from '../pages/Contact'
import { AllClasses } from '../pages/AllClasses'
import { LoginPage } from '../pages/LoginPage'
import { AdminLayout } from '../layouts/AdminLayout'
import { AdminDashboard } from '../pages/AdminDashboard'
import { TeacherLayout } from '../layouts/TeacherLayout'
import { TeacherWorkspace } from '../pages/TeacherWorkspace'
import { ParentLayout } from '../layouts/ParentLayout'
import { ParentWorkspace } from '../pages/ParentWorkspace'
import { AdmissionLayout } from '../layouts/AdmissionLayout'
import { AdmissionWorkspace } from '../pages/AdmissionWorkspace'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="academics" element={<Academics />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="ai-education" element={<AiEducation />} />
          <Route path="smart-classrooms" element={<SmartClassrooms />} />
          <Route path="facilities" element={<Facilities />} />
          <Route path="scholarships" element={<Scholarships />} />
          <Route path="contact" element={<Contact />} />
          <Route path="all-classes" element={<AllClasses />} />
          <Route path="classes/:slug" element={<AllClasses />} />
          <Route path="admin-login" element={<LoginPage role="Admin" />} />
          <Route path="teacher-login" element={<LoginPage role="Teacher" />} />
          <Route path="parent-login" element={<LoginPage role="Parent" preview />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
        <Route path="teacher" element={<TeacherLayout />}>
          <Route index element={<TeacherWorkspace />} />
          <Route path="profile" element={<TeacherWorkspace pageKey="profile" />} />
          <Route path="classes" element={<TeacherWorkspace pageKey="classes" />} />
          <Route path="students" element={<TeacherWorkspace pageKey="students" />} />
          <Route path="attendance" element={<TeacherWorkspace pageKey="attendance" />} />
          <Route path="homework" element={<TeacherWorkspace pageKey="homework" />} />
          <Route path="classwork" element={<TeacherWorkspace pageKey="classwork" />} />
          <Route path="marks" element={<TeacherWorkspace pageKey="marks" />} />
          <Route path="progress" element={<TeacherWorkspace pageKey="progress" />} />
          <Route path="notices" element={<TeacherWorkspace pageKey="notices" />} />
        </Route>
        <Route path="parent" element={<ParentLayout />}>
          <Route index element={<ParentWorkspace />} />
          <Route path="profile" element={<ParentWorkspace pageKey="profile" />} />
          <Route path="children" element={<ParentWorkspace pageKey="children" />} />
          <Route path="student-profile" element={<ParentWorkspace pageKey="studentProfile" />} />
          <Route path="attendance" element={<ParentWorkspace pageKey="attendance" />} />
          <Route path="entry-exit" element={<ParentWorkspace pageKey="entryExit" />} />
          <Route path="homework" element={<ParentWorkspace pageKey="homework" />} />
          <Route path="classwork" element={<ParentWorkspace pageKey="classwork" />} />
          <Route path="results" element={<ParentWorkspace pageKey="results" />} />
          <Route path="progress" element={<ParentWorkspace pageKey="progress" />} />
          <Route path="remarks" element={<ParentWorkspace pageKey="remarks" />} />
          <Route path="fees" element={<ParentWorkspace pageKey="fees" />} />
          <Route path="payments" element={<ParentWorkspace pageKey="payments" />} />
          <Route path="receipts" element={<ParentWorkspace pageKey="receipts" />} />
          <Route path="notices" element={<ParentWorkspace pageKey="notices" />} />
        </Route>
        <Route path="admission-dashboard" element={<AdmissionLayout />}>
          <Route index element={<AdmissionWorkspace />} />
          <Route path="enquiries" element={<AdmissionWorkspace pageKey="enquiries" />} />
          <Route path="applications" element={<AdmissionWorkspace pageKey="applications" />} />
          <Route path="applicants/:applicantId" element={<AdmissionWorkspace pageKey="details" />} />
          <Route path="documents" element={<AdmissionWorkspace pageKey="documents" />} />
          <Route path="status" element={<AdmissionWorkspace pageKey="status" />} />
          <Route path="approved" element={<AdmissionWorkspace pageKey="approved" />} />
          <Route path="rejected" element={<AdmissionWorkspace pageKey="rejected" />} />
          <Route path="reports" element={<AdmissionWorkspace pageKey="reports" />} />
          <Route path="settings" element={<AdmissionWorkspace pageKey="settings" />} />
        </Route>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="students" element={<AdminDashboard pageKey="students" />} />
          <Route path="teachers" element={<AdminDashboard pageKey="teachers" />} />
          <Route path="parents" element={<AdminDashboard pageKey="parents" />} />
          <Route path="admissions" element={<AdminDashboard pageKey="admissions" />} />
          <Route path="classes" element={<AdminDashboard pageKey="classes" />} />
          <Route path="attendance" element={<AdminDashboard pageKey="attendance" />} />
          <Route path="homework" element={<AdminDashboard pageKey="homework" />} />
          <Route path="examinations" element={<AdminDashboard pageKey="examinations" />} />
          <Route path="fees" element={<AdminDashboard pageKey="fees" />} />
          <Route path="scholarships" element={<AdminDashboard pageKey="scholarships" />} />
          <Route path="notices" element={<AdminDashboard pageKey="notices" />} />
          <Route path="reports" element={<AdminDashboard pageKey="reports" />} />
          <Route path="settings" element={<AdminDashboard pageKey="settings" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
