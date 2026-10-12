import { useRef, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Staff dashboard for the admin routes declared in App.tsx. */
export default function AdminDashboardPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)

  return (
    <div ref={rootRef}>
      <style>{`
        @media (min-width: 992px) {
          .admin-container { padding-left: 21rem; }
        }
      `}</style>

      <header className="header navbar navbar-expand bg-light border-bottom border-light shadow fixed-top" data-scroll-header="">
        <div className="container-fluid pe-lg-4">
          <div className="d-flex align-items-center">
            <a href="/admin/dashboard" className="navbar-brand flex-shrink-0 py-1 py-lg-2">
              <img src="/assets/img/logo.svg" width={47} alt="Silicon" />
              Silicon
            </a>
            <span className="badge bg-primary">Admin</span>
          </div>
          <div className="d-flex align-items-center w-100">
            <ul className="navbar-nav d-none d-lg-flex" style={{ paddingLeft: '11.75rem' }}>
              <li className="nav-item">
                <a href="/" className="nav-link">
                  <i className="bx bx-desktop opacity-70 fs-lg me-1"></i>
                  View site
                </a>
              </li>
              <li className="nav-item">
                <a href="/contact" className="nav-link">
                  <i className="bx bx-envelope opacity-70 fs-lg me-1"></i>
                  Inbox
                </a>
              </li>
            </ul>
            <button
              type="button"
              className="navbar-toggler d-block d-lg-none ms-auto me-4"
              data-bs-toggle="offcanvas"
              data-bs-target="#adminNav"
              aria-controls="adminNav"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="form-check form-switch mode-switch pe-lg-1 ms-lg-auto" data-bs-toggle="mode">
              <input type="checkbox" className="form-check-input" id="theme-mode" />
              <label className="form-check-label d-none d-sm-block d-lg-none d-xl-block" htmlFor="theme-mode">Light</label>
              <label className="form-check-label d-none d-sm-block d-lg-none d-xl-block" htmlFor="theme-mode">Dark</label>
            </div>
            <div className="dropdown ms-3 d-none d-lg-block">
              <button type="button" className="btn btn-sm btn-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
                <i className="bx bx-user fs-5 lh-1 me-1"></i>
                Staff
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><h6 className="dropdown-header">Admin</h6></li>
                <li><a className="dropdown-item" href="/profile">Profile</a></li>
                <li><a className="dropdown-item" href="/settings">Settings</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <a className="dropdown-item d-flex align-items-center" href="/admin/login">
                    <i className="bx bx-log-out opacity-70 me-2"></i>
                    Sign out
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>

      <aside data-bs-theme="dark">
        <div
          id="adminNav"
          className="offcanvas-lg offcanvas-start d-flex flex-column position-fixed top-0 start-0 vh-100 bg-dark border-end-lg"
          style={{ width: '21rem', zIndex: 1045 }}
        >
          <div className="offcanvas-header d-none d-lg-flex justify-content-start">
            <a href="/admin/dashboard" className="navbar-brand text-dark d-none d-lg-flex py-0">
              <img src="/assets/img/logo.svg" width={47} alt="Silicon" />
              Silicon
            </a>
            <span className="badge bg-primary d-none d-lg-inline-block">Admin</span>
          </div>
          <div className="offcanvas-header d-block d-lg-none border-bottom">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h5 className="d-lg-none mb-0">Admin menu</h5>
              <button type="button" className="btn-close d-lg-none" data-bs-dismiss="offcanvas" data-bs-target="#adminNav" aria-label="Close"></button>
            </div>
            <div className="list-group list-group-flush mx-n4">
              <a href="/" className="list-group-item list-group-item-action d-flex align-items-center border-0 py-2 px-4">
                <i className="bx bx-desktop fs-lg opacity-80 me-2"></i>
                View site
              </a>
              <a href="/admin/login" className="list-group-item list-group-item-action d-flex align-items-center border-0 py-2 px-4">
                <i className="bx bx-log-out fs-lg opacity-80 me-2"></i>
                Sign out
              </a>
            </div>
          </div>
          <div
            className="offcanvas-body swiper scrollbar-hover overflow-hidden w-100 p-4"
            data-swiper-options={`{
              "direction": "vertical",
              "slidesPerView": "auto",
              "freeMode": true,
              "scrollbar": { "el": ".swiper-scrollbar" },
              "mousewheel": true
            }`}
          >
            <div className="swiper-wrapper">
              <div className="swiper-slide h-auto">
                <h3 className="fs-lg">Workspace</h3>
                <div className="list-group list-group-flush border-bottom pb-3 mb-4 mx-n4">
                  <a href="/admin/dashboard" className="list-group-item list-group-item-action border-0 py-2 px-4 active">Dashboard</a>
                  <a href="/admin/calendar" className="list-group-item list-group-item-action border-0 py-2 px-4">Calendar</a>
                  <a href="/admin/tables" className="list-group-item list-group-item-action border-0 py-2 px-4">Tables</a>
                  <a href="/admin/analytics" className="list-group-item list-group-item-action border-0 py-2 px-4">Analytics</a>
                  <a href="/admin/signin" className="list-group-item list-group-item-action border-0 py-2 px-4">Academy sign-in</a>
                </div>
                <h3 className="fs-lg">Public site</h3>
                <div className="list-group list-group-flush border-bottom pb-3 mb-4 mx-n4">
                  <a href="/" className="list-group-item list-group-item-action border-0 py-2 px-4">Home</a>
                  <a href="/about" className="list-group-item list-group-item-action border-0 py-2 px-4">About</a>
                  <a href="/services" className="list-group-item list-group-item-action border-0 py-2 px-4">Services</a>
                  <a href="/prices" className="list-group-item list-group-item-action border-0 py-2 px-4">Prices</a>
                  <a href="/events" className="list-group-item list-group-item-action border-0 py-2 px-4">Events</a>
                  <a href="/academy" className="list-group-item list-group-item-action border-0 py-2 px-4">Academy</a>
                  <a href="/contact" className="list-group-item list-group-item-action border-0 py-2 px-4">Contact</a>
                </div>
                <h3 className="fs-lg">Accounts</h3>
                <div className="list-group list-group-flush mx-n4">
                  <a href="/profile" className="list-group-item list-group-item-action border-0 py-2 px-4">Profiles</a>
                  <a href="/purchases" className="list-group-item list-group-item-action border-0 py-2 px-4">Purchases</a>
                  <a href="/register" className="list-group-item list-group-item-action border-0 py-2 px-4">Registrations</a>
                </div>
              </div>
            </div>
            <div className="swiper-scrollbar end-0"></div>
          </div>
        </div>
      </aside>

      <main className="admin-container pt-5">
        <div className="container-fluid px-xxl-5 px-lg-4 pt-4 pt-lg-5 pb-5">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-3">
              <li className="breadcrumb-item">
                <a href="/">
                  <i className="bx bx-home-alt fs-lg me-1"></i>
                  Site
                </a>
              </li>
              <li className="breadcrumb-item"><a href="/admin/dashboard">Admin</a></li>
              <li className="breadcrumb-item active" aria-current="page">Dashboard</li>
            </ol>
          </nav>

          <div className="d-sm-flex align-items-end justify-content-between mt-2 mb-4">
            <div className="me-4">
              <h1 className="pb-1">Dashboard</h1>
              <p className="text-muted fs-lg mb-2">Overview of Silicon Medical Center — events, academy, and contact requests.</p>
            </div>
            <div className="btn-group">
              <a href="/admin/calendar" className="btn btn-primary">
                <i className="bx bx-calendar fs-lg me-1"></i>
                Open calendar
              </a>
              <button type="button" className="btn btn-primary dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false">
                <span className="visually-hidden">More actions</span>
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><a className="dropdown-item" href="/form-contact">Contact form</a></li>
                <li><a className="dropdown-item" href="/admin/tables">Data tables</a></li>
                <li><a className="dropdown-item" href="/admin/analytics">Analytics</a></li>
              </ul>
            </div>
          </div>

          <div className="alert d-flex alert-primary" role="alert">
            <i className="bx bx-bell lead me-3"></i>
            <div>
              3 new contact requests from the <a href="/form-contact" className="alert-link">contact form</a>. Review them before today’s clinic hours.
            </div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-sm-6 col-xl-3">
              <div className="card border-0 shadow-sm card-hover h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h5 className="card-title mb-0">Events</h5>
                    <span className="badge bg-faded-primary text-primary">Live</span>
                  </div>
                  <p className="display-6 mb-1">12</p>
                  <p className="card-text fs-sm text-muted mb-3">Published posts on /events</p>
                  <a className="btn btn-sm btn-primary" href="/events">Manage events</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-xl-3">
              <div className="card border-0 shadow-sm card-hover h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h5 className="card-title mb-0">Calendar</h5>
                    <span className="badge bg-faded-success text-success">Today</span>
                  </div>
                  <p className="display-6 mb-1">8</p>
                  <p className="card-text fs-sm text-muted mb-3">Appointments this week</p>
                  <a className="btn btn-sm btn-primary" href="/admin/calendar">Open calendar</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-xl-3">
              <div className="card border-0 shadow-sm card-hover h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h5 className="card-title mb-0">Academy</h5>
                    <span className="badge bg-faded-info text-info">Courses</span>
                  </div>
                  <p className="display-6 mb-1">46</p>
                  <p className="card-text fs-sm text-muted mb-3">Active enrollments</p>
                  <a className="btn btn-sm btn-primary" href="/academy">View academy</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-xl-3">
              <div className="card border-0 shadow-sm card-hover h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h5 className="card-title mb-0">Inquiries</h5>
                    <span className="badge bg-faded-warning text-warning">New</span>
                  </div>
                  <p className="display-6 mb-1">19</p>
                  <p className="card-text fs-sm text-muted mb-3">Open contact messages</p>
                  <a className="btn btn-sm btn-primary" href="/contact">Open contacts</a>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-xl-8">
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <div className="d-flex flex-wrap align-items-center justify-content-between mb-3">
                    <h2 className="h5 mb-2 mb-sm-0">Recent events</h2>
                    <div className="input-group" style={{ maxWidth: '16rem' }}>
                      <span className="input-group-text">
                        <i className="bx bx-search"></i>
                      </span>
                      <input type="search" className="form-control" id="admin-search" placeholder="Search events" />
                    </div>
                  </div>
                  <div className="table-responsive">
                    <table className="table table-striped align-middle mb-0">
                      <thead>
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">Event</th>
                          <th scope="col">Page</th>
                          <th scope="col">Status</th>
                          <th scope="col">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">1</th>
                          <td>Heart health screening</td>
                          <td><a href="/event/1">/event/1</a></td>
                          <td><span className="badge bg-success">Published</span></td>
                          <td>Sep 12</td>
                        </tr>
                        <tr>
                          <th scope="row">2</th>
                          <td>Pediatric wellness day</td>
                          <td><a href="/event/2">/event/2</a></td>
                          <td><span className="badge bg-warning">Draft</span></td>
                          <td>Sep 18</td>
                        </tr>
                        <tr>
                          <th scope="row">3</th>
                          <td>Academy orientation</td>
                          <td><a href="/academy">/academy</a></td>
                          <td><span className="badge bg-info">Scheduled</span></td>
                          <td>Sep 22</td>
                        </tr>
                        <tr>
                          <th scope="row">4</th>
                          <td>Pricing update webinar</td>
                          <td><a href="/prices">/prices</a></td>
                          <td><span className="badge bg-secondary">Archived</span></td>
                          <td>Aug 30</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <nav className="mt-4" aria-label="Events pagination">
                    <ul className="pagination mb-0">
                      <li className="page-item">
                        <a className="page-link" href="#events-table">
                          <i className="bx bx-chevron-left ms-n1 me-1"></i>
                          Prev
                        </a>
                      </li>
                      <li className="page-item disabled d-sm-none">
                        <span className="page-link text-body">1 / 3</span>
                      </li>
                      <li className="page-item active d-none d-sm-block" aria-current="page">
                        <span className="page-link">1<span className="visually-hidden">(current)</span></span>
                      </li>
                      <li className="page-item d-none d-sm-block">
                        <a className="page-link" href="#events-table">2</a>
                      </li>
                      <li className="page-item d-none d-sm-block">
                        <a className="page-link" href="#events-table">3</a>
                      </li>
                      <li className="page-item">
                        <a className="page-link" href="#events-table">
                          Next
                          <i className="bx bx-chevron-right me-n1 ms-1"></i>
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>

            <div className="col-xl-4">
              <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h5 mb-3">Capacity this week</h2>
                  <div className="fs-sm mb-2">Clinic appointments — 78%</div>
                  <div className="progress mb-3" style={{ height: '4px' }}>
                    <div className="progress-bar bg-gradient-primary" role="progressbar" style={{ width: '78%' }} aria-valuenow={78} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                  <div className="fs-sm mb-2">Event registrations — 55%</div>
                  <div className="progress mb-3" style={{ height: '4px' }}>
                    <div className="progress-bar bg-success" role="progressbar" style={{ width: '55%' }} aria-valuenow={55} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                  <div className="fs-sm mb-2">Academy seats — 40%</div>
                  <div className="progress" style={{ height: '4px' }}>
                    <div className="progress-bar bg-info" role="progressbar" style={{ width: '40%' }} aria-valuenow={40} aria-valuemin={0} aria-valuemax={100}></div>
                  </div>
                </div>
              </div>

              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h2 className="h5 mb-3">Latest inquiries</h2>
                  <div className="list-group list-group-flush">
                    <a className="list-group-item list-group-item-action px-0" href="/form-contact">
                      <div className="d-flex justify-content-between">
                        <span>Cardiology consult</span>
                        <span className="badge bg-danger">Urgent</span>
                      </div>
                      <small className="text-muted">From /form-contact · 12 min ago</small>
                    </a>
                    <a className="list-group-item list-group-item-action px-0" href="/contact">
                      <div className="d-flex justify-content-between">
                        <span>Insurance question</span>
                        <span className="badge bg-faded-primary text-primary">Open</span>
                      </div>
                      <small className="text-muted">From /contact · 1 hr ago</small>
                    </a>
                    <a className="list-group-item list-group-item-action px-0" href="/prices">
                      <div className="d-flex justify-content-between">
                        <span>Family plan quote</span>
                        <span className="badge bg-success">Replied</span>
                      </div>
                      <small className="text-muted">From /prices · Yesterday</small>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <a href="#top" className="btn-scroll-top" data-scroll="">
        <span className="btn-scroll-top-tooltip text-muted fs-sm me-2">Top</span>
        <i className="btn-scroll-top-icon bx bx-chevron-up"></i>
      </a>
    </div>
  )
}
