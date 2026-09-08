import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-medical.html. Original HTML was not modified. */
export default function LandingMedicalPage(): JSX.Element {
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
                  <a href={"#"} className={"nav-link dropdown-toggle active"} data-bs-toggle={"dropdown"} aria-current={"page"}>Landings</a>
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


      {/* Hero */}
      <section className={"position-relative pt-md-3 pt-lg-5 mb-md-3 mb-lg-5"}>
        <div className={"container position-relative zindex-5 pt-5"}>
          <div className={"row mt-4 pt-5"}>
            <div className={"col-xl-4 col-lg-5 text-center text-lg-start pb-3 pb-md-4 pb-lg-0"}>
              <h1 className={"fs-xl text-uppercase"}>Professional Medical Center</h1>
              <h3 className={"display-4 pb-md-2 pb-lg-4"}>We Take Care of Your Health</h3>
              <p className={"fs-lg"}>Don't have insurance? <a href={"#"} className={"fw-medium"}>Click here.</a></p>
            </div>
            <div className={"col-xl-5 col-lg-6 offset-xl-1 position-relative zindex-5 mb-5 mb-lg-0"}>
              <div className={"rellax card bg-primary border-0 shadow-primary py-2 p-sm-4 p-lg-5"} data-rellax-speed={"-1"} data-disable-parallax-down={"lg"}>
                <div className={"card-body p-lg-3"}>
                  <h2 className={"text-light pb-1 pb-md-3"}>Silicon Medical Center</h2>
                  <p className={"fs-lg text-light pb-2 pb-md-0 mb-4 mb-md-5"}>Our medical center provides a wide range of health care services. We use only advanced technologies to keep your family happy and healthy, without any unexpected surprises. We appreciate your trust greatly. Our patients choose us and our services because they know we are the best.</p>
                  <a href={"#"} className={"btn btn-light btn-lg"}>
                    About Us
                    <i className={"bx bx-right-arrow-alt lh-1 fs-4 ms-2 me-n2"}></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className={"d-none d-lg-block"} style={{ "marginTop": "-165px" }}></div>
          <div className={"row align-items-end"}>
            <div className={"col-lg-6 d-none d-lg-block"}>
              <img src={"/assets/img/landing/medical/hero-img-2.jpg"} className={"rellax rounded-3"} alt={"Image"} data-rellax-speed={"1.35"} data-disable-parallax-down={"md"} />
            </div>
            <div className={"col-lg-6 d-flex flex-column flex-md-row align-items-center justify-content-between"}>
              <div className={"d-flex align-items-center ps-xl-5 mb-4 mb-md-0"}>
                <div className={"btn btn-icon btn-secondary btn-lg pe-none rounded d-lg-none d-xl-inline-flex"}>
                  <i className={"bx bx-time text-primary fs-3"}></i>
                </div>
                <ul className={"list-unstyled ps-3 ps-lg-0 ps-xl-3 mb-0"}>
                  <li><strong className={"text-dark"}>Mon – Fri:</strong> 9:00 am – 22:00 pm</li>
                  <li><strong className={"text-dark"}>Sat – Sun:</strong> 9:00 am – 20:00 pm</li>
                </ul>
              </div>
              <a href={"#"} className={"btn btn-primary btn-lg shadow-primary"}>Make an appointment</a>
            </div>
          </div>
        </div>
        <div className={"d-none d-lg-block position-absolute top-0 end-0 w-50 d-flex flex-column ps-3"} style={{ "height": "calc(100% - 108px)" }}>
          <div className={"w-100 h-100 overflow-hidden bg-position-center bg-repeat-0 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/landing/medical/hero-img-1.jpg)", "borderBottomLeftRadius": ".5rem" }}></div>
        </div>
      </section>


      {/* Icon boxes (Features) */}
      <section className={"container py-5 mb-2 mb-md-4 mb-lg-5"}>
        <div className={"row row-cols-1 row-cols-md-3 g-4 pt-2 pt-md-4 pb-lg-2"}>

          {/* Item */}
          <div className={"col"}>
            <div className={"card flex-column flex-sm-row flex-md-column flex-xxl-row align-items-center card-hover border-primary h-100"}>
              <img src={"/assets/img/landing/medical/icons/doctor.svg"} width={168} alt={"Doctor icon"} />
              <div className={"card-body text-center text-sm-start text-md-center text-xxl-start pb-3 pb-sm-2 pb-md-3 pb-xxl-2"}>
                <h3 className={"h5 mb-2 mt-n4 mt-sm-0 mt-md-n4 mt-xxl-0"}>Find a Doctor</h3>
                <p className={"fs-sm mb-1"}>Search the right doctor by location and specialty.</p>
                <a href={"#"} className={"btn btn-link stretched-link px-0"}>
                  See all doctors
                  <i className={"bx bx-right-arrow-alt fs-xl ms-1"}></i>
                </a>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card flex-column flex-sm-row flex-md-column flex-xxl-row align-items-center card-hover border-primary h-100"}>
              <img src={"/assets/img/landing/medical/icons/ambulance.svg"} width={168} alt={"Ambulance icon"} />
              <div className={"card-body text-center text-sm-start text-md-center text-xxl-start pb-3 pb-sm-2 pb-md-3 pb-xxl-2"}>
                <h3 className={"h5 mb-3 mt-n4 mt-sm-0 mt-md-n4 mt-xxl-0"}>Emergency Service</h3>
                <p className={"d-flex align-items-center text-nav fs-xl fw-medium mb-2"}>
                  <i className={"bx bx-phone-call fs-4 text-muted me-1"}></i>
                  (406) 555-0120
                </p>
                <a href={"#"} className={"btn btn-link stretched-link px-0"}>
                  Contact us
                  <i className={"bx bx-right-arrow-alt fs-xl ms-1"}></i>
                </a>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card flex-column flex-sm-row flex-md-column flex-xxl-row align-items-center card-hover border-primary h-100"}>
              <img src={"/assets/img/landing/medical/icons/virus.svg"} width={168} alt={"Virus icon"} />
              <div className={"card-body text-center text-sm-start text-md-center text-xxl-start pb-3 pb-sm-2 pb-md-3 pb-xxl-2"}>
                <h3 className={"h5 mb-2 mt-n4 mt-sm-0 mt-md-n4 mt-xxl-0"}>COVID-19 Info</h3>
                <p className={"fs-sm mb-1"}>We offer quick COVID-19 testing by appointment.</p>
                <a href={"#"} className={"btn btn-link stretched-link px-0"}>
                  Learn more
                  <i className={"bx bx-right-arrow-alt fs-xl ms-1"}></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Video showreel */}
      <section className={"container text-center pb-5 mb-3 mb-md-4 mb-lg-5"}>
        <h2 className={"h1 pt-1 mb-4"}>See What Makes Us Different</h2>
        <div className={"row justify-content-center mb-md-2 mb-lg-5"}>
          <div className={"col-lg-6 col-md-8"}>
            <p className={"fs-lg text-muted mb-lg-0"}>Your best care begins here. Hurry up to get top health care quality from leading doctors of the world.</p>
          </div>
        </div>
        <div className={"position-relative rounded-3 overflow-hidden mb-lg-3"}>
          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center zindex-5"}>
            <a href={"https://www.youtube.com/watch?v=wJC1LFT_GD0"} className={"btn btn-video btn-icon btn-xl stretched-link bg-white"} data-bs-toggle={"video"} aria-label={"Play video"}>
              <i className={"bx bx-play"}></i>
            </a>
          </div>
          <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-35"}></span>
          <img src={"/assets/img/landing/medical/video-cover.jpg"} alt={"Cover image"} />
        </div>
      </section>


      {/* Services */}
      <section className={"container pb-5 mb-md-2 mb-lg-5"}>
        <div className={"row"}>
          <div className={"col-lg-4 text-center text-lg-start pb-3 pb-lg-0 mb-4 mb-lg-0"}>
            <h2 className={"h1 mb-lg-4"}>Highly Innovative Technology & Services</h2>
            <p className={"pb-4 mb-0 mb-lg-3"}>We appreciate your trust greatly. Our patients choose us and our services because they know we are the best. We offer complete health care to individuals with various health concerns.</p>
            <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>All services</a>
          </div>
          <div className={"col-xl-7 col-lg-8 offset-xl-1"}>
            <div className={"row row-cols-1 row-cols-md-2"}>
              <div className={"col"}>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/cardiology.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Cardiology</h3>
                      <p className={"pb-2 mb-1"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo.</p>
                      <a href={"services-single-v2.html"} className={"btn btn-link stretched-link px-0"}>
                        Learn more
                        <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/scalpel.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Surgery</h3>
                      <p className={"pb-2 mb-1"}>Mattis urna ultricies non amet, purus in auctor non. Odio vulputate ac nibh.</p>
                      <a href={"services-single-v2.html"} className={"btn btn-link stretched-link px-0"}>
                        Learn more
                        <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/x-ray.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Radiology</h3>
                      <p className={"pb-2 mb-1"}>Faucibus cursus maecenas lorem cursus nibh.</p>
                      <a href={"services-single-v2.html"} className={"btn btn-link stretched-link px-0"}>
                        Learn more
                        <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"col"}>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/stethoscope.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Family Medicine</h3>
                      <p className={"pb-2 mb-1"}>Augue pulvinar justo, fermentum fames aliquam.</p>
                      <a href={"services-single-v2.html"} className={"btn btn-link stretched-link px-0"}>
                        Learn more
                        <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/lungs.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Pulmonary</h3>
                      <p className={"pb-2 mb-1"}>Ullamcorper in magna varius quisque enim tempor iaculis proin sed.</p>
                      <a href={"services-single-v2.html"} className={"btn btn-link stretched-link px-0"}>
                        Learn more
                        <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
                      </a>
                    </div>
                  </div>
                </div>
                <div className={"card card-hover bg-secondary border-0 mb-4"}>
                  <div className={"card-body d-flex align-items-start"}>
                    <div className={"flex-shrink-0 bg-light rounded-3 p-3"}>
                      <img src={"/assets/img/landing/medical/services/tooth.svg"} width={28} alt={"Icon"} />
                    </div>
                    <div className={"ps-4"}>
                      <h3 className={"h5 pb-2 mb-1"}>Dental Care</h3>
                      <p className={"pb-2 mb-1"}>Faucibus cursus maecenas lorem cursus nibh. Sociis sit facilisis dolor arcu.</p>
                      <a href={"services-single-v2.html"} className={"btn btn-link stretched-link px-0"}>
                        Learn more
                        <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA carousel */}
      <section className={"pb-5 mb-2 mb-md-4 mb-lg-5"} style={{ "paddingTop": "80px" }}>
        <div className={"bg-secondary pb-lg-4 pb-xl-5"}>
          <div className={"container pb-4 pb-md-5"}>
            <div className={"row"}>
              <div className={"col-xl-5 col-lg-6"} style={{ "marginTop": "-80px" }}>

                {/* Swiper tabs */}
                <div className={"swiper-tabs mx-auto"} style={{ "maxWidth": "526px" }}>
                  <div id={"image-1"} className={"swiper-tab active"}>
                    <img src={"/assets/img/landing/medical/cta/01.jpg"} className={"rounded-3"} alt={"Image"} />
                  </div>
                  <div id={"image-2"} className={"swiper-tab"}>
                    <img src={"/assets/img/landing/medical/cta/02.jpg"} className={"rounded-3"} alt={"Image"} />
                  </div>
                </div>
              </div>
              <div className={"col-xl-5 col-lg-6 offset-xl-1 pt-2 pt-md-4 pt-lg-5 mt-4"}>

                {/* Slider prev/next buttons */}
                <div className={"d-flex justify-content-center justify-content-lg-start pb-3 mb-3"}>
                  <button type={"button"} id={"prev"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                    <i className={"bx bx-chevron-left"}></i>
                  </button>
                  <button type={"button"} id={"next"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                    <i className={"bx bx-chevron-right"}></i>
                  </button>
                </div>

                {/* Swiper slider */}
                <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n                  \"spaceBetween\": 30,\n                  \"loop\": true,\n                  \"tabs\": true,\n                  \"navigation\": {\n                    \"prevEl\": \"#prev\",\n                    \"nextEl\": \"#next\"\n                  }\n                }"}>
                  <div className={"swiper-wrapper text-center text-lg-start"}>

                    {/* Item */}
                    <div className={"swiper-slide pb-4"} data-swiper-tab={"#image-1"}>
                      <h2 className={"h1 mb-4"}>New Service — Start Your Care <span className={"text-success"}>Online</span> Now</h2>
                      <p className={"pb-2 pb-xl-0 mb-4 mb-xl-5"}>Morbi lacus vulputate mauris ut et nunc, tempor. Placerat augue eu amet feugiat mi sagittis velit. Sed suscipit nunc suspendisse morbi pharetra libero consectetur. Proin eros sollicitudin augue tempus. Aliquet id sit donec aliquam.</p>
                      <a href={"#"} className={"btn btn-success btn-lg shadow-success"}>Learn more</a>
                    </div>

                    {/* Item */}
                    <div className={"swiper-slide pb-4"} data-swiper-tab={"#image-2"}>
                      <h2 className={"h1 mb-4"}>Support Groups for <span className={"text-danger"}>Depression</span> & Anxiety</h2>
                      <p className={"pb-2 pb-xl-0 mb-4 mb-xl-5"}>Magna cursus feugiat sed sodales praesent vehicula integer arcu. Felis duis lectus felis, tempus aliquet quis non. At integer consectetur eget nunc, fames. Et facilisi vel, luctus sed interdum vitae nec, velit. Maecenas purus et pharetra, at volutpat aenean.</p>
                      <a href={"#"} className={"btn btn-danger btn-lg shadow-danger"}>Learn more</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Team */}
      <section className={"container pt-xl-2 pb-5 mb-md-3 mb-lg-5"}>
        <div className={"d-md-flex align-items-center justify-content-between text-center text-md-start pb-1 pb-lg-0 mb-4 mb-lg-5"}>
          <h2 className={"h1 mb-md-0"}>Qualified Medical Specialists</h2>
          <a href={"#"} className={"btn btn-outline-primary"}>
            See all doctors
            <i className={"bx bx-right-arrow-alt fs-xl ms-2 me-n1"}></i>
          </a>
        </div>
        <div className={"row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4"}>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/16.jpg"} className={"rounded-3"} alt={"Dr. Ronald Richards"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                      <i className={"bx bxl-twitter"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Ronald Richards</h3>
                <p className={"fs-sm mb-2"}>Neurosurgeon</p>
                <div className={"d-flex align-items-center justify-content-center"}>
                  <div className={"text-nowrap me-1"}>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                  </div>
                  <span className={"fs-xs text-muted"}>(19 reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/17.jpg"} className={"rounded-3"} alt={"Dr. Esther Howard"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                      <i className={"bx bxl-twitter"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Esther Howard</h3>
                <p className={"fs-sm mb-2"}>Therapist</p>
                <div className={"d-flex align-items-center justify-content-center"}>
                  <div className={"text-nowrap me-1"}>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                  </div>
                  <span className={"fs-xs text-muted"}>(4 reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/18.jpg"} className={"rounded-3"} alt={"Dr. Jerome Bell"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                      <i className={"bx bxl-twitter"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Jerome Bell</h3>
                <p className={"fs-sm mb-2"}>Anesthesiologist</p>
                <div className={"d-flex align-items-center justify-content-center"}>
                  <div className={"text-nowrap me-1"}>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bx-star text-muted fs-sm opacity-75"}></i>
                  </div>
                  <span className={"fs-xs text-muted"}>(12 reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/19.jpg"} className={"rounded-3"} alt={"Dr. Ralph Edwards"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                      <i className={"bx bxl-twitter"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Ralph Edwards</h3>
                <p className={"fs-sm mb-2"}>Surgeon</p>
                <div className={"d-flex align-items-center justify-content-center"}>
                  <div className={"text-nowrap me-1"}>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                  </div>
                  <span className={"fs-xs text-muted"}>(8 reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/20.jpg"} className={"rounded-3"} alt={"Dr. Darrell Steward"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                      <i className={"bx bxl-twitter"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Darrell Steward</h3>
                <p className={"fs-sm mb-2"}>Cardiologist</p>
                <div className={"d-flex align-items-center justify-content-center"}>
                  <div className={"text-nowrap me-1"}>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bx-star text-muted fs-sm opacity-75"}></i>
                  </div>
                  <span className={"fs-xs text-muted"}>(14 reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/21.jpg"} className={"rounded-3"} alt={"Dr. Annette Black"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                      <i className={"bx bxl-twitter"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Annette Black</h3>
                <p className={"fs-sm mb-2"}>Pediatrician</p>
                <div className={"d-flex align-items-center justify-content-center"}>
                  <div className={"text-nowrap me-1"}>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bx-star text-muted fs-sm opacity-75"}></i>
                  </div>
                  <span className={"fs-xs text-muted"}>(10 reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/22.jpg"} className={"rounded-3"} alt={"Dr. Dianne Russell"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                      <i className={"bx bxl-twitter"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Dianne Russell</h3>
                <p className={"fs-sm mb-2"}>Dentist</p>
                <div className={"d-flex align-items-center justify-content-center"}>
                  <div className={"text-nowrap me-1"}>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                  </div>
                  <span className={"fs-xs text-muted"}>(5 reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/23.jpg"} className={"rounded-3"} alt={"Dr. Courtney Henry"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-primary opacity-35 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white"} aria-label={"Twitter"}>
                      <i className={"bx bxl-twitter"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Dr. Courtney Henry</h3>
                <p className={"fs-sm mb-2"}>Gynecologist</p>
                <div className={"d-flex align-items-center justify-content-center"}>
                  <div className={"text-nowrap me-1"}>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                    <i className={"bx bxs-star text-warning fs-sm"}></i>
                  </div>
                  <span className={"fs-xs text-muted"}>(16 reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Testimonials (Carousel) */}
      <section className={"bg-secondary py-5 mb-2 mb-md-4 mb-lg-5"}>
        <div className={"container pt-lg-4 mt-1"}>
          <h2 className={"h1 text-center pb-3 pb-md-4 pb-xl-5"}>What Our Patients Say</h2>
        </div>
        <div className={"pb-lg-3 px-2 px-sm-0"}>
          <div className={"swiper"} data-swiper-options={"{\n            \"slidesPerView\": 1,\n            \"centeredSlides\": true,\n            \"spaceBetween\": 8,\n            \"loop\": true,\n            \"pagination\": {\n              \"el\": \".swiper-pagination\",\n              \"clickable\": true\n            },\n            \"breakpoints\": {\n              \"500\": {\n                \"slidesPerView\": 2,\n                \"spaceBetween\": 24\n              },\n              \"1000\": {\n                \"slidesPerView\": 4,\n                \"spaceBetween\": 24\n              },\n              \"1500\": {\n                \"slidesPerView\": 6,\n                \"spaceBetween\": 24\n              }\n            }\n          }"}>
            <div className={"swiper-wrapper"}>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                  <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                    <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body pb-3 mb-0"}>
                      <p className={"mb-0"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>
                    </blockquote>
                    <div className={"card-footer border-0 text-nowrap pt-0"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bx-star text-muted opacity-75"}></i>
                      <i className={"bx bx-star text-muted opacity-75"}></i>
                    </div>
                  </div>
                  <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                    <img src={"/assets/img/avatar/30.jpg"} width={48} className={"rounded"} alt={"Fannie Summers"} />
                    <div className={"ps-3"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Fannie Summers</h6>
                      <span className={"fs-xs text-muted"}>Medical Center patient</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                  <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                    <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body pb-3 mb-0"}>
                      <p className={"mb-0"}>Phasellus luctus nisi id orci condimentum, at cursus nisl vestibulum. Orci varius natoque penatibus et magnis dis parturient montes.</p>
                    </blockquote>
                    <div className={"card-footer border-0 text-nowrap pt-0"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                    </div>
                  </div>
                  <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                    <img src={"/assets/img/avatar/32.jpg"} width={48} className={"rounded"} alt={"Robert Fox"} />
                    <div className={"ps-3"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Robert Fox</h6>
                      <span className={"fs-xs text-muted"}>Medical Center patient</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                  <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                    <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body pb-3 mb-0"}>
                      <p className={"mb-0"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris ipsum odio, bibendum ornare mi at, efficitur urna.</p>
                    </blockquote>
                    <div className={"card-footer border-0 text-nowrap pt-0"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bx-star text-muted opacity-75"}></i>
                    </div>
                  </div>
                  <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                    <img src={"/assets/img/avatar/31.jpg"} width={48} className={"rounded"} alt={"Annette Black"} />
                    <div className={"ps-3"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Annette Black</h6>
                      <span className={"fs-xs text-muted"}>Medical Center patient</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                  <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                    <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body pb-3 mb-0"}>
                      <p className={"mb-0"}>Etiam augue ante, imperdiet et nunc sed, bibendum faucibus est. Suspendisse egestas facilisis erat eu eleifend.</p>
                    </blockquote>
                    <div className={"card-footer border-0 text-nowrap pt-0"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bx-star text-muted opacity-75"}></i>
                      <i className={"bx bx-star text-muted opacity-75"}></i>
                    </div>
                  </div>
                  <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                    <img src={"/assets/img/avatar/34.jpg"} width={48} className={"rounded"} alt={"Jerome Bell"} />
                    <div className={"ps-3"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Jerome Bell</h6>
                      <span className={"fs-xs text-muted"}>Medical Center patient</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                  <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                    <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body pb-3 mb-0"}>
                      <p className={"mb-0"}>Pellentesque finibus congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>
                    </blockquote>
                    <div className={"card-footer border-0 text-nowrap pt-0"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bx-star text-muted opacity-75"}></i>
                    </div>
                  </div>
                  <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                    <img src={"/assets/img/avatar/35.jpg"} width={48} className={"rounded"} alt={"Albert Flores"} />
                    <div className={"ps-3"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Albert Flores</h6>
                      <span className={"fs-xs text-muted"}>Medical Center patient</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                  <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                    <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body pb-3 mb-0"}>
                      <p className={"mb-0"}>Nulla volutpat consectetur congue egestas egestas uni suspendisse blandit parturient.</p>
                    </blockquote>
                    <div className={"card-footer border-0 text-nowrap pt-0"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                    </div>
                  </div>
                  <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                    <img src={"/assets/img/avatar/33.jpg"} width={48} className={"rounded"} alt={"Jenny Wilson"} />
                    <div className={"ps-3"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Jenny Wilson</h6>
                      <span className={"fs-xs text-muted"}>Medical Center patient</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                  <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                    <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body pb-3 mb-0"}>
                      <p className={"mb-0"}>Vivamus iaculis facilisis pretium. Pellentesque vitae mi odio. Donec imperdiet pellentesque ipsum quis pharetra. Nullam dolor sem.</p>
                    </blockquote>
                    <div className={"card-footer border-0 text-nowrap pt-0"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bx-star text-muted opacity-75"}></i>
                    </div>
                  </div>
                  <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                    <img src={"/assets/img/avatar/37.jpg"} width={48} className={"rounded"} alt={"Cameron Williamson"} />
                    <div className={"ps-3"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Cameron Williamson</h6>
                      <span className={"fs-xs text-muted"}>Medical Center patient</span>
                    </div>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Pagination (bullets) */}
            <div className={"swiper-pagination position-relative pt-1 pt-sm-3 mt-5"}></div>
          </div>
        </div>
      </section>


      {/* Latest news */}
      <section className={"container py-5 mb-1 mb-md-4 mb-lg-5"}>
        <h2 className={"h1 text-center pt-1 pb-4 mb-1 mb-lg-3"}>Latest News & Healthy Tips</h2>
        <div className={"position-relative px-xl-5"}>
          
          {/* Slider prev/next buttons */}
          <button type={"button"} id={"prev-news"} className={"btn btn-prev btn-icon btn-sm position-absolute top-50 start-0 translate-middle-y d-none d-xl-inline-flex"} aria-label={"Previous"}>
            <i className={"bx bx-chevron-left"}></i>
          </button>
          <button type={"button"} id={"next-news"} className={"btn btn-next btn-icon btn-sm position-absolute top-50 end-0 translate-middle-y d-none d-xl-inline-flex"} aria-label={"Next"}>
            <i className={"bx bx-chevron-right"}></i>
          </button>

          {/* Slider */}
          <div className={"px-xl-2"}>
            <div className={"swiper mx-n2"} data-swiper-options={"{\n              \"slidesPerView\": 1,\n              \"loop\": true,\n              \"pagination\": {\n                \"el\": \".swiper-pagination\",\n                \"clickable\": true\n              },\n              \"navigation\": {\n                \"prevEl\": \"#prev-news\",\n                \"nextEl\": \"#next-news\"\n              },\n              \"breakpoints\": {\n                \"500\": {\n                  \"slidesPerView\": 2\n                },\n                \"1000\": {\n                  \"slidesPerView\": 3\n                }\n              }\n            }"}>
              <div className={"swiper-wrapper"}>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/landing/medical/news/01.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Diseases</a>
                        <span className={"fs-sm text-muted"}>12 hours ago</span>
                      </div>
                      <h3 className={"h5 mb-0"}>
                        <a href={"#"}>Updates on COVID-19 vaccination efforts in your area</a>
                      </h3>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/36.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Ralph Edwards</h6>
                          <span className={"fs-sm text-muted"}>MBBS, MD Gynaecology</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/landing/medical/news/02.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Healthy Tips</a>
                        <span className={"fs-sm text-muted"}>1 day ago</span>
                      </div>
                      <h3 className={"h5 mb-0"}>
                        <a href={"#"}>New drug to halt dementia after multiple head injuries</a>
                      </h3>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/37.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Jenny Wilson</h6>
                          <span className={"fs-sm text-muted"}>Ph.D. Physiology</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/landing/medical/news/03.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Psychology</a>
                        <span className={"fs-sm text-muted"}>Nov 24, 2023</span>
                      </div>
                      <h3 className={"h5 mb-0"}>
                        <a href={"#"}>Empowering women to make their health a priority</a>
                      </h3>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/38.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Albert Flores</h6>
                          <span className={"fs-sm text-muted"}>M.Sc. Clinical Neuroscience</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto pb-3"}>
                  <article className={"card h-100 border-0 shadow-sm mx-2"}>
                    <div className={"position-relative"}>
                      <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                      <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                        <i className={"bx bx-bookmark"}></i>
                      </a>
                      <img src={"/assets/img/landing/medical/news/04.jpg"} className={"card-img-top"} alt={"Image"} />
                    </div>
                    <div className={"card-body pb-4"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Health</a>
                        <span className={"fs-sm text-muted"}>Oct 13, 2023</span>
                      </div>
                      <h3 className={"h5 mb-0"}>
                        <a href={"#"}>Vitamin D: benefits, deficiency, sources, and dosage</a>
                      </h3>
                    </div>
                    <div className={"card-footer py-4"}>
                      <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                        <img src={"/assets/img/avatar/37.jpg"} className={"rounded"} width={48} alt={"Avatar"} />
                        <div className={"ps-3"}>
                          <h6 className={"fs-base fw-semibold mb-0"}>Jenny Wilson</h6>
                          <span className={"fs-sm text-muted"}>Ph.D. Physiology</span>
                        </div>
                      </a>
                    </div>
                  </article>
                </div>
              </div>
    
              {/* Pagination (bullets) */}
              <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
            </div>
          </div>
        </div>
      </section>


      {/* Contacts */}
      <section className={"container pb-5 mb-1 mb-md-4 mb-lg-5"}>
        <div className={"row pb-xl-3"}>
          <div className={"col-md-6 pb-2 pb-md-0 mb-4 mb-md-0"}>
            <div className={"gallery rounded-3 shadow-sm"}>
              <a href={"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17239.8060668495!2d-122.43668227971098!3d37.741526659411576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808f7e1259a3ed73%3A0xaae7371cd8db1e38!2sNoe%20Valley%20Bakery!5e0!3m2!1sen!2sua!4v1637757959377!5m2!1sen!2sua"} data-iframe={"true"} className={"gallery-item rounded-3"} data-sub-html={"<h6 class=\"fs-sm text-light\">Noe Valley Bakery 24th Street, San Francisco, CA, USA</h6>"}>
                <i className={"bx bxs-map text-primary display-5 position-absolute top-50 start-50 translate-middle mb-0"}></i>
                <img src={"/assets/img/landing/medical/map.jpg"} alt={"Map cover"} />
                <div className={"gallery-item-caption fs-sm fw-medium"}>Expand the map</div>
              </a>
            </div>
          </div>
          <div className={"col-xl-5 col-md-6 offset-xl-1"}>
            <h2 className={"h1 pb-4 mb-1 mb-lg-3"}>Get Free Professional Consultation</h2>
            <ul className={"list-unstyled pb-3 mb-0 mb-lg-3"}>
              <li className={"d-flex mb-3"}>
                <i className={"bx bx-map text-muted fs-xl mt-1 me-2"}></i>
                Noe Valley Bakery 24th Street, San Francisco, CA, USA
              </li>
              <li className={"d-flex mb-3"}>
                <i className={"bx bx-phone-call text-muted fs-xl mt-1 me-2"}></i>
                (406) 555-0120
              </li>
              <li className={"d-flex mb-3"}>
                <i className={"bx bx-time text-muted fs-xl mt-1 me-2"}></i>
                <div>
                  <div><span className={"text-dark fw-semibold me-1"}>Mon – Fri:</span>9:00 am – 22:00 pm</div>
                  <div><span className={"text-dark fw-semibold me-1"}>Sat – Sun:</span>9:00 am – 20:00 pm</div>
                </div>
              </li>
              <li className={"d-flex mb-3"}>
                <i className={"bx bx-envelope text-muted fs-xl mt-1 me-2"}></i>
                example@email.com
              </li>
            </ul>
            <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>Make an appointment</a>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-secondary pt-5 pb-4 pb-lg-5"}>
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
