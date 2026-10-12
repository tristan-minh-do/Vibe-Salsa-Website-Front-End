import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/contacts-v1.html. Original HTML was not modified. */
export default function ContactPage(): JSX.Element {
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
        <header className={"header navbar navbar-expand-lg navbar-dark position-absolute navbar-sticky"}>
          <div className={"container px-3"}>
            <a href={"index.html"} className={"navbar-brand pe-3"}>
              <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
              Silicon
            </a>
            <div id={"navbarNav"} className={"offcanvas offcanvas-end bg-dark"}>
              <div className={"offcanvas-header border-bottom border-light"}>
                <h5 className={"offcanvas-title text-white"}>Menu</h5>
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
                    <a href={"#"} className={"nav-link dropdown-toggle active"} data-bs-toggle={"dropdown"} aria-current={"page"}>Pages</a>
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
        <section className={"position-relative pt-5"} style={{ "backgroundColor": "#151922" }} data-bs-theme={"dark"}>

          {/* Content */}
          <div className={"container position-relative zindex-2 pt-5 pb-2 pb-md-0"}>

            {/* Breadcrumb */}
            <nav className={"pt-lg-4"} aria-label={"breadcrumb"}>
              <ol className={"breadcrumb mb-0"}>
                <li className={"breadcrumb-item"}>
                  <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
                </li>
                <li className={"breadcrumb-item active"} aria-current={"page"}>Contacts v.1</li>
              </ol>
            </nav>

            <div className={"row justify-content-center pt-3 mt-3"}>
              <div className={"col-xl-6 col-lg-7 col-md-8 col-sm-10 text-center"}>
                <h1 className={"mb-4"}>Get in Touch</h1>
                <p className={"text-body fs-lg pb-3 mb-3"}>Have a project in mind? To request a quote contact us directly or fill out the form and let us know how we can help.</p>
                <div className={"d-flex justify-content-center"}>
                  <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook rounded-circle mx-2"} aria-label={"Facebook"}>
                    <i className={"bx bxl-facebook"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram rounded-circle mx-2"} aria-label={"Instagram"}>
                    <i className={"bx bxl-instagram"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-secondary btn-google rounded-circle mx-2"} aria-label={"Google"}>
                    <i className={"bx bxl-google"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter rounded-circle mx-2"} aria-label={"Twitter"}>
                    <i className={"bx bxl-twitter"}></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom shape */}
          <div className={"d-flex position-absolute top-100 start-0 w-100 overflow-hidden mt-n5"} style={{ "color": "#151922" }}>
            <div className={"position-relative start-50 translate-middle-x flex-shrink-0 mt-n5 mt-md-n3 mt-lg-n1"} style={{ "width": "3788px" }}>
              <svg xmlns={"http://www.w3.org/2000/svg"} width={3788} height={144} viewBox={"0 0 3788 144"}><path fill={"currentColor"} d={"M0,0h3788.7c-525,90.2-1181.7,143.9-1894.3,143.9S525,90.2,0,0z"}></path></svg>
            </div>
          </div>
        </section>


        {/* Email + Phone */}
        <section className={"container py-5 my-md-2 my-lg-4 my-xl-5"}>
          <div className={"row justify-content-center pt-5 pb-1 pb-sm-2 pb-md-3"}>
            <div className={"col-xxl-8 col-xl-9 col-lg-10 pt-sm-2 pt-md-5"}>
              <div className={"d-sm-flex"}>
                <div className={"d-flex flex-column w-sm-50 border-0 bg-transparent text-center px-sm-1 px-md-5 pb-3 pb-sm-0 mb-4 mb-sm-0"}>
                  <div className={"card-body p-0"}>
                    <div className={"d-inline-block bg-secondary text-primary rounded-circle fs-3 lh-1 p-3 mb-3"}>
                      <i className={"bx bx-envelope"}></i>
                    </div>
                    <p className={"pb-2 pb-sm-3 mb-3"}>Please feel free to drop us a line. We will respond as soon as possible.</p>
                  </div>
                  <div className={"card-footer border-0 p-0"}>
                    <a href={"mailto:email@example.com"} className={"btn btn-lg btn-primary"}>Send email</a>
                  </div>
                </div>
                <div className={"vr text-border d-none d-sm-inline-block m-4"}></div>
                <div className={"card w-sm-50 border-0 bg-transparent text-center px-sm-1 px-md-5"}>
                  <div className={"card-body p-0"}>
                    <div className={"d-inline-block bg-secondary text-primary rounded-circle fs-3 lh-1 p-3 mb-3"}>
                      <i className={"bx bx-phone-call"}></i>
                    </div>
                    <p className={"pb-2 pb-sm-3 mb-3"}>If you need immediate assistance feel free to call us any time.</p>
                  </div>
                  <div className={"card-footer border-0 p-0"}>
                    <a href={"tel:4065550120"} className={"btn btn-lg btn-primary"}>Call us</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Contact form */}
        <section className={"position-relative pt-2 pt-lg-0 pb-5"}>
          <div className={"container position-relative zindex-5 pb-2 pb-md-4 pb-lg-5"}>
            <div className={"row justify-content-center text-center pt-xl-2 pb-4 mb-1 mb-lg-3"}>
              <div className={"col-xl-6 col-lg-7 col-md-8 col-sm-11"}>
                <h2 className={"mb-4"}>Let's Change the Game Together</h2>
                <p className={"text-muted mb-0"}>Like what you have seen? Let’s get started. Just fill in a few details and we will get in touch as soon as possible.</p>
              </div>
            </div>
            <div className={"row justify-content-center"}>
              <div className={"col-lg-8 col-md-10"}>
                <form className={"row needs-validation"} noValidate>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"fn"} className={"form-label"}>First name</label>
                    <input type={"text"} id={"fn"} className={"form-control"} required />
                    <div className={"invalid-feedback"}>Please, enter your first name!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"ln"} className={"form-label"}>Last name</label>
                    <input type={"text"} id={"ln"} className={"form-control"} required />
                    <div className={"invalid-feedback"}>Please, enter your last name!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"email"} className={"form-label"}>Email address</label>
                    <input type={"email"} id={"email"} className={"form-control"} required />
                    <div className={"invalid-feedback"}>Please, provide a valid email address!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"phone"} className={"form-label"}>Phone</label>
                    <input type={"text"} id={"phone"} className={"form-control"} data-format={"{\"numericOnly\": true, \"delimiters\": [\"+1 \", \" \", \" \"], \"blocks\": [0, 3, 3, 2]}"} placeholder={"+1 ___ ___ __"} />
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"city"} className={"form-label"}>City</label>
                    <select id={"city"} className={"form-select"} required>
                      <option value={""} disabled defaultChecked>Choose city</option>
                      <option value={"Boston"}>Boston</option>
                      <option value={"Chicago"}>Chicago</option>
                      <option value={"Los Angeles"}>Los Angeles</option>
                      <option value={"Miami"}>Miami</option>
                      <option value={"New York"}>New York</option>
                      <option value={"Philadelphia"}>Philadelphia</option>
                    </select>
                    <div className={"invalid-feedback"}>Please, choose your city!</div>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"company"} className={"form-label"}>Your company</label>
                    <input type={"text"} id={"company"} className={"form-control"} />
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"position"} className={"form-label"}>Your position</label>
                    <select id={"position"} className={"form-select"}>
                      <option value={"Owner"}>Owner</option>
                      <option value={"CEO"}>CEO</option>
                      <option value={"Manager"}>Manager</option>
                      <option value={"Accountant"}>Accountant</option>
                    </select>
                  </div>
                  <div className={"col-sm-6 mb-4"}>
                    <label htmlFor={"people"} className={"form-label"}>People in company</label>
                    <select id={"people"} className={"form-select"}>
                      <option value={"0-10"}>0-10</option>
                      <option value={"10-25"}>10-25</option>
                      <option value={"25-50"}>25-50</option>
                      <option value={"50-100"}>50-100</option>
                    </select>
                  </div>
                  <div className={"col-12 mb-4"}>
                    <label htmlFor={"message"} className={"form-label"}>Message</label>
                    <textarea id={"message"} className={"form-control"} rows={4} required></textarea>
                    <div className={"invalid-feedback"}>Please, enter your message!</div>
                  </div>
                  <div className={"col-12 text-center pt-2 pt-md-3 pt-lg-4"}>
                    <button type={"submit"} className={"btn btn-primary shadow-primary btn-lg"}>Send a request</button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* BG shape */}
          <div className={"position-absolute end-0 bottom-0 text-primary"}>
            <svg width={469} height={343} viewBox={"0 0 469 343"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}><path opacity={"0.08"} fillRule={"evenodd"} clipRule={"evenodd"} d={"M273.631 680.872C442.436 768.853 639.315 708.216 717.593 558.212C795.871 408.208 732.941 212.157 564.137 124.176C395.333 36.195 198.453 96.8326 120.175 246.836C41.8972 396.84 104.827 592.891 273.631 680.872ZM236.335 752.344C440.804 858.914 688.289 788.686 789.109 595.486C889.928 402.286 805.903 159.274 601.433 52.7043C396.964 -53.8654 149.479 16.3623 48.6595 209.562C-52.1598 402.762 31.8652 645.774 236.335 752.344Z"} fill={"currentColor"}></path><path opacity={"0.08"} fillRule={"evenodd"} clipRule={"evenodd"} d={"M298.401 633.404C434.98 704.59 598.31 656.971 664.332 530.451C730.355 403.932 675.946 242.827 539.367 171.642C402.787 100.457 239.458 148.076 173.435 274.595C107.413 401.114 161.822 562.219 298.401 633.404ZM288.455 652.464C434.545 728.606 611.369 678.429 683.403 540.391C755.437 402.353 695.402 228.725 549.312 152.583C403.222 76.4404 226.398 126.617 154.365 264.655C82.331 402.693 142.365 576.321 288.455 652.464Z"} fill={"currentColor"}></path></svg>
          </div>
        </section>

        {/* FAQ (Accordion) */}
        <section className={"container"}>
          <div className={"bg-secondary rounded-3 py-5 px-3 px-sm-4 px-md-0"}>
            <h2 className={"text-center pt-md-1 pt-lg-3 pt-xl-4 pb-4 mt-xl-1 mb-2"}>Frequently Asked Questions</h2>
            <div className={"row justify-content-center pb-lg-4 pb-xl-5"}>
              <div className={"col-xl-8 col-lg-9 col-md-10 pb-md-2"}>
                <div className={"accordion"} id={"faq"}>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-1"} aria-expanded={"true"} aria-controls={"q-1"}>What if I don't have any professional background?</button>
                    </h3>
                    <div className={"accordion-collapse collapse show"} id={"q-1"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                        <p>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                      </div>
                    </div>
                  </div>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-2"} aria-expanded={"false"} aria-controls={"q-2"}>How is this different from other courses on the market?</button>
                    </h3>
                    <div className={"accordion-collapse collapse"} id={"q-2"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce in facilisis nibh. Vestibulum ac porttitor sapien. Curabitur laoreet malesuada gravida. Phasellus vehicula vestibulum consequat. Curabitur feugiat eget sem vitae laoreet. Fusce porttitor finibus tellus, quis condimentum nibh. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vivamus vehicula malesuada magna at viverra. Fusce non est eget libero convallis fringilla suspendisse.</p>
                        <p>Nunc dolor velit, interdum finibus bibendum vel, mattis a magna. Mauris mollis sapien ac mi aliquet varius. Proin nec est nibh. Dignissim amet adipiscing massa integer.</p>
                      </div>
                    </div>
                  </div>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-3"} aria-expanded={"false"} aria-controls={"q-3"}>How much time does it take to do my homework per week? What if I don't like it?</button>
                    </h3>
                    <div className={"accordion-collapse collapse"} id={"q-3"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>Suspendisse viverra volutpat eros. Curabitur in scelerisque lacus, quis fringilla sem. Nunc rutrum vel magna et ullamcorper. Sed consectetur augue vitae ligula consectetur, eu dapibus justo molestie. Phasellus sit amet metus magna. Sed tincidunt tempus felis vitae commodo. Etiam lobortis justo in elit pretium, sit amet aliquet tellus euismod. Curabitur in purus sed turpis aliquet pretium. Nunc ut magna tempus, iaculis sem id, vulputate ipsum. Etiam fermentum malesuada quam, in tempus purus pulvinar at. Vestibulum auctor congue pharetra. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nulla facilisi. Nunc dolor velit, interdum finibus bibendum vel, mattis a magna. Mauris mollis sapien ac mi aliquet varius. Proin nec est nibh. In hac habitasse platea dictumst. Nullam porta risus vitae lectus pellentesque interdum. Proin ac leo fermentum, volutpat odio ut, lacinia erat. Suspendisse potenti. Praesent vitae faucibus lectus. Sed tincidunt at ex id maximus. Morbi tristique ullamcorper velit, non cursus libero eleifend quis. Aliquam aliquam odio dui.</p>
                      </div>
                    </div>
                  </div>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-4"} aria-expanded={"false"} aria-controls={"q-4"}>Is there any kind of certificate of completion?</button>
                    </h3>
                    <div className={"accordion-collapse collapse"} id={"q-4"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                        <p>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                      </div>
                    </div>
                  </div>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-5"} aria-expanded={"false"} aria-controls={"q-5"}>YouTube is full of free tutorials, videos and courses. Why should I take any courses here?</button>
                    </h3>
                    <div className={"accordion-collapse collapse"} id={"q-5"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce in facilisis nibh. Vestibulum ac porttitor sapien. Curabitur laoreet malesuada gravida. Phasellus vehicula vestibulum consequat. Curabitur feugiat eget sem vitae laoreet. Fusce porttitor finibus tellus, quis condimentum nibh. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Vivamus vehicula malesuada magna at viverra. Fusce non est eget libero convallis fringilla suspendisse.</p>
                        <p>Nunc dolor velit, interdum finibus bibendum vel, mattis a magna. Mauris mollis sapien ac mi aliquet varius. Proin nec est nibh. Dignissim amet adipiscing massa integer.</p>
                      </div>
                    </div>
                  </div>

                  {/* Item */}
                  <div className={"accordion-item border-0 rounded-3 shadow-sm"}>
                    <h3 className={"accordion-header"}>
                      <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-6"} aria-expanded={"false"} aria-controls={"q-6"}>What happens if I forget or lose my password?</button>
                    </h3>
                    <div className={"accordion-collapse collapse"} id={"q-6"} data-bs-parent={"#faq"}>
                      <div className={"accordion-body fs-sm pt-0"}>
                        <p>Suspendisse viverra volutpat eros. Curabitur in scelerisque lacus, quis fringilla sem. Nunc rutrum vel magna et ullamcorper. Sed consectetur augue vitae ligula consectetur, eu dapibus justo molestie. Phasellus sit amet metus magna. Sed tincidunt tempus felis vitae commodo. Etiam lobortis justo in elit pretium, sit amet aliquet tellus euismod. Curabitur in purus sed turpis aliquet pretium. Nunc ut magna tempus, iaculis sem id, vulputate ipsum. Etiam fermentum malesuada quam, in tempus purus pulvinar at. Vestibulum auctor congue pharetra. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nulla facilisi. Nunc dolor velit, interdum finibus bibendum vel, mattis a magna. Mauris mollis sapien ac mi aliquet varius. Proin nec est nibh. In hac habitasse platea dictumst. Nullam porta risus vitae lectus pellentesque interdum. Proin ac leo fermentum, volutpat odio ut, lacinia erat. Suspendisse potenti. Praesent vitae faucibus lectus. Sed tincidunt at ex id maximus. Morbi tristique ullamcorper velit, non cursus libero eleifend quis. Aliquam aliquam odio dui.</p>
                      </div>
                    </div>
                  </div>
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
                      <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Features</a></li>
                      <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Integrations</a></li>
                      <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Our Clients</a></li>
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
