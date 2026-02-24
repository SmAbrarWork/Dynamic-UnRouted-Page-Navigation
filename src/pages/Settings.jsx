import PageHeader from '../components/PageHeader'
import PageCard from '../components/PageCard'

function Settings() {
  return (
    <div className="page-content">
      <PageHeader
        title="Settings"
        subtitle="Configure your preferences and app behavior."
      />
      <div className="page-cards">
        <PageCard title="Preferences">
          <ul className="page-list">
            <li><span className="page-list-label">Theme</span> System default</li>
            <li><span className="page-list-label">Language</span> English</li>
            <li><span className="page-list-label">Notifications</span> On</li>
          </ul>
        </PageCard>
        <PageCard title="Data">
          <p className="page-card-text">
            Your data is stored locally. Clear cache or export data from the options below when needed.
          </p>
        </PageCard>
      </div>
    </div>
  )
}

export default Settings
