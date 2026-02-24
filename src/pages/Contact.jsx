import PageHeader from '../components/PageHeader'
import PageCard from '../components/PageCard'

function Contact() {
  return (
    <div className="page-content">
      <PageHeader
        title="Contact"
        subtitle="Get in touch. We’re here to help."
      />
      <div className="page-cards">
        <PageCard title="Ways to reach us">
          <ul className="page-list page-list--contact">
            <li><span className="page-list-label">Email</span> hello@example.com</li>
            <li><span className="page-list-label">Support</span> support@example.com</li>
            <li><span className="page-list-label">Office</span> 123 Demo Street</li>
          </ul>
        </PageCard>
        <PageCard title="Response time">
          <p className="page-card-text">
            We typically respond within 24 hours. For urgent requests, use the support email.
          </p>
        </PageCard>
      </div>
    </div>
  )
}

export default Contact
