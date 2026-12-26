import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ManagementLayout } from '../layouts/ManagementLayout'
import { PublicLayout } from '../layouts/PublicLayout'
import { AboutPage, CategoriesPage, ContactPage, HomePage, NotFoundPage, SearchPage, StorePage } from '../pages/PublicPages'
import { ManagementPage } from '../pages/ManagementPages'

const adminPages = ['inventory', 'sales', 'purchases', 'suppliers', 'customers', 'staff', 'expenses', 'reports', 'settings']
const pharmacistPages = ['prescriptions', 'dispensing', 'approvals']

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="store" element={<StorePage />} />
        </Route>
        <Route element={<ManagementLayout audience="Admin" basePath="/admin" />}>
          <Route path="admin" element={<ManagementPage section="overview" audience="Admin" />} />
          {adminPages.map((section) => <Route key={section} path={`admin/${section}`} element={<ManagementPage section={section} audience="Admin" />} />)}
        </Route>
        <Route element={<ManagementLayout audience="Pharmacist" basePath="/pharmacist" />}>
          {pharmacistPages.map((section) => <Route key={section} path={`pharmacist/${section}`} element={<ManagementPage section={section} audience="Pharmacist" />} />)}
        </Route>
        <Route element={<ManagementLayout audience="Customer" basePath="/account" />}>
          <Route path="account" element={<ManagementPage section="account" audience="Customer" />} />
          <Route path="account/orders" element={<ManagementPage section="orders" audience="Customer" />} />
        </Route>
        <Route path="/not-found" element={<PublicLayout />}><Route index element={<NotFoundPage />} /></Route>
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
