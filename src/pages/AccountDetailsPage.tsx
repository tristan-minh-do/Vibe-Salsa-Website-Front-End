import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/account-details.html. Original HTML was not modified. */
export default function AccountDetailsPage(): JSX.Element {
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
      {/* Remove "fixed-top" class to make navigation bar scrollable with the page */}
      <header className={"header navbar navbar-expand-lg bg-light border-bottom border-light shadow-sm fixed-top"}>
        <div className={"container px-3"}>
          <a href={"index.html"} className={"navbar-brand pe-3"}>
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
                  <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Pages</a>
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
                  <a href={"#"} className={"nav-link dropdown-toggle active"} data-bs-toggle={"dropdown"} aria-current={"page"}>Account</a>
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
      <section className={"container pt-5"}>
        <div className={"row"}>

  
          {/* Sidebar (User info + Account menu) */}
          <aside className={"col-lg-3 col-md-4 border-end pb-5 mt-n5"}>
            <div className={"position-sticky top-0"}>
              <div className={"text-center pt-5"}>
                <div className={"d-table position-relative mx-auto mt-2 mt-lg-4 pt-5 mb-3"}>
                  <img src={"/assets/img/avatar/18.jpg"} className={"d-block rounded-circle"} width={120} alt={"John Doe"} />
                  <button type={"button"} className={"btn btn-icon btn-light bg-white btn-sm border rounded-circle shadow-sm position-absolute bottom-0 end-0 mt-4"} data-bs-toggle={"tooltip"} data-bs-placement={"bottom"} title={"Change picture"} aria-label={"Change picture"}>
                    <i className={"bx bx-refresh"}></i>
                  </button>
                </div>
                <h2 className={"h5 mb-1"}>John Doe</h2>
                <p className={"mb-3 pb-3"}>jonny@email.com</p>
                <button type={"button"} className={"btn btn-secondary w-100 d-md-none mt-n2 mb-3"} data-bs-toggle={"collapse"} data-bs-target={"#account-menu"}>
                  <i className={"bx bxs-user-detail fs-xl me-2"}></i>
                  Account menu
                  <i className={"bx bx-chevron-down fs-lg ms-1"}></i>
                </button>
                <div id={"account-menu"} className={"list-group list-group-flush collapse d-md-block"}>
                  <a href={"account-details.html"} className={"list-group-item list-group-item-action d-flex align-items-center active"}>
                    <i className={"bx bx-cog fs-xl opacity-60 me-2"}></i>
                    Accountt Details
                  </a>
                  <a href={"account-security.html"} className={"list-group-item list-group-item-action d-flex align-items-center"}>
                    <i className={"bx bx-lock-alt fs-xl opacity-60 me-2"}></i>
                    Security
                  </a>
                  <a href={"account-notifications.html"} className={"list-group-item list-group-item-action d-flex align-items-center"}>
                    <i className={"bx bx-bell fs-xl opacity-60 me-2"}></i>
                    Notifications
                  </a>
                  <a href={"account-messages.html"} className={"list-group-item list-group-item-action d-flex align-items-center"}>
                    <i className={"bx bx-chat fs-xl opacity-60 me-2"}></i>
                    Messages
                  </a>
                  <a href={"account-saved-items.html"} className={"list-group-item list-group-item-action d-flex align-items-center"}>
                    <i className={"bx bx-bookmark fs-xl opacity-60 me-2"}></i>
                    Saved Items
                  </a>
                  <a href={"account-collections.html"} className={"list-group-item list-group-item-action d-flex align-items-center"}>
                    <i className={"bx bx-collection fs-xl opacity-60 me-2"}></i>
                    My Collections
                  </a>
                  <a href={"account-payment.html"} className={"list-group-item list-group-item-action d-flex align-items-center"}>
                    <i className={"bx bx-credit-card-front fs-xl opacity-60 me-2"}></i>
                    Payment Details
                  </a>
                  <a href={"account-signin.html"} className={"list-group-item list-group-item-action d-flex align-items-center"}>
                    <i className={"bx bx-log-out fs-xl opacity-60 me-2"}></i>
                    Sign Out
                  </a>
                </div>
              </div>
            </div>
          </aside>


          {/* Account details */}
          <div className={"col-md-8 offset-lg-1 pb-5 mb-2 mb-lg-4 pt-md-5 mt-n3 mt-md-0"}>
            <div className={"ps-md-3 ps-lg-0 mt-md-2 py-md-4"}>
              <h1 className={"h2 pt-xl-1 pb-3"}>Account Details</h1>

              {/* Basic info */}
              <h2 className={"h5 text-primary mb-4"}>Basic info</h2>
              <form className={"needs-validation border-bottom pb-3 pb-lg-4"} noValidate>
                <div className={"row pb-2"}>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"fn"} className={"form-label fs-base"}>First name</label>
                    <input type={"text"} id={"fn"} className={"form-control form-control-lg"} defaultValue={"John"} required />
                    <div className={"invalid-feedback"}>Please enter your first name!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"sn"} className={"form-label fs-base"}>Second name</label>
                    <input type={"text"} id={"sn"} className={"form-control form-control-lg"} defaultValue={"Doe"} required />
                    <div className={"invalid-feedback"}>Please enter your second name!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"email"} className={"form-label fs-base"}>Email address</label>
                    <input type={"email"} id={"email"} className={"form-control form-control-lg"} defaultValue={"jonny@email.com"} required />
                    <div className={"invalid-feedback"}>Please provide a valid email address!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"phone"} className={"form-label fs-base"}>Phone <small className={"text-muted"}>(optional)</small></label>
                    <input type={"text"} id={"phone"} className={"form-control form-control-lg"} data-format={"{\"numericOnly\": true, \"delimiters\": [\"+1 \", \" \", \" \"], \"blocks\": [0, 3, 3, 2]}"} placeholder={"+1 ___ ___ __"} />
                  </div>
                  <div className={"col-12 mb-4"}>
                    <label htmlFor={"bio"} className={"form-label fs-base"}>Bio <small className={"text-muted"}>(optional)</small></label>
                    <textarea id={"bio"} className={"form-control form-control-lg"} rows={4} placeholder={"Add a short bio..."}></textarea>
                  </div>
                </div>
                <div className={"d-flex mb-3"}>
                  <button type={"reset"} className={"btn btn-secondary me-3"}>Cancel</button>
                  <button type={"submit"} className={"btn btn-primary"}>Save changes</button>
                </div>
              </form>

              {/* Address */}
              <h2 className={"h5 text-primary pt-1 pt-lg-3 my-4"}>Address</h2>
              <form className={"needs-validation border-bottom pb-2 pb-lg-4"} noValidate>
                <div className={"row pb-2"}>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"country"} className={"form-label fs-base"}>Country</label>
                    <select id={"country"} className={"form-select form-select-lg"} required>
                      <option value={""} disabled>Choose country</option>
                      <option value={"Australia"}>Australia</option>
                      <option value={"Belgium"}>Belgium</option>
                      <option value={"Canada"}>Canada</option>
                      <option value={"Denmark"}>Denmark</option>
                      <option value={"USA"} defaultChecked>USA</option>
                    </select>
                    <div className={"invalid-feedback"}>Please choose your country!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"state"} className={"form-label fs-base"}>State</label>
                    <select id={"state"} className={"form-select form-select-lg"} required>
                      <option value={""} disabled>Choose state</option>
                      <option value={"Arizona"}>Arizona</option>
                      <option value={"California"}>California</option>
                      <option value={"Iowa"}>Iowa</option>
                      <option value={"Florida"} defaultChecked>Florida</option>
                      <option value={"Michigan"}>Michigan</option>
                      <option value={"Texas"}>Texas</option>
                    </select>
                    <div className={"invalid-feedback"}>Please choose your state!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"city"} className={"form-label fs-base"}>City</label>
                    <select id={"city"} className={"form-select form-select-lg"} required>
                      <option value={""} disabled>Choose city</option>
                      <option value={"Boston"}>Boston</option>
                      <option value={"Chicago"}>Chicago</option>
                      <option value={"Los Angeles"}>Los Angeles</option>
                      <option value={"Miami"} defaultChecked>Miami</option>
                      <option value={"New York"}>New York</option>
                      <option value={"Philadelphia"}>Philadelphia</option>
                    </select>
                    <div className={"invalid-feedback"}>Please choose your city!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"zip"} className={"form-label fs-base"}>ZIP code</label>
                    <input type={"text"} id={"zip"} className={"form-control form-control-lg"} required />
                    <div className={"invalid-feedback"}>Please enter your ZIP code!</div>
                  </div>
                  <div className={"col-12 mb-4"}>
                    <label htmlFor={"address1"} className={"form-label fs-base"}>Address line 1</label>
                    <input type={"text"} id={"address1"} className={"form-control form-control-lg"} required />
                  </div>
                  <div className={"col-12 mb-4"}>
                    <label htmlFor={"address2"} className={"form-label fs-base"}>Address line 2 <small className={"text-muted"}>(optional)</small></label>
                    <input type={"text"} id={"address2"} className={"form-control form-control-lg"} />
                  </div>
                </div>
                <div className={"d-flex mb-3"}>
                  <button type={"reset"} className={"btn btn-secondary me-3"}>Cancel</button>
                  <button type={"submit"} className={"btn btn-primary"}>Save changes</button>
                </div>
              </form>

              {/* Delete account */}
              <h2 className={"h5 text-primary pt-1 pt-lg-3 mt-4"}>Delete account</h2>
              <p>When you delete your account, your public profile will be deactivated immediately. If you change your mind before the 14 days are up, sign in with your email and password, and we’ll send you a link to reactivate your account.</p>
              <div className={"form-check mb-4"}>
                <input type={"checkbox"} id={"delete-account"} className={"form-check-input"} />
                <label htmlFor={"delete-account"} className={"form-check-label fs-base"}>Yes, I want to delete my account</label>
              </div>
              <button type={"button"} className={"btn btn-danger"}>Delete</button>
            </div>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-dark border-top border-light pt-5 pb-4 pb-lg-5"} data-bs-theme={"dark"}>
      <div className={"container pt-lg-4"}>
        <div className={"row pb-5"}>
          <div className={"col-lg-4 col-md-6"}>
            <div className={"navbar-brand text-dark p-0 me-0 mb-3 mb-lg-4"}>
              <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
              Silicon
            </div>
            <p className={"fs-sm text-light opacity-70 pb-lg-3 mb-4"}>Proin ipsum pharetra, senectus eget scelerisque varius pretium platea velit. Lacus, eget eu vitae nullam proin turpis etiam mi sit. Non feugiat feugiat egestas nulla nec. Arcu tempus, eget elementum dolor ullamcorper sodales ultrices eros.</p>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Services</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Our Clients</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>News</a></li>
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
          <span className={"text-light opacity-50"}>© All rights reserved. Made by </span>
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
