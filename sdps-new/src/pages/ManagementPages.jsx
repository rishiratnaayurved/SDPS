import { Link } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import { PageIntro } from '../components/PageIntro'

const pages = {
  overview: ['Admin Dashboard', 'A starting point for store operations. No inventory, sales, purchases, customers, or staff records are connected.', 'Store data is not connected'],
  inventory: ['Inventory Dashboard', 'Product and batch inventory will appear after verified catalogue and stock data are connected.', 'No inventory records'],
  sales: ['Sales & Billing', 'Sales, invoices, returns, and payment status are not connected. This preview cannot create orders or payments.', 'No sales records'],
  purchases: ['Purchases', 'Purchase orders and received stock will appear after supplier and purchase workflows are connected.', 'No purchase records'],
  suppliers: ['Suppliers', 'Supplier information has not been provided or connected.', 'No supplier records'],
  customers: ['Customers', 'Customer records require a future authenticated backend connection.', 'No customer records'],
  staff: ['Staff', 'Staff identities and role assignments are not configured.', 'No staff records'],
  expenses: ['Expenses', 'Expense tracking is not connected.', 'No expense records'],
  reports: ['Reports', 'Reports will require connected, verified store data.', 'No reports available'],
  settings: ['Store settings', 'Store settings and business information have not been supplied or connected.', 'Settings are not configured'],
  prescriptions: ['Prescription review', 'Prescription records are not connected. Any future review must be performed manually by an appropriately authorized pharmacist.', 'No prescription records'],
  dispensing: ['Dispensing review', 'No dispensing workflow is connected. Prescription-required items must not be dispensed without valid prescription review and pharmacist verification.', 'No dispensing records'],
  approvals: ['Pharmacist approval records', 'Approval history is not connected. This preview does not approve prescriptions or record pharmacist decisions.', 'No approval records'],
  account: ['Customer Portal', 'Authentication and customer account data are not connected.', 'No customer account connected'],
  orders: ['Order history', 'Order history is not connected. This preview cannot place orders or process payments.', 'No order history available'],
}

const adminShortcuts = [['Inventory', '/admin/inventory'], ['Sales and billing', '/admin/sales'], ['Purchases', '/admin/purchases'], ['Reports', '/admin/reports']]
export function ManagementPage({ section, audience }) {
  const [title, description, emptyTitle] = pages[section] ?? pages.overview
  const isDashboard = audience === 'Admin' && section === 'overview'
  const metrics = ['Total products', 'Available stock', 'Low stock alerts', 'Expiring soon']

  return (
    <>
      <PageIntro eyebrow={`${audience} workspace`} title={title}>{description}</PageIntro>
      {isDashboard ? (
        <>
          <div aria-label="Dashboard metrics awaiting store data" className="metric-grid">
            {metrics.map((label) => <article className="metric-card card" key={label}><span>{label}</span><strong>{'\u2014'}</strong><small>Awaiting verified data</small></article>)}
          </div>
          <EmptyState icon="○" title={emptyTitle} description="Dashboard metrics are intentionally blank until real store data is connected." />
          <section className="workspace-shortcuts"><h2>Workspace sections</h2><div className="shortcut-grid">{adminShortcuts.map(([label, to]) => <Link className="shortcut-card card" key={to} to={to}><span>{label}</span><span aria-hidden="true">{'\u2192'}</span></Link>)}</div></section>
        </>
      ) : (
        <EmptyState icon={section === 'prescriptions' || section === 'dispensing' || section === 'approvals' ? '+' : '○'} title={emptyTitle} description={description} />
      )}
    </>
  )
}
