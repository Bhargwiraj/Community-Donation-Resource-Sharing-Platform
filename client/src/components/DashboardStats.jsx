const DashboardStats = ({ stats }) => {
  return (
    <div className="row g-3 mb-4">
      {stats.map((stat, index) => (
        <div className={`col-md-${stat.colSize || 3} col-sm-6`} key={index}>
          <div className={`card border-0 shadow-sm h-100 rounded-3`} style={{ borderLeft: `4px solid ${stat.color || '#198754'}` }}>
            <div className="card-body d-flex align-items-center">
              <div className={`rounded-circle p-3 me-3`} style={{ backgroundColor: `${stat.color || '#198754'}20` }}>
                <span style={{ fontSize: '1.5rem', color: stat.color || '#198754' }}>{stat.icon}</span>
              </div>
              <div>
                <h3 className="mb-0 fw-bold">{stat.value}</h3>
                <small className="text-muted">{stat.label}</small>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
