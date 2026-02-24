import PageHeader from '../components/PageHeader'
import PageCard from '../components/PageCard'

function Home() {
  return (
    <div className="page-content">
      <PageHeader
        title="Welcome"
        subtitle="Your app with flexible page navigation. Add or remove pages from the tab via Manage pages."
      />
      <div className="page-cards">
        <PageCard title="Get started">
          <p className="page-card-text">
            Use the navigation above to move between Home, About, and Contact. Open <strong>Manage pages</strong> (on the right) to add Dashboard, Settings, or Profile to the bar.
          </p>
        </PageCard>
        <PageCard title="How it works">
          <ul className="page-list">
            <li>Main tabs are always visible in the top bar.</li>
            <li>Extra pages can be added from Manage pages and appear in the same bar.</li>
            <li>Remove them anytime from Manage pages to keep the nav clean.</li>
          </ul>
        </PageCard>
      </div>
    </div>
  )
}

export default Home
