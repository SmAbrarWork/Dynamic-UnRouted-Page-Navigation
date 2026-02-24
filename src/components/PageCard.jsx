function PageCard({ title, children, className = '' }) {
  return (
    <section className={`page-card ${className}`.trim()}>
      {title && <h2 className="page-card-title">{title}</h2>}
      {children}
    </section>
  )
}

export default PageCard
