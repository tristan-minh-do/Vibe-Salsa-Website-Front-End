import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/portfolio-courses.html. Original HTML was not modified. */
export default function PortfolioCoursesPage(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      <style>{"\n      .page-loading {\n        position: fixed;\n        top: 0;\n        right: 0;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        -webkit-transition: all .4s .2s ease-in-out;\n        transition: all .4s .2s ease-in-out;\n        background-color: #fff;\n        opacity: 0;\n        visibility: hidden;\n        z-index: 9999;\n      }\n      [data-bs-theme=\"dark\"] .page-loading {\n        background-color: #0b0f19;\n      }\n      .page-loading.active {\n        opacity: 1;\n        visibility: visible;\n      }\n      .page-loading-inner {\n        position: absolute;\n        top: 50%;\n        left: 0;\n        width: 100%;\n        text-align: center;\n        -webkit-transform: translateY(-50%);\n        transform: translateY(-50%);\n        -webkit-transition: opacity .2s ease-in-out;\n        transition: opacity .2s ease-in-out;\n        opacity: 0;\n      }\n      .page-loading.active > .page-loading-inner {\n        opacity: 1;\n      }\n      .page-loading-inner > span {\n        display: block;\n        font-size: 1rem;\n        font-weight: normal;\n        color: #9397ad;\n      }\n      [data-bs-theme=\"dark\"] .page-loading-inner > span {\n        color: #fff;\n        opacity: .6;\n      }\n      .page-spinner {\n        display: inline-block;\n        width: 2.75rem;\n        height: 2.75rem;\n        margin-bottom: .75rem;\n        vertical-align: text-bottom;\n        border: .15em solid #b4b7c9;\n        border-right-color: transparent;\n        border-radius: 50%;\n        -webkit-animation: spinner .75s linear infinite;\n        animation: spinner .75s linear infinite;\n      }\n      [data-bs-theme=\"dark\"] .page-spinner {\n        border-color: rgba(255,255,255,.4);\n        border-right-color: transparent;\n      }\n      @-webkit-keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n    "}</style>


    {/* Page loading spinner */}
    


    {/* Page wrapper for sticky footer */}
    {/* Wraps everything except footer to push footer to the bottom of the page if there is little content */}
    <main className={"page-wrapper"}>


      {/* Navbar */}
      {/* Remove "navbar-sticky" class to make navigation bar scrollable with the page */}
      <header className={"header navbar navbar-expand-lg bg-light navbar-sticky"}>
        <div className={"container px-3"}>
          <a href={"landing-online-courses.html"} className={"navbar-brand pe-3"}>
            <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
            Silicon
          </a>
          <div id={"navbarNav"} className={"offcanvas offcanvas-end"}>
            <div className={"offcanvas-header border-bottom"}>
              <h5 className={"offcanvas-title"}>Menu</h5>
              <button type={"button"} className={"btn-close"} data-bs-dismiss={"offcanvas"} aria-label={"Close"}></button>
            </div>
            <div className={"offcanvas-body"}>
              <ul className={"navbar-nav me-auto mb-2 mb-lg-0"}>
                <li className={"nav-item dropdown"}>
                  <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Landings</a>
                  <div className={"dropdown-menu p-0"}>
                    <div className={"d-lg-flex"}>
                      <div className={"mega-dropdown-column d-flex justify-content-center align-items-center rounded-3 rounded-end-0 px-0"} style={{ "margin": "-1px", "backgroundColor": "#f3f6ff" }}>
                        <img src={"/assets/img/landings.jpg"} alt={"Landings"} />
                      </div>
                      <div className={"mega-dropdown-column pt-lg-3 pb-lg-4"} style={{ "--si-mega-dropdown-column-width": "15rem" } as CSSProperties}>
                        <ul className={"list-unstyled mb-0"}>
                          <li><a href={"index.html"} className={"dropdown-item"}>Template Intro Page</a></li>
                          <li><a href={"landing-mobile-app-showcase-v1.html"} className={"dropdown-item"}>Mobile App Showcase v.1</a></li>
                          <li><a href={"landing-mobile-app-showcase-v2.html"} className={"dropdown-item"}>Mobile App Showcase v.2</a></li>
                          <li><a href={"landing-mobile-app-showcase-v3.html"} className={"dropdown-item"}>Mobile App Showcase v.3<span className={"badge bg-success ms-2"}>New</span></a></li>
                          <li><a href={"landing-product.html"} className={"dropdown-item d-flex align-items-center"}>Product Landing</a></li>
                          <li><a href={"landing-saas-v1.html"} className={"dropdown-item"}>SaaS v.1</a></li>
                          <li><a href={"landing-saas-v2.html"} className={"dropdown-item"}>SaaS v.2</a></li>
                          <li><a href={"landing-saas-v3.html"} className={"dropdown-item"}>SaaS v.3</a></li>
                          <li><a href={"landing-saas-v4.html"} className={"dropdown-item"}>SaaS v.4</a></li>
                          <li><a href={"landing-saas-v5.html"} className={"dropdown-item"}>SaaS v.5<span className={"badge bg-success ms-2"}>New</span></a></li>
                        </ul>
                      </div>
                      <div className={"mega-dropdown-column pt-lg-3 pb-lg-4"}>
                        <ul className={"list-unstyled mb-0"}>
                          <li><a href={"landing-startup.html"} className={"dropdown-item d-flex align-items-center"}>Startup</a></li>
                          <li><a href={"landing-financial.html"} className={"dropdown-item"}>Financial Consulting</a></li>
                          <li><a href={"landing-online-courses.html"} className={"dropdown-item"}>Online Courses</a></li>
                          <li><a href={"landing-medical.html"} className={"dropdown-item"}>Medical</a></li>
                          <li><a href={"landing-software-dev-agency-v1.html"} className={"dropdown-item"}>Software Dev Agency v.1</a></li>
                          <li><a href={"landing-software-dev-agency-v2.html"} className={"dropdown-item"}>Software Dev Agency v.2</a></li>
                          <li><a href={"landing-software-dev-agency-v3.html"} className={"dropdown-item"}>Software Dev Agency v.3</a></li>
                          <li><a href={"landing-conference.html"} className={"dropdown-item"}>Conference</a></li>
                          <li><a href={"landing-digital-agency.html"} className={"dropdown-item"}>Digital Agency</a></li>
                          <li><a href={"landing-blog.html"} className={"dropdown-item"}>Blog Homepage</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"nav-item dropdown"}>
                  <a href={"#"} className={"nav-link dropdown-toggle active"} data-bs-toggle={"dropdown"}>Pages</a>
                  <div className={"dropdown-menu"}>
                    <div className={"d-lg-flex pt-lg-3"}>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"px-3 mb-2"}>About</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"about-v1.html"} className={"dropdown-item py-1"}>About v.1</a></li>
                          <li><a href={"about-v2.html"} className={"dropdown-item py-1"}>About v.2</a></li>
                          <li><a href={"about-v3.html"} className={"dropdown-item py-1"}>About v.3</a></li>
                        </ul>
                        <h6 className={"px-3 mb-2"}>Blog</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"blog-list-with-sidebar.html"} className={"dropdown-item py-1"}>List View with Sidebar</a></li>
                          <li><a href={"blog-grid-with-sidebar.html"} className={"dropdown-item py-1"}>Grid View with Sidebar</a></li>
                          <li><a href={"blog-list-no-sidebar.html"} className={"dropdown-item py-1"}>List View no Sidebar</a></li>
                          <li><a href={"blog-grid-no-sidebar.html"} className={"dropdown-item py-1"}>Grid View no Sidebar</a></li>
                          <li><a href={"blog-simple-feed.html"} className={"dropdown-item py-1"}>Simple Feed</a></li>
                          <li><a href={"blog-single.html"} className={"dropdown-item py-1"}>Single Post</a></li>
                          <li><a href={"blog-podcast.html"} className={"dropdown-item py-1"}>Podcast</a></li>
                        </ul>
                      </div>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"px-3 mb-2"}>Portfolio</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"portfolio-grid.html"} className={"dropdown-item py-1"}>Grid View</a></li>
                          <li><a href={"portfolio-list.html"} className={"dropdown-item py-1"}>List View</a></li>
                          <li><a href={"portfolio-slider.html"} className={"dropdown-item py-1"}>Slider View</a></li>
                          <li><a href={"portfolio-courses.html"} className={"dropdown-item py-1"}>Courses</a></li>
                          <li><a href={"portfolio-single-project.html"} className={"dropdown-item py-1"}>Single Project</a></li>
                          <li><a href={"portfolio-single-course.html"} className={"dropdown-item py-1"}>Single Course</a></li>
                        </ul>
                        <h6 className={"px-3 mb-2"}>Services</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"services-v1.html"} className={"dropdown-item py-1"}>Services v.1</a></li>
                          <li><a href={"services-v2.html"} className={"dropdown-item py-1"}>Services v.2</a></li>
                          <li><a href={"services-single-v1.html"} className={"dropdown-item py-1"}>Service Details v.1</a></li>
                          <li><a href={"services-single-v2.html"} className={"dropdown-item py-1"}>Service Details v.2</a></li>
                        </ul>
                      </div>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"px-3 mb-2"}>Pricing</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"pricing.html"} className={"dropdown-item py-1"}>Pricing Page</a></li>
                        </ul>
                        <h6 className={"px-3 mb-2"}>Contacts</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"contacts-v1.html"} className={"dropdown-item py-1"}>Contacts v.1</a></li>
                          <li><a href={"contacts-v2.html"} className={"dropdown-item py-1"}>Contacts v.2</a></li>
                          <li><a href={"contacts-v3.html"} className={"dropdown-item py-1"}>Contacts v.3</a></li>
                        </ul>
                        <h6 className={"px-3 mb-2"}>Specialty</h6>
                        <ul className={"list-unstyled"}>
                          <li><a href={"404-v1.html"} className={"dropdown-item py-1"}>404 Error v.1</a></li>
                          <li><a href={"404-v2.html"} className={"dropdown-item py-1"}>404 Error v.2</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"nav-item dropdown"}>
                  <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Account</a>
                  <ul className={"dropdown-menu"}>
                    <li><a href={"account-details.html"} className={"dropdown-item"}>Account Details</a></li>
                    <li><a href={"account-security.html"} className={"dropdown-item"}>Security</a></li>
                    <li><a href={"account-notifications.html"} className={"dropdown-item"}>Notifications</a></li>
                    <li><a href={"account-messages.html"} className={"dropdown-item"}>Messages</a></li>
                    <li><a href={"account-saved-items.html"} className={"dropdown-item"}>Saved Items</a></li>
                    <li><a href={"account-collections.html"} className={"dropdown-item"}>My Collections</a></li>
                    <li><a href={"account-payment.html"} className={"dropdown-item"}>Payment Details</a></li>
                    <li><a href={"account-signin.html"} className={"dropdown-item"}>Sign In</a></li>
                    <li><a href={"account-signup.html"} className={"dropdown-item"}>Sign Up</a></li>
                  </ul>
                </li>
                <li className={"nav-item"}>
                  <a href={"components/typography.html"} className={"nav-link"}>UI Kit</a>
                </li>
                <li className={"nav-item"}>
                  <a href={"docs/getting-started.html"} className={"nav-link"}>Docs</a>
                </li>
              </ul>
            </div>
            <div className={"offcanvas-header border-top"}>
              <a href={"https://themes.getbootstrap.com/product/silicon-business-technology-template-ui-kit/"} className={"btn btn-primary w-100"} target={"_blank"} rel={"noopener"}>
                <i className={"bx bx-cart fs-4 lh-1 me-1"}></i>
                 Buy now
              </a>
            </div>      
          </div>
          <div className={"form-check form-switch mode-switch pe-lg-1 ms-auto me-4"} data-bs-toggle={"mode"}>
            <input type={"checkbox"} className={"form-check-input"} id={"theme-mode"} />
            <label className={"form-check-label d-none d-sm-block"} htmlFor={"theme-mode"}>Light</label>
            <label className={"form-check-label d-none d-sm-block"} htmlFor={"theme-mode"}>Dark</label>
          </div>
          <button type={"button"} className={"navbar-toggler"} data-bs-toggle={"offcanvas"} data-bs-target={"#navbarNav"} aria-controls={"navbarNav"} aria-expanded={"false"} aria-label={"Toggle navigation"}>
            <span className={"navbar-toggler-icon"}></span>
          </button>
          <a href={"https://themes.getbootstrap.com/product/silicon-business-technology-template-ui-kit/"} className={"btn btn-primary btn-sm fs-sm rounded d-none d-lg-inline-flex"} target={"_blank"} rel={"noopener"}>
            <i className={"bx bx-cart fs-5 lh-1 me-1"}></i>
             Buy now
          </a>
        </div>
      </header>


      {/* Page content */}
      <section className={"container"}>


        {/* Breadcrumb */}
        <nav className={"pt-4 mt-lg-3"} aria-label={"breadcrumb"}>
          <ol className={"breadcrumb mb-0"}>
            <li className={"breadcrumb-item"}>
              <a href={"landing-online-courses.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
            </li>
            <li className={"breadcrumb-item active"} aria-current={"page"}>Courses</li>
          </ol>
        </nav>


        {/* Page title + Filters */}
        <div className={"d-lg-flex align-items-center justify-content-between py-4 mt-lg-2"}>
          <h1 className={"me-3"}>Courses</h1>
          <div className={"d-md-flex mb-3"}>
            <select className={"form-select me-md-4 mb-2 mb-md-0"} style={{ "minWidth": "240px" }}>
              <option value={"All"}>All categories</option>
              <option value={"Web Development"}>Web Development</option>
              <option value={"Mobile Development"}>Mobile Development</option>
              <option value={"Programming"}>Programming</option>
              <option value={"Game Development"}>Game Development</option>
              <option value={"Software Testing"}>Software Testing</option>
              <option value={"Software Engineering"}>Software Engineering</option>
              <option value={"Network & Security"}>Network & Security</option>
            </select>
            <div className={"position-relative"} style={{ "minWidth": "300px" }}>
              <input type={"text"} className={"form-control pe-5"} placeholder={"Search courses"} />
              <i className={"bx bx-search text-nav fs-lg position-absolute top-50 end-0 translate-middle-y me-3"}></i>
            </div>
          </div>
        </div>


        {/* Courses grid */}
        <div className={"row row-cols-1 row-cols-sm-2 row-cols-lg-3 gx-3 gx-md-4 mt-n2 mt-sm-0"}>

          {/* Item */}
          <div className={"col pb-1 pb-lg-3 mb-4"}>
            <article className={"card h-100 border-0 shadow-sm"}>
              <div className={"position-relative"}>
                <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                <span className={"badge bg-success position-absolute top-0 start-0 zindex-2 mt-3 ms-3"}>Best Seller</span>
                <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                  <i className={"bx bx-bookmark"}></i>
                </a>
                <img src={"/assets/img/portfolio/courses/01.jpg"} className={"card-img-top"} alt={"Image"} />
              </div>
              <div className={"card-body pb-3"}>
                <h3 className={"h5 mb-2"}>
                  <a href={"portfolio-single-course.html"}>Fullstack Web Developer Course from Scratch</a>
                </h3>
                <p className={"fs-sm mb-2"}>By Albert Flores</p>
                <p className={"fs-lg fw-semibold text-primary mb-0"}>$12.50</p>
              </div>
              <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                <div className={"d-flex align-items-center me-4"}>
                  <i className={"bx bx-time fs-xl me-1"}></i>
                  220 hours
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-like fs-xl me-1"}></i>
                  94% (4.2K)
                </div>
              </div>
            </article>
          </div>

          {/* Item */}
          <div className={"col pb-1 pb-lg-3 mb-4"}>
            <article className={"card h-100 border-0 shadow-sm"}>
              <div className={"position-relative"}>
                <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                  <i className={"bx bx-bookmark"}></i>
                </a>
                <img src={"/assets/img/portfolio/courses/02.jpg"} className={"card-img-top"} alt={"Image"} />
              </div>
              <div className={"card-body pb-3"}>
                <h3 className={"h5 mb-2"}>
                  <a href={"portfolio-single-course.html"}>HTML, CSS, JavaScript Web Developer</a>
                </h3>
                <p className={"fs-sm mb-2"}>By Jenny Wilson & Marvin McKinney</p>
                <p className={"fs-lg fw-semibold text-primary mb-0"}>$15.99</p>
              </div>
              <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                <div className={"d-flex align-items-center me-4"}>
                  <i className={"bx bx-time fs-xl me-1"}></i>
                  160 hours
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-like fs-xl me-1"}></i>
                  92% (3.1K)
                </div>
              </div>
            </article>
          </div>

          {/* Item */}
          <div className={"col pb-1 pb-lg-3 mb-4"}>
            <article className={"card h-100 border-0 shadow-sm"}>
              <div className={"position-relative"}>
                <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                <span className={"badge bg-danger position-absolute top-0 start-0 zindex-2 mt-3 ms-3"}>Sale!</span>
                <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                  <i className={"bx bx-bookmark"}></i>
                </a>
                <img src={"/assets/img/portfolio/courses/03.jpg"} className={"card-img-top"} alt={"Image"} />
              </div>
              <div className={"card-body pb-3"}>
                <h3 className={"h5 mb-2"}>
                  <a href={"portfolio-single-course.html"}>HTML, CSS, JavaScript Web Developer</a>
                </h3>
                <p className={"fs-sm mb-2"}>By Robert Fox</p>
                <p className={"text-muted mb-0"}><span className={"fs-lg fw-semibold text-danger me-2"}>$9.99</span><del>$44.99</del></p>
              </div>
              <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                <div className={"d-flex align-items-center me-4"}>
                  <i className={"bx bx-time fs-xl me-1"}></i>
                  210 hours
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-like fs-xl me-1"}></i>
                  98% (2.7K)
                </div>
              </div>
            </article>
          </div>

          {/* Item */}
          <div className={"col pb-1 pb-lg-3 mb-4"}>
            <article className={"card h-100 border-0 shadow-sm"}>
              <div className={"position-relative"}>
                <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                  <i className={"bx bx-bookmark"}></i>
                </a>
                <img src={"/assets/img/portfolio/courses/04.jpg"} className={"card-img-top"} alt={"Image"} />
              </div>
              <div className={"card-body pb-3"}>
                <h3 className={"h5 mb-2"}>
                  <a href={"portfolio-single-course.html"}>iOS & Swift - The Complete iOS App Development Course</a>
                </h3>
                <p className={"fs-sm mb-2"}>By Marvin McKinney</p>
                <p className={"fs-lg fw-semibold text-primary mb-0"}>$15.99</p>
              </div>
              <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                <div className={"d-flex align-items-center me-4"}>
                  <i className={"bx bx-time fs-xl me-1"}></i>
                  170 hours
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-like fs-xl me-1"}></i>
                  95% (3.3K)
                </div>
              </div>
            </article>
          </div>

          {/* Item */}
          <div className={"col pb-1 pb-lg-3 mb-4"}>
            <article className={"card h-100 border-0 shadow-sm"}>
              <div className={"position-relative"}>
                <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                <span className={"badge bg-success position-absolute top-0 start-0 zindex-2 mt-3 ms-3"}>Best Seller</span>
                <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                  <i className={"bx bx-bookmark"}></i>
                </a>
                <img src={"/assets/img/portfolio/courses/05.jpg"} className={"card-img-top"} alt={"Image"} />
              </div>
              <div className={"card-body pb-3"}>
                <h3 className={"h5 mb-2"}>
                  <a href={"portfolio-single-course.html"}>Data Science & Machine Learning with Python</a>
                </h3>
                <p className={"fs-sm mb-2"}>By Esther Howard</p>
                <p className={"fs-lg fw-semibold text-primary mb-0"}>$19.75</p>
              </div>
              <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                <div className={"d-flex align-items-center me-4"}>
                  <i className={"bx bx-time fs-xl me-1"}></i>
                  150 hours
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-like fs-xl me-1"}></i>
                  96% (3.8K)
                </div>
              </div>
            </article>
          </div>

          {/* Item */}
          <div className={"col pb-1 pb-lg-3 mb-4"}>
            <article className={"card h-100 border-0 shadow-sm"}>
              <div className={"position-relative"}>
                <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                  <i className={"bx bx-bookmark"}></i>
                </a>
                <img src={"/assets/img/portfolio/courses/06.jpg"} className={"card-img-top"} alt={"Image"} />
              </div>
              <div className={"card-body pb-3"}>
                <h3 className={"h5 mb-2"}>
                  <a href={"portfolio-single-course.html"}>Creative CSS Drawing Course: Make Art With CSS</a>
                </h3>
                <p className={"fs-sm mb-2"}>By Robert Fox</p>
                <p className={"fs-lg fw-semibold text-primary mb-0"}>$17.99</p>
              </div>
              <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                <div className={"d-flex align-items-center me-4"}>
                  <i className={"bx bx-time fs-xl me-1"}></i>
                  110 hours
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-like fs-xl me-1"}></i>
                  92% (5.3K)
                </div>
              </div>
            </article>
          </div>

          {/* Item */}
          <div className={"col pb-1 pb-lg-3 mb-4"}>
            <article className={"card h-100 border-0 shadow-sm"}>
              <div className={"position-relative"}>
                <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                  <i className={"bx bx-bookmark"}></i>
                </a>
                <img src={"/assets/img/portfolio/courses/07.jpg"} className={"card-img-top"} alt={"Image"} />
              </div>
              <div className={"card-body pb-3"}>
                <h3 className={"h5 mb-2"}>
                  <a href={"portfolio-single-course.html"}>Blender Character Creator v2.0 for Video Games Design</a>
                </h3>
                <p className={"fs-sm mb-2"}>By Ralph Edwards</p>
                <p className={"fs-lg fw-semibold text-primary mb-0"}>$25.00</p>
              </div>
              <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                <div className={"d-flex align-items-center me-4"}>
                  <i className={"bx bx-time fs-xl me-1"}></i>
                  160 hours
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-like fs-xl me-1"}></i>
                  93% (4.5K)
                </div>
              </div>
            </article>
          </div>

          {/* Item */}
          <div className={"col pb-1 pb-lg-3 mb-4"}>
            <article className={"card h-100 border-0 shadow-sm"}>
              <div className={"position-relative"}>
                <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                <span className={"badge bg-danger position-absolute top-0 start-0 zindex-2 mt-3 ms-3"}>Sale!</span>
                <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                  <i className={"bx bx-bookmark"}></i>
                </a>
                <img src={"/assets/img/portfolio/courses/08.jpg"} className={"card-img-top"} alt={"Image"} />
              </div>
              <div className={"card-body pb-3"}>
                <h3 className={"h5 mb-2"}>
                  <a href={"portfolio-single-course.html"}>The Ultimate Guide to 2D Mobile Game Development with Unity</a>
                </h3>
                <p className={"fs-sm mb-2"}>By Albert Flores</p>
                <p className={"text-muted mb-0"}><span className={"fs-lg fw-semibold text-danger me-2"}>$12.99</span><del>$34.99</del></p>
              </div>
              <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                <div className={"d-flex align-items-center me-4"}>
                  <i className={"bx bx-time fs-xl me-1"}></i>
                  230 hours
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-like fs-xl me-1"}></i>
                  97% (4.1K)
                </div>
              </div>
            </article>
          </div>

          {/* Item */}
          <div className={"col pb-1 pb-lg-3 mb-4 d-sm-none d-lg-block"}>
            <article className={"card h-100 border-0 shadow-sm"}>
              <div className={"position-relative"}>
                <a href={"portfolio-single-course.html"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                  <i className={"bx bx-bookmark"}></i>
                </a>
                <img src={"/assets/img/portfolio/courses/09.jpg"} className={"card-img-top"} alt={"Image"} />
              </div>
              <div className={"card-body pb-3"}>
                <h3 className={"h5 mb-2"}>
                  <a href={"portfolio-single-course.html"}>Learn JMETER from Scratch on Live Apps-Performance Testing</a>
                </h3>
                <p className={"fs-sm mb-2"}>By Jenny Wilson</p>
                <p className={"fs-lg fw-semibold text-primary mb-0"}>$14.50</p>
              </div>
              <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                <div className={"d-flex align-items-center me-4"}>
                  <i className={"bx bx-time fs-xl me-1"}></i>
                  120 hours
                </div>
                <div className={"d-flex align-items-center"}>
                  <i className={"bx bx-like fs-xl me-1"}></i>
                  92% (3.8K)
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Pagination: Basic example */}
        <nav className={"pb-5"} aria-label={"Page navigation example"}>
          <ul className={"pagination justify-content-center"}>
            <li className={"page-item"}>
              <a href={"#"} className={"page-link"}>
                <i className={"bx bx-chevron-left ms-n1 me-1"}></i>
                Prev
              </a>
            </li>
            <li className={"page-item disabled d-sm-none"}>
              <span className={"page-link text-body"}>1 / 4</span>
            </li>
            <li className={"page-item active d-none d-sm-block"} aria-current={"page"}>
              <span className={"page-link"}>
                1
                <span className={"visually-hidden"}>(current)</span>
              </span>
            </li>
            <li className={"page-item d-none d-sm-block"}>
              <a href={"#"} className={"page-link"}>2</a>
            </li>
            <li className={"page-item d-none d-sm-block"}>
              <a href={"#"} className={"page-link"}>3</a>
            </li>
            <li className={"page-item d-none d-sm-block"}>
              <a href={"#"} className={"page-link"}>4</a>
            </li>
            <li className={"page-item"}>
              <a href={"#"} className={"page-link"}>
                Next
                <i className={"bx bx-chevron-right me-n1 ms-1"}></i>
              </a>
            </li>
          </ul>
        </nav>


        {/* Sign up CTA */}
        <div className={"bg-secondary rounded-3 my-2 my-md-4 my-lg-5 py-5 px-3 px-md-0"}>
          <div className={"row align-items-center"}>
            <div className={"col-md-5 offset-lg-1 text-center text-md-start ps-md-5 ps-lg-0 ps-xl-5 pb-2 pb-md-0 mb-4 mb-md-0"}>
              <p className={"lead mb-3"}>Ready to get started?</p>
              <h2 className={"h1 pb-2 pb-md-4"}>Take Your <span className={"text-primary"}>Skills</span> to the Next Level</h2>
              <a href={"#"} className={"btn btn-primary btn-lg"}>Sign up now!</a>
            </div>
            <div className={"col-lg-6 col-md-7"}>
              <div className={"d-table mx-auto"}>
                <img src={"/assets/img/landing/online-courses/steps/04-dark.svg"} className={"d-dark-mode-none"} width={380} alt={"Illustration"} />
                <img src={"/assets/img/landing/online-courses/steps/04-light.svg"} className={"d-none d-dark-mode-block"} width={380} alt={"Illustration"} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer pt-5 pb-4 pb-lg-5"}>
      <div className={"container pt-lg-4"}>
        <div className={"row pb-5"}>
          <div className={"col-lg-4 col-md-6"}>
            <div className={"navbar-brand text-dark p-0 me-0 mb-3 mb-lg-4"}>
              <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
              Silicon
            </div>
            <p className={"fs-sm pb-lg-3 mb-4"}>Proin ipsum pharetra, senectus eget scelerisque varius pretium platea velit. Lacus, eget eu vitae nullam proin turpis etiam mi sit. Non feugiat feugiat egestas nulla nec. Arcu tempus, eget elementum dolor ullamcorper sodales ultrices eros.</p>
            <form className={"needs-validation"} noValidate>
              <label htmlFor={"subscr-email"} className={"form-label"}>Subscribe to our newsletter</label>
              <div className={"input-group"}>
                <input type={"email"} id={"subscr-email"} className={"form-control rounded-start ps-5"} placeholder={"Your email"} required />
                <i className={"bx bx-envelope fs-lg text-muted position-absolute top-50 start-0 translate-middle-y ms-3 zindex-5"}></i>
                <div className={"invalid-tooltip position-absolute top-100 start-0"}>Please provide a valid email address.</div>
                <button type={"submit"} className={"btn btn-primary"}>Subscribe</button>
              </div>
            </form>
          </div>
          <div className={"col-xl-6 col-lg-7 col-md-5 offset-xl-2 offset-md-1 pt-4 pt-md-1 pt-lg-0"}>
            <div id={"footer-links"} className={"row"}>
              <div className={"col-lg-4"}>
                <h6 className={"mb-2"}>
                  <a href={"#useful-links"} className={"d-block text-dark dropdown-toggle d-lg-none py-2"} data-bs-toggle={"collapse"}>Useful Links</a>
                </h6>
                <div id={"useful-links"} className={"collapse d-lg-block"} data-bs-parent={"#footer-links"}>
                  <ul className={"nav flex-column pb-lg-1 mb-lg-3"}>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Home</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>About</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Courses</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Careers</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Blog</a></li>
                  </ul>
                  <ul className={"nav flex-column mb-2 mb-lg-0"}>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Terms & Conditions</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Privacy Policy</a></li>
                  </ul>
                </div>
              </div>
              <div className={"col-xl-4 col-lg-3"}>
                <h6 className={"mb-2"}>
                  <a href={"#social-links"} className={"d-block text-dark dropdown-toggle d-lg-none py-2"} data-bs-toggle={"collapse"}>Socials</a>
                </h6>
                <div id={"social-links"} className={"collapse d-lg-block"} data-bs-parent={"#footer-links"}>
                  <ul className={"nav flex-column mb-2 mb-lg-0"}>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Facebook</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>LinkedIn</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Twitter</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Instagram</a></li>
                  </ul>
                </div>
              </div>
              <div className={"col-xl-4 col-lg-5 pt-2 pt-lg-0"}>
                <h6 className={"mb-2"}>Contact Us</h6>
                <a href={"mailto:email@example.com"} className={"fw-medium"}>email@example.com</a>
              </div>
            </div>
          </div>
        </div>
        <p className={"nav d-block fs-xs text-center text-md-start pb-2 pb-lg-0 mb-0"}>
          © All rights reserved. Made by 
          <a className={"nav-link d-inline-block p-0"} href={"https://createx.studio/"} target={"_blank"} rel={"noopener"}>Createx Studio</a>
        </p>
      </div>
    </footer>


    {/* Back to top button */}
    <a href={"#top"} className={"btn-scroll-top"} data-scroll={""}>
      <span className={"btn-scroll-top-tooltip text-muted fs-sm me-2"}>Top</span>
      <i className={"btn-scroll-top-icon bx bx-chevron-up"}></i>
    </a>


    {/* Main Theme Script */}
    
  

    </div>
  )
}
