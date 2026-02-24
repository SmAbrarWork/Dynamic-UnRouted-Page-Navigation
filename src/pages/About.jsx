import PageHeader from '../components/PageHeader'
import PageCard from '../components/PageCard'

function About() {
  return (
    <div className="page-content">
      <PageHeader
        title="About"
        subtitle="Built with React and React Router. Navigation is dynamic and user-friendly."
      />
      <div className="page-cards">
        <PageCard title="This app">
          <p className="page-card-text">
            A simple React app that demonstrates dynamic page navigation. Pages can be added to or removed from the main tab from a single Manage page, so the navigation grows with your needs.
          </p>
        </PageCard>
        <PageCard title="Tech">
          <ul className="page-list">
            <li>React 18</li>
            <li>React Router v6</li>
            <li>Vite</li>
          </ul>
        </PageCard>
      </div>
    </div>
  )
}

export default About
