import PageHeader from '../components/PageHeader'
import PageCard from '../components/PageCard'

function Dashboard() {
  return (
    <div className="page-content">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your activity and key metrics."
      />
      <div className="page-stats">
        <div className="page-stat">
          <span className="page-stat-value">24</span>
          <span className="page-stat-label">Items</span>
        </div>
        <div className="page-stat">
          <span className="page-stat-value">12</span>
          <span className="page-stat-label">Active</span>
        </div>
        <div className="page-stat">
          <span className="page-stat-value">98%</span>
          <span className="page-stat-label">Complete</span>
        </div>
      </div>
      <div className="page-cards">
        <PageCard title="Recent activity">
          <p className="page-card-text">
            Your latest updates and tasks appear here. This page was added to the navigation via Manage pages.
          </p>
        </PageCard>
      </div>
    </div>
  )
}

export default Dashboard
