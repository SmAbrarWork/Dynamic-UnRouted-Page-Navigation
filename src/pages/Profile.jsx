import PageHeader from '../components/PageHeader'
import PageCard from '../components/PageCard'

function Profile() {
  return (
    <div className="page-content">
      <PageHeader
        title="Profile"
        subtitle="Your account and profile information."
      />
      <div className="page-profile-hero">
        <div className="page-profile-avatar">JD</div>
        <div className="page-profile-info">
          <strong className="page-profile-name">Jane Doe</strong>
          <span className="page-profile-email">jane@example.com</span>
        </div>
      </div>
      <div className="page-cards">
        <PageCard title="Account">
          <ul className="page-list">
            <li><span className="page-list-label">Member since</span> Jan 2024</li>
            <li><span className="page-list-label">Plan</span> Pro</li>
          </ul>
        </PageCard>
      </div>
    </div>
  )
}

export default Profile
