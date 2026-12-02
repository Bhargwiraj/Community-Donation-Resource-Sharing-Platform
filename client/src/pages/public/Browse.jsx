import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getItems } from '../../services/api';
import ItemCard from '../../components/ItemCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import Pagination from '../../components/Pagination';
import { FaSearch, FaFilter, FaRedo, FaBoxOpen } from 'react-icons/fa';

const categories = ['All', 'Books', 'Clothes', 'Stationery', 'Household', 'Electronics', 'Toys', 'Other'];
const conditions = ['All', 'New', 'Like New', 'Good', 'Usable'];

const Browse = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filters state
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [condition, setCondition] = useState(searchParams.get('condition') || 'All');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [page, setPage] = useState(parseInt(searchParams.get('page') || '1', 10));

  // Data state
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1, limit: 12 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch items whenever filters or page changes
  useEffect(() => {
    const fetchDonations = async () => {
      try {
        setLoading(true);
        setError('');

        const params = {
          page,
          limit: 12,
          status: 'Available',
          sort
        };

        if (search.trim()) params.search = search.trim();
        if (category && category !== 'All') params.category = category;
        if (city.trim()) params.city = city.trim();
        if (condition && condition !== 'All') params.condition = condition;

        const res = await getItems(params);
        if (res.data?.success) {
          setItems(res.data.items || []);
          setPagination(res.data.pagination || { total: 0, page: 1, pages: 1 });
        }
      } catch (err) {
        console.error('Failed to load items:', err);
        setError('Failed to fetch donation items from the server.');
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();

    // Sync to URL
    const newParams = {};
    if (search.trim()) newParams.search = search.trim();
    if (category && category !== 'All') newParams.category = category;
    if (city.trim()) newParams.city = city.trim();
    if (condition && condition !== 'All') newParams.condition = condition;
    if (sort !== 'newest') newParams.sort = sort;
    if (page > 1) newParams.page = page;
    setSearchParams(newParams, { replace: true });

  }, [search, category, city, condition, sort, page]);

  // Reset filters
  const handleReset = () => {
    setSearch('');
    setCategory('All');
    setCity('');
    setCondition('All');
    setSort('newest');
    setPage(1);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
  };

  return (
    <div className="browse-page py-4 bg-light">
      <div className="container">
        {/* Page Title & Search Bar */}
        <div className="bg-white rounded-4 shadow-sm p-4 mb-4 border">
          <div className="row align-items-center g-3">
            <div className="col-lg-5">
              <h2 className="fw-bold mb-1">Browse Available Donations</h2>
              <p className="text-muted small mb-0">
                Discover {pagination.total || 0} items waiting for a second life in local communities
              </p>
            </div>
            
            <div className="col-lg-7">
              <form onSubmit={handleSearchSubmit} className="d-flex gap-2">
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <FaSearch className="text-muted" />
                  </span>
                  <input
                    type="text"
                    className="form-control border-start-0 ps-0"
                    placeholder="Search by item name or keywords (e.g. books, jacket, desk)..."
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  />
                  {search && (
                    <button 
                      className="btn btn-outline-secondary" 
                      type="button" 
                      onClick={() => { setSearch(''); setPage(1); }}
                    >
                      ✕
                    </button>
                  )}
                </div>
                <button type="submit" className="btn btn-success px-4 fw-medium flex-shrink-0">
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Filters and Items Grid */}
        <div className="row g-4">
          {/* Filters Sidebar */}
          <div className="col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: '80px', zIndex: 10 }}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="fw-bold mb-0 d-flex align-items-center">
                  <FaFilter className="me-2 text-success" size={16} /> Filters
                </h5>
                <button 
                  onClick={handleReset} 
                  className="btn btn-sm btn-link text-decoration-none text-muted p-0 d-flex align-items-center"
                >
                  <FaRedo className="me-1 small" /> Reset
                </button>
              </div>

              {/* Category */}
              <div className="mb-4">
                <label className="form-label fw-semibold small text-muted text-uppercase">Category</label>
                <div className="d-flex flex-wrap gap-1">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => { setCategory(cat); setPage(1); }}
                      className={`btn btn-sm rounded-pill mb-1 ${
                        category === cat ? 'btn-success text-white' : 'btn-outline-light text-dark border'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* City / Location */}
              <div className="mb-4">
                <label className="form-label fw-semibold small text-muted text-uppercase">City / Location</label>
                <input
                  type="text"
                  className="form-control form-control-sm rounded-3"
                  placeholder="e.g. Delhi, Mumbai, Bangalore..."
                  value={city}
                  onChange={(e) => { setCity(e.target.value); setPage(1); }}
                />
              </div>

              {/* Condition */}
              <div className="mb-4">
                <label className="form-label fw-semibold small text-muted text-uppercase">Item Condition</label>
                <select 
                  className="form-select form-select-sm rounded-3"
                  value={condition}
                  onChange={(e) => { setCondition(e.target.value); setPage(1); }}
                >
                  {conditions.map((cond) => (
                    <option key={cond} value={cond}>{cond}</option>
                  ))}
                </select>
              </div>

              {/* Sort By */}
              <div>
                <label className="form-label fw-semibold small text-muted text-uppercase">Sort By</label>
                <select 
                  className="form-select form-select-sm rounded-3"
                  value={sort}
                  onChange={(e) => { setSort(e.target.value); setPage(1); }}
                >
                  <option value="newest">Newest Listed First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="title">Title (A - Z)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Items Content */}
          <div className="col-lg-9">
            {/* Active filters pill list */}
            {(category !== 'All' || city || condition !== 'All' || search) && (
              <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                <span className="small text-muted">Active filters:</span>
                {search && (
                  <span className="badge bg-white text-dark border rounded-pill px-3 py-2 shadow-sm">
                    Keyword: "{search}" <button onClick={() => setSearch('')} className="btn-close ms-2" style={{ fontSize: '9px' }}></button>
                  </span>
                )}
                {category !== 'All' && (
                  <span className="badge bg-white text-dark border rounded-pill px-3 py-2 shadow-sm">
                    Category: {category} <button onClick={() => setCategory('All')} className="btn-close ms-2" style={{ fontSize: '9px' }}></button>
                  </span>
                )}
                {city && (
                  <span className="badge bg-white text-dark border rounded-pill px-3 py-2 shadow-sm">
                    City: {city} <button onClick={() => setCity('')} className="btn-close ms-2" style={{ fontSize: '9px' }}></button>
                  </span>
                )}
                {condition !== 'All' && (
                  <span className="badge bg-white text-dark border rounded-pill px-3 py-2 shadow-sm">
                    Condition: {condition} <button onClick={() => setCondition('All')} className="btn-close ms-2" style={{ fontSize: '9px' }}></button>
                  </span>
                )}
              </div>
            )}

            {loading ? (
              <LoadingSpinner />
            ) : error ? (
              <div className="alert alert-danger rounded-4 p-4 text-center">
                <p className="mb-0 fw-semibold">{error}</p>
                <button onClick={handleReset} className="btn btn-sm btn-outline-danger mt-2">Reset Search</button>
              </div>
            ) : items.length === 0 ? (
              <div className="card border-0 shadow-sm rounded-4 text-center py-5 px-3 bg-white">
                <FaBoxOpen size={56} className="text-muted mb-3 mx-auto" />
                <h4 className="fw-bold text-dark">No matching donations found</h4>
                <p className="text-muted small mx-auto mb-4" style={{ maxWidth: '420px' }}>
                  We couldn't find any available items matching your current filters. Try searching with a different keyword or reset filters.
                </p>
                <div>
                  <button onClick={handleReset} className="btn btn-success rounded-pill px-4">
                    Clear All Filters
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="row g-4">
                  {items.map((item) => (
                    <div className="col-md-6 col-lg-4" key={item._id}>
                      <ItemCard item={item} />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <Pagination pagination={pagination} onPageChange={(p) => setPage(p)} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Browse;
