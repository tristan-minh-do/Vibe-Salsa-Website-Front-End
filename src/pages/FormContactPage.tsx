import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/contacts-v2.html. Original HTML was not modified. */
export default function FormContactPage(): JSX.Element {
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
      <header className={"header navbar navbar-expand-lg position-absolute navbar-sticky"}>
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


      {/* Links + Contact form */}
      <section className={"position-relative bg-secondary pt-5"}>
        <div className={"container position-relative zindex-2 pt-5"}>

          {/* Breadcrumb */}
          <nav className={"pt-lg-4 pb-3 mb-2 mb-sm-3"} aria-label={"breadcrumb"}>
            <ol className={"breadcrumb mb-0"}>
              <li className={"breadcrumb-item"}>
                <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
              </li>
              <li className={"breadcrumb-item active"} aria-current={"page"}>Contacts v.2</li>
            </ol>
          </nav>

          <div className={"row"}>

            {/* Contact links */}
            <div className={"col-xl-4 col-lg-5 pb-4 pb-sm-5 mb-2 mb-sm-0"}>
              <div className={"pe-lg-4 pe-xl-0"}>
                <h1 className={"pb-3 pb-md-4 mb-lg-5"}>Contact Us</h1>
                <div className={"d-flex align-items-start pb-3 mb-sm-1 mb-md-3"}>
                  <div className={"bg-light text-primary rounded-circle flex-shrink-0 fs-3 lh-1 p-3"}>
                    <i className={"bx bx-envelope"}></i>
                  </div>
                  <div className={"ps-3 ps-sm-4"}>
                    <h2 className={"h4 pb-1 mb-2"}>Email us</h2>
                    <p className={"mb-2"}>Please feel free to drop us a line. We will respond as soon as possible.</p>
                    <div className={"btn btn-link btn-lg px-0"}>
                      Leave a message
                      <i className={"bx bx-right-arrow-alt lead ms-2"}></i>
                    </div>
                  </div>
                </div>
                <div className={"d-flex align-items-start"}>
                  <div className={"bg-light text-primary rounded-circle flex-shrink-0 fs-3 lh-1 p-3"}>
                    <i className={"bx bx-group"}></i>
                  </div>
                  <div className={"ps-3 ps-sm-4"}>
                    <h2 className={"h4 pb-1 mb-2"}>Careers</h2>
                    <p className={"mb-2"}>Sit ac ipsum leo lorem magna nunc mattis maecenas non vestibulum.</p>
                    <div className={"btn btn-link btn-lg px-0"}>
                      Send an application
                      <i className={"bx bx-right-arrow-alt lead ms-2"}></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className={"col-xl-6 col-lg-7 offset-xl-2"}>
              <div className={"card border-light shadow-lg py-3 p-sm-4 p-md-5"}>
                <div className={"bg-dark position-absolute top-0 start-0 w-100 h-100 rounded-3 d-none d-dark-mode-block"}></div>
                <div className={"card-body position-relative zindex-2"}>
                  <h2 className={"card-title pb-3 mb-4"}>Get Online Consultation</h2>
                  <form className={"row g-4 needs-validation"} noValidate>
                    <div className={"col-12"}>
                      <label htmlFor={"fn"} className={"form-label fs-base"}>Full name</label>
                      <input type={"text"} className={"form-control form-control-lg"} id={"fn"} required />
                      <div className={"invalid-feedback"}>Please enter your full name!</div>
                    </div>
                    <div className={"col-12"}>
                      <label htmlFor={"email"} className={"form-label fs-base"}>Email address</label>
                      <input type={"email"} className={"form-control form-control-lg"} id={"email"} required />
                      <div className={"invalid-feedback"}>Please provid a valid email address!</div>
                    </div>
                    <div className={"col-12"}>
                      <label htmlFor={"specialist"} className={"form-label fs-base"}>Specialist</label>
                      <select className={"form-select form-select-lg"} id={"specialist"} required>
                        <option value={""} defaultChecked disabled>Choose a specialist</option>
                        <option value={"Therapist"}>Therapist</option>
                        <option value={"Dentist"}>Dentist</option>
                        <option value={"Cardiologist"}>Cardiologist</option>
                        <option value={"Pediatrician"}>Pediatrician</option>
                        <option value={"Gynecologist"}>Gynecologist</option>
                        <option value={"Surgeon"}>Surgeon</option>
                      </select>
                      <div className={"invalid-feedback"}>Choose a specialist from the list!</div>
                    </div>
                    <div className={"col-sm-6"}>
                      <label htmlFor={"date"} className={"form-label fs-base"}>Date</label>
                      <input type={"text"} className={"form-control form-control-lg"} id={"date"} data-format={"{\"date\": true, \"datePattern\": [\"m\", \"d\"]}"} placeholder={"mm/dd"} required />
                      <div className={"invalid-feedback"}>Enter a date!</div>
                    </div>
                    <div className={"col-sm-6"}>
                      <label htmlFor={"time"} className={"form-label fs-base"}>Time</label>
                      <input type={"text"} className={"form-control form-control-lg"} id={"time"} data-format={"{\"time\": true, \"timePattern\": [\"h\", \"m\"]}"} placeholder={"hh:mm"} required />
                      <div className={"invalid-feedback"}>Enter a time!</div>
                    </div>
                    <div className={"col-12 pt-2 pt-sm-3"}>
                      <button type={"submit"} className={"btn btn-lg btn-primary w-100 w-sm-auto"}>Make an appointment</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"position-absolute bottom-0 start-0 w-100 bg-light"} style={{ "height": "8rem" }}></div>
      </section>


      {/* Branches */}
      <section className={"container py-2 py-lg-4 py-xl-5 mb-2 mb-md-3"}>
        <div className={"row py-5"}>
          <div className={"col-lg-6 mb-5 mb-lg-0"}>
            <div className={"d-flex flex-column h-100 shadow-sm rounded-3 overflow-hidden"}>
              <iframe className={"d-block h-100"} src={"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5020.057277316842!2d-122.40737351959179!3d37.73986147046842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xd5ce6be90058bc85!2sOur%20Planet%20Recycling%20S.F.!5e0!3m2!1sen!2sua!4v1653946944869!5m2!1sen!2sua"} style={{ "border": "0", "minHeight": "300px" }} allowFullScreen loading={"lazy"} title={"Map"}></iframe>
            </div>
          </div>
          <div className={"col-lg-5 offset-lg-1"}>
            <h2 className={"h4 mb-4"}>Medical Center 1</h2>
            <ul className={"list-unstyled pb-2 pb-lg-0 mb-4 mb-lg-5"}>
              <li className={"d-flex pb-1 mb-2"}>
                <i className={"bx bx-map text-primary fs-xl me-2"} style={{ "marginTop": ".125rem" }}></i>
                445 Bayshor Blvd, San Francisco, CA 94124
              </li>
              <li className={"d-flex pb-1 mb-2"}>
                <i className={"bx bx-phone-call text-primary fs-xl me-2"} style={{ "marginTop": ".125rem" }}></i>
                (406) 555-0120
              </li>
              <li className={"d-flex"}>
                <i className={"bx bx-time-five text-primary fs-xl me-2"} style={{ "marginTop": ".125rem" }}></i>
                <div>
                  <strong className={"text-nav"}>Mon - Fri</strong>: 9:00 am - 22:00 am
                  <br />
                  <strong className={"text-nav"}>Sat - Sun:</strong>: 9:00 am - 20:00 am
                </div>
              </li>
            </ul>
            <h2 className={"h4 mb-4"}>Medical Center 2</h2>
            <ul className={"list-unstyled pb-2 pb-lg-0 mb-4 mb-lg-5"}>
              <li className={"d-flex pb-1 mb-2"}>
                <i className={"bx bx-map text-primary fs-xl me-2"} style={{ "marginTop": ".125rem" }}></i>
                2464 Royal Ln. Mesa, New Jersey 45463
              </li>
              <li className={"d-flex pb-1 mb-2"}>
                <i className={"bx bx-phone-call text-primary fs-xl me-2"} style={{ "marginTop": ".125rem" }}></i>
                (406) 544-0123
              </li>
              <li className={"d-flex"}>
                <i className={"bx bx-time-five text-primary fs-xl me-2"} style={{ "marginTop": ".125rem" }}></i>
                <div>
                  <strong className={"text-nav"}>Mon - Fri</strong>: 9:00 am - 22:00 am
                  <br />
                  <strong className={"text-nav"}>Sat - Sun:</strong>: 9:00 am - 20:00 am
                </div>
              </li>
            </ul>
            <div className={"d-flex pt-1 pt-md-3 pt-xl-4"}>
              <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook me-3"} aria-label={"Facebook"}>
                <i className={"bx bxl-facebook"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram me-3"} aria-label={"Instagram"}>
                <i className={"bx bxl-instagram"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter me-3"} aria-label={"Twitter"}>
                <i className={"bx bxl-twitter"}></i>
              </a>
              <a href={"#"} className={"btn btn-icon btn-secondary btn-youtube"} aria-label={"YouTube"}>
                <i className={"bx bxl-youtube"}></i>
              </a>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Prices</a></li>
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
