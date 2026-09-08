import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/pricing.html. Original HTML was not modified. */
export default function PricingPage(): JSX.Element {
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
      <header className={"header navbar navbar-expand-lg navbar-dark bg-dark navbar-sticky"}>
        <div className={"container px-3"}>
          <a href={"index.html"} className={"navbar-brand pe-3"}>
            <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
            Silicon
          </a>
          <div id={"navbarNav"} className={"offcanvas offcanvas-end bg-dark"}>
            <div className={"offcanvas-header border-bottom border-light"}>
              <h5 className={"offcanvas-title text-light"}>Menu</h5>
              <button type={"button"} className={"btn-close btn-close-white"} data-bs-dismiss={"offcanvas"} aria-label={"Close"}></button>
            </div>
            <div className={"offcanvas-body"}>
              <ul className={"navbar-nav me-auto mb-2 mb-lg-0"}>
                <li className={"nav-item dropdown"}>
                  <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Landings</a>
                  <div className={"dropdown-menu dropdown-menu-dark p-0"}>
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
                  <div className={"dropdown-menu dropdown-menu-dark"}>
                    <div className={"d-lg-flex pt-lg-3"}>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"text-light px-3 mb-2"}>About</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"about-v1.html"} className={"dropdown-item py-1"}>About v.1</a></li>
                          <li><a href={"about-v2.html"} className={"dropdown-item py-1"}>About v.2</a></li>
                          <li><a href={"about-v3.html"} className={"dropdown-item py-1"}>About v.3</a></li>
                        </ul>
                        <h6 className={"text-light px-3 mb-2"}>Blog</h6>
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
                        <h6 className={"text-light px-3 mb-2"}>Portfolio</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"portfolio-grid.html"} className={"dropdown-item py-1"}>Grid View</a></li>
                          <li><a href={"portfolio-list.html"} className={"dropdown-item py-1"}>List View</a></li>
                          <li><a href={"portfolio-slider.html"} className={"dropdown-item py-1"}>Slider View</a></li>
                          <li><a href={"portfolio-courses.html"} className={"dropdown-item py-1"}>Courses</a></li>
                          <li><a href={"portfolio-single-project.html"} className={"dropdown-item py-1"}>Single Project</a></li>
                          <li><a href={"portfolio-single-course.html"} className={"dropdown-item py-1"}>Single Course</a></li>
                        </ul>
                        <h6 className={"text-light px-3 mb-2"}>Services</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"services-v1.html"} className={"dropdown-item py-1"}>Services v.1</a></li>
                          <li><a href={"services-v2.html"} className={"dropdown-item py-1"}>Services v.2</a></li>
                          <li><a href={"services-single-v1.html"} className={"dropdown-item py-1"}>Service Details v.1</a></li>
                          <li><a href={"services-single-v2.html"} className={"dropdown-item py-1"}>Service Details v.2</a></li>
                        </ul>
                      </div>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"text-light px-3 mb-2"}>Pricing</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"pricing.html"} className={"dropdown-item py-1"}>Pricing Page</a></li>
                        </ul>
                        <h6 className={"text-light px-3 mb-2"}>Contacts</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"contacts-v1.html"} className={"dropdown-item py-1"}>Contacts v.1</a></li>
                          <li><a href={"contacts-v2.html"} className={"dropdown-item py-1"}>Contacts v.2</a></li>
                          <li><a href={"contacts-v3.html"} className={"dropdown-item py-1"}>Contacts v.3</a></li>
                        </ul>
                        <h6 className={"text-light px-3 mb-2"}>Specialty</h6>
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
                  <ul className={"dropdown-menu dropdown-menu-dark"}>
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
            <div className={"offcanvas-header border-top border-light"}>
              <a href={"https://themes.getbootstrap.com/product/silicon-business-technology-template-ui-kit/"} className={"btn btn-primary w-100"} target={"_blank"} rel={"noopener"}>
                <i className={"bx bx-cart fs-4 lh-1 me-1"}></i>
                 Buy now
              </a>
            </div>      
          </div>
          <div className={"pe-lg-1 ms-auto me-4"} data-bs-theme={"dark"}>
            <div className={"form-check form-switch mode-switch"} data-bs-toggle={"mode"}>
              <input type={"checkbox"} className={"form-check-input"} id={"theme-mode"} />
              <label className={"form-check-label d-none d-sm-block"} htmlFor={"theme-mode"}>Light</label>
              <label className={"form-check-label d-none d-sm-block"} htmlFor={"theme-mode"}>Dark</label>
            </div>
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

      
      {/* Hero */}
      <section className={"bg-dark py-4"} data-bs-theme={"dark"}>
        <div className={"container pb-2 py-lg-3"}>

          {/* Breadcrumb */}
          <nav className={"pb-4 mb-lg-3"} aria-label={"breadcrumb"}>
            <ol className={"breadcrumb justify-content-center justify-content-lg-start mb-0"}>
              <li className={"breadcrumb-item"}>
                <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
              </li>
              <li className={"breadcrumb-item active"} aria-current={"page"}>Pricing</li>
            </ol>
          </nav>
          <h1 className={"text-center mb-0"}>Transparent Pricing for You</h1>
        </div>
        <div style={{ "height": "300px" }}></div>
      </section>


      {/* Pricing plans */}
      <section className={"container position-relative zindex-2"} style={{ "marginTop": "-300px" }}>
        <div className={"price-switch-wrapper"}>
          <div className={"pb-2 pb-lg-3"} data-bs-theme={"dark"}>
            <div className={"form-check form-switch price-switch justify-content-center mt-2 mb-4"} data-bs-toggle={"price"}>
              <input type={"checkbox"} className={"form-check-input"} id={"pricing"} />
              <label className={"form-check-label"} htmlFor={"pricing"}>Monthly</label>
              <label className={"form-check-label d-flex align-items-start"} htmlFor={"pricing"}>Annually <span className={"text-danger fs-xs fw-semibold mt-n2 ms-2"}>-20%</span></label>
            </div>  
          </div>
          <div className={"table-responsive-lg"}>
            <div className={"d-flex align-items-center pb-4"}>
  
              {/* Pricing plan */}
              <div className={"border rounded-3 rounded-end-0 shadow-sm me-n1"} style={{ "width": "32%", "minWidth": "16rem" }}>
                <div className={"card bg-light h-100 border-0 border-end rounded-end-0 py-3 py-sm-4 py-lg-5"}>
                  <div className={"card-body text-center"}>
                    <h3 className={"mb-2"}>Team</h3>
                    <div className={"fs-lg pb-4 mb-3"}>Best for small teams</div>
                    <div className={"display-5 text-dark mb-1"} data-monthly-price={""}>$15</div>
                    <div className={"d-none display-5 text-dark mb-1"} data-annual-price={""}>$12</div>
                    <div className={"text-muted mb-5"}>per month</div>
                  </div>
                  <div className={"card-footer border-0 text-center pt-0 pb-4"}>
                    <a href={"#"} className={"btn btn-outline-primary btn-lg"}>Get started now</a>
                  </div>
                </div>
              </div>
          
              {/* Featurd pricing plan */}
              <div className={"bg-primary position-relative rounded-3 shadow-primary shadow-dark-mode-none zindex-2 p-4"} style={{ "width": "36%", "minWidth": "18rem" }}>
                <div className={"card bg-transparent border-light py-3 py-sm-4 py-lg-5"}>
                  <div className={"card-body text-light text-center"}>
                    <h3 className={"text-light mb-2"}>Company</h3>
                    <div className={"fs-lg opacity-70 pb-4 mb-3"}>Best for growing teams</div>
                    <div className={"display-5 mb-1"} data-monthly-price={""}>$25</div>
                    <div className={"d-none display-5 mb-1"} data-annual-price={""}>$20</div>
                    <div className={"opacity-50 mb-5"}>per month</div>
                  </div>
                  <div className={"card-footer border-0 text-center pt-0 pb-4"}>
                    <a href={"#"} className={"btn btn-light btn-lg shadow-secondary"}>Get started now</a>
                  </div>
                </div>
              </div>
  
              {/* Pricing plan */}
              <div className={"border rounded-3 rounded-start-0 shadow-sm"} style={{ "width": "32%", "minWidth": "16rem" }}>
                <div className={"card bg-light h-100 border-0 rounded-start-0 py-3 py-sm-4 py-lg-5"}>
                  <div className={"card-body text-center"}>
                    <h3 className={"mb-2"}>Enterprise</h3>
                    <div className={"fs-lg pb-4 mb-3"}>Best for large teams</div>
                    <div className={"display-5 text-dark mb-1"} data-monthly-price={""}>$50</div>
                    <div className={"d-none display-5 text-dark mb-1"} data-annual-price={""}>$40</div>
                    <div className={"text-muted mb-5"}>per month</div>
                  </div>
                  <div className={"card-footer border-0 text-center pt-0 pb-4"}>
                    <a href={"#"} className={"btn btn-outline-primary btn-lg"}>Get started now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Plans comparison */}
      <section className={"container py-5 my-md-3 my-lg-5"}>
        <div className={"row align-items-center"}>
          <div className={"col-md-4 text-center text-md-start"}>
            <h2 className={"h1 mb-4"}>Plan Comparison</h2>
            <p className={"fs-lg mb-md-0"}>Choose the option that makes the most sense for your business.</p>
          </div>
          <div className={"col-md-8"}>
            <div className={"row row-cols-1 row-cols-md-3"}>
              <div className={"col text-md-center pb-2 mb-4"}>
                <h3 className={"h5 mb-2 mb-md-3"}>Team</h3>
                <ul className={"d-md-none list-unstyled"}>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Users: </span>
                    1 included
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Member support via email: </span>
                    Standard
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Live chat support: </span>
                    <i className={"bx bx-x lead text-muted"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>IT security and legal review: </span>
                    <i className={"bx bx-x lead text-muted"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Projects: </span>
                    4 projects
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Comments and sharing: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Zoom integration: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Ongoing strategy calls: </span>
                    <i className={"bx bx-x lead text-muted"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Analytics dashboard: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Get custom integrations: </span>
                    <i className={"bx bx-x lead text-muted"}></i>
                  </li>
                </ul>
                <button type={"button"} className={"btn btn-outline-primary w-100 w-md-auto"}>Free trial</button>
              </div>
              <div className={"col text-md-center pb-2 mb-4"}>
                <h3 className={"h5 mb-2 mb-md-3"}>Company</h3>
                <ul className={"d-md-none list-unstyled"}>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Users: </span>
                    5 included
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Member support via email: </span>
                    3 hours
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Live chat support: </span>
                    10+ members
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>IT security and legal review: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Projects: </span>
                    Unlimited
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Comments and sharing: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Zoom integration: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Ongoing strategy calls: </span>
                    <i className={"bx bx-x lead text-muted"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Analytics dashboard: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Get custom integrations: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                </ul>
                <button type={"button"} className={"btn btn-outline-primary w-100 w-md-auto"}>Get started</button>
              </div>
              <div className={"col text-md-center mb-3"}>
                <h3 className={"h5 mb-2 mb-md-3"}>Enterprise</h3>
                <ul className={"d-md-none list-unstyled"}>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Users: </span>
                    10 +
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Member support via email: </span>
                    With highest priority
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Live chat support: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>IT security and legal review: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Projects: </span>
                    Unlimited
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Comments and sharing: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Zoom integration: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Ongoing strategy calls: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2"}>
                    <span className={"text-dark fw-medium"}>Analytics dashboard: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                  <li className={"d-flex align-items-center p-2 bg-secondary"}>
                    <span className={"text-dark fw-medium"}>Get custom integrations: </span>
                    <i className={"bx bx-check lead text-primary"}></i>
                  </li>
                </ul>
                <button type={"button"} className={"btn btn-outline-primary w-100 w-md-auto"}>Get started</button>
              </div>
            </div>
          </div>
        </div>
        <div className={"d-none d-md-block pt-5 mt-2 pb-4"}>
          <div className={"row g-0"}>
            <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}>Users</div>
            <div className={"col-md-8 text-center"}>
              <div className={"row row-cols-3 g-0"}>
                <div className={"col px-2 py-4"}>1 included</div>
                <div className={"col position-relative bg-primary px-2 py-4"}>
                  <span className={"text-light opacity-80"}>5 included</span>
                  <span className={"position-absolute start-0 bottom-100 w-100 bg-primary rounded-3 rounded-bottom-0"} style={{ "height": "2rem" }}></span>
                </div>
                <div className={"col px-2 py-4"}>10+</div>
              </div>
            </div>
          </div>
          <div className={"row g-0 bg-secondary rounded-3"}>
            <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}>Member support via email</div>
            <div className={"col-md-8 text-center"}>
              <div className={"row row-cols-3 g-0"}>
                <div className={"col px-2 py-4"}>Standard</div>
                <div className={"col bg-primary px-2 py-4"}>
                  <span className={"text-light opacity-80"}>3 hours</span>
                </div>
                <div className={"col px-2 py-4"}>With highest priority</div>
              </div>
            </div>
          </div>
          <div className={"row g-0"}>
            <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}>Live chat support</div>
            <div className={"col-md-8 text-center"}>
              <div className={"row row-cols-3 g-0"}>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-x lead text-muted"}></i>
                </div>
                <div className={"col bg-primary px-2 py-4"}>
                  <span className={"text-light opacity-80"}>10+ members</span>
                </div>
                <div className={"col px-2 py-4"}>Unlimited</div>
              </div>
            </div>
          </div>
          <div className={"row g-0 bg-secondary rounded-3"}>
            <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}>IT security and legal review</div>
            <div className={"col-md-8 text-center"}>
              <div className={"row row-cols-3 g-0"}>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-x lead text-muted"}></i>
                </div>
                <div className={"col bg-primary px-2 py-4"}>
                  <i className={"bx bx-check lead text-light"}></i>
                </div>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-check lead text-primary"}></i>
                </div>
              </div>
            </div>
          </div>
          <div className={"row g-0"}>
            <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}>Projects</div>
            <div className={"col-md-8 text-center"}>
              <div className={"row row-cols-3 g-0"}>
                <div className={"col px-2 py-4"}>4 projects</div>
                <div className={"col bg-primary px-2 py-4"}>
                  <span className={"text-light opacity-80"}>Unlimited</span>
                </div>
                <div className={"col px-2 py-4"}>Unlimited</div>
              </div>
            </div>
          </div>
          <div className={"row g-0 bg-secondary rounded-3"}>
            <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}>Comments and sharing</div>
            <div className={"col-md-8 text-center"}>
              <div className={"row row-cols-3 g-0"}>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-check lead text-primary"}></i>
                </div>
                <div className={"col bg-primary px-2 py-4"}>
                  <i className={"bx bx-check lead text-light"}></i>
                </div>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-check lead text-primary"}></i>
                </div>
              </div>
            </div>
          </div>
          <div className={"row g-0"}>
            <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}>Zoom integration</div>
            <div className={"col-md-8 text-center"}>
              <div className={"row row-cols-3 g-0"}>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-check lead text-primary"}></i>
                </div>
                <div className={"col bg-primary px-2 py-4"}>
                  <i className={"bx bx-check lead text-light"}></i>
                </div>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-check lead text-primary"}></i>
                </div>
              </div>
            </div>
          </div>
          <div className={"row g-0 bg-secondary rounded-3"}>
            <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}>Ongoing strategy calls</div>
            <div className={"col-md-8 text-center"}>
              <div className={"row row-cols-3 g-0"}>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-x lead text-muted"}></i>
                </div>
                <div className={"col bg-primary px-2 py-4"}>
                  <i className={"bx bx-x lead text-light opacity-50"}></i>
                </div>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-check lead text-primary"}></i>
                </div>
              </div>
            </div>
          </div>
          <div className={"row g-0"}>
            <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}>Analytics dashboard</div>
            <div className={"col-md-8 text-center"}>
              <div className={"row row-cols-3 g-0"}>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-check lead text-primary"}></i>
                </div>
                <div className={"col bg-primary px-2 py-4"}>
                  <i className={"bx bx-check lead text-light"}></i>
                </div>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-check lead text-primary"}></i>
                </div>
              </div>
            </div>
          </div>
          <div className={"row g-0 bg-secondary rounded-3"}>
            <div className={"col-md-4 text-dark fw-semibold ps-4 pe-2 py-4"}>Get custom integrations</div>
            <div className={"col-md-8 text-center"}>
              <div className={"row row-cols-3 g-0"}>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-x lead text-muted"}></i>
                </div>
                <div className={"col position-relative bg-primary px-2 py-4"}>
                  <i className={"bx bx-check lead text-light"}></i>
                  <span className={"position-absolute start-0 top-100 w-100 bg-primary rounded-3 rounded-top-0"} style={{ "height": "2rem" }}></span>
                </div>
                <div className={"col px-2 py-4"}>
                  <i className={"bx bx-check lead text-primary"}></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FAQ */}
      <section className={"bg-secondary py-5"}>
        <div className={"container my-2 py-md-2 py-lg-5"}>
          <div className={"row"}>
            <div className={"col-xl-4 col-md-5 text-center text-md-start pb-2 pb-md-0 mb-4 mb-md-0"}>
              <h2 className={"pb-3 mb-1 mb-lg-2"}>Any questions? <br className={"d-none d-md-inline"} />Check out the FAQs</h2>
              <p className={"fs-lg pb-3 mb-2 mb-lg-3"}>Still have unanswered questions and need to get in touch?</p>
              <a href={"contacts-v2.html"} className={"btn btn-primary"}>Contact support</a>
            </div>
            <div className={"col-md-7 offset-xl-1"}>
              <div className={"accordion"} id={"faq"}>
                <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                  <h2 className={"accordion-header"} id={"q1-heading"}>
                    <button className={"accordion-button shadow-none rounded-3"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q1"} aria-expanded={"true"} aria-controls={"q1"}>
                      What if I exceed my Free or paid plan limits?
                    </button>
                  </h2>
                  <div id={"q1"} className={"accordion-collapse collapse show"} aria-labelledby={"q1-heading"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                      <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                    </div>
                  </div>
                </div>
                <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                  <h2 className={"accordion-header"} id={"q2-heading"}>
                    <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q2"} aria-expanded={"false"} aria-controls={"q2"}>
                      How do I know which plan is right for me?
                    </button>
                  </h2>
                  <div id={"q2"} className={"accordion-collapse collapse"} aria-labelledby={"q2-heading"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                      <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                    </div>
                  </div>
                </div>
                <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                  <h2 className={"accordion-header"} id={"q3-heading"}>
                    <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q3"} aria-expanded={"false"} aria-controls={"q3"}>
                      Are there any long-term commitments or cancellation fees?
                    </button>
                  </h2>
                  <div id={"q3"} className={"accordion-collapse collapse"} aria-labelledby={"q3-heading"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                      <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                    </div>
                  </div>
                </div>
                <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                  <h2 className={"accordion-header"} id={"q4-heading"}>
                    <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q4"} aria-expanded={"false"} aria-controls={"q4"}>
                      How do I cancel my monthly subscription?
                    </button>
                  </h2>
                  <div id={"q4"} className={"accordion-collapse collapse"} aria-labelledby={"q4-heading"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                      <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                    </div>
                  </div>
                </div>
                <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                  <h2 className={"accordion-header"} id={"q5-heading"}>
                    <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q5"} aria-expanded={"false"} aria-controls={"q5"}>
                      What happens if I upgrade or downgrade a plan mid-period?
                    </button>
                  </h2>
                  <div id={"q5"} className={"accordion-collapse collapse"} aria-labelledby={"q5-heading"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                      <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                    </div>
                  </div>
                </div>
                <div className={"accordion-item border-0 rounded-3 shadow-sm"}>
                  <h2 className={"accordion-header"} id={"q6-heading"}>
                    <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q6"} aria-expanded={"false"} aria-controls={"q6"}>
                      What kind of support do I get?
                    </button>
                  </h2>
                  <div id={"q6"} className={"accordion-collapse collapse"} aria-labelledby={"q6-heading"} data-bs-parent={"#faq"}>
                    <div className={"accordion-body fs-sm pt-0"}>
                      <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                      <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                    </div>
                  </div>
                </div>
              </div>  
            </div>
          </div>
        </div>
      </section>


      {/* Customers (Brands carousel) */}
      <section className={"container py-5 mb-xl-3 mt-md-2 mt-lg-5"}>
        <h2 className={"h1 text-center pt-2 pb-3 pb-lg-4"}>Over 5K Customers Worldwide Rely on Us</h2>
        <div className={"swiper mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 2,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 3,\n              \"spaceBetween\": 8\n            },\n            \"650\": {\n              \"slidesPerView\": 4,\n              \"spaceBetween\": 8\n            },\n            \"900\": {\n              \"slidesPerView\": 5,\n              \"spaceBetween\": 8\n            },\n            \"1100\": {\n              \"slidesPerView\": 6,\n              \"spaceBetween\": 8\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/01.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/02.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/03.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/04.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/05.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-3"}>
              <a href={"#"} className={"card card-body card-hover px-2 mx-2"}>
                <img src={"/assets/img/brands/06.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
              </a>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-2 mt-4"}></div>
        </div>
      </section>
    </main>

    
    {/* Sign up CTA */}
    <section className={"container position-relative zindex-2"}>
      <div className={"bg-dark border border-light rounded-3 py-5 px-4 px-sm-0"}>
        <div className={"row justify-content-center py-sm-2 py-lg-5"}>
          <div className={"col-xl-6 col-lg-7 col-md-8 col-sm-10 text-center"}>
            <h2 className={"h1 text-light mb-4"}>Ready to Get Started?</h2>
            <p className={"fs-lg text-light opacity-70 pb-4 mb-3"}>Organize your tasks with a 14-day free trial</p>

            {/* Desktop form */}
            <form className={"input-group input-group-lg d-none d-sm-flex needs-validation mb-3"} noValidate>
              <input type={"email"} className={"form-control rounded-start ps-5"} placeholder={"Your email"} required />
              <i className={"bx bx-envelope fs-lg text-muted position-absolute top-50 start-0 translate-middle-y ms-3 zindex-5"}></i>
              <div className={"invalid-tooltip position-absolute top-100 start-0"}>Please provide a valid email address.</div>
              <button type={"submit"} className={"btn btn-primary"}>Get started for free</button>
            </form>

            {/* Mobile form */}
            <form className={"needs-validation d-sm-none mb-3"} noValidate>
              <div className={"position-relative mb-3"}>
                <input type={"email"} className={"form-control form-control-lg rounded-start ps-5"} placeholder={"Your email"} required />
                <i className={"bx bx-envelope fs-lg text-muted position-absolute top-50 start-0 translate-middle-y ms-3 zindex-5"}></i>
                <div className={"invalid-tooltip position-absolute top-0 start-0 mt-n4"}>Please provide a valid email address.</div>
              </div>
              <button type={"submit"} className={"btn btn-primary btn-lg w-100"}>Get started for free</button>
            </form>
            <p className={"fs-sm text-light opacity-50 mb-0"}>No subscriptions. No annual fees. No lock-ins.</p>
          </div>
        </div>
      </div>
    </section>


    {/* Footer */}
    <footer className={"footer bg-secondary pt-5 pb-4 pb-lg-5"} style={{ "marginTop": "-100px" }}>
      <div style={{ "height": "100px" }}></div>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Features</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Integrations</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Prices</a></li>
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


    {/* Vendor Scripts */}
    

    {/* Main Theme Script */}
    
  

    </div>
  )
}
