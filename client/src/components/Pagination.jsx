const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination || pagination.pages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= pagination.pages; i++) {
    pages.push(i);
  }

  return (
    <nav className="d-flex justify-content-center mt-4">
      <ul className="pagination">
        <li className={`page-item ${pagination.page === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(pagination.page - 1)}>Previous</button>
        </li>
        {pages.map(page => (
          <li key={page} className={`page-item ${pagination.page === page ? 'active' : ''}`}>
            <button className="page-link" onClick={() => onPageChange(page)}>{page}</button>
          </li>
        ))}
        <li className={`page-item ${pagination.page === pagination.pages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(pagination.page + 1)}>Next</button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
