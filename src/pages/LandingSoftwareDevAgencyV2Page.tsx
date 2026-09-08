import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-software-dev-agency-v2.html. Original HTML was not modified. */
export default function LandingSoftwareDevAgencyV2Page(): JSX.Element {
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
                  <a href={"#"} className={"nav-link dropdown-toggle active"} data-bs-toggle={"dropdown"} aria-current={"page"}>Landings</a>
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
                  <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Pages</a>
                  <div className={"dropdown-menu dropdown-menu-dark"}>
                    <div className={"d-lg-flex pt-lg-3"}>
                      <div className={"mega-dropdown-column"}>
                        <h6 className={"text-light px-3 mb-2"}>About</h6>
                        <ul className={"list-unstyled mb-3"}>
                          <li><a href={"about-v1.html"} className={"dropdown-item py-1"}>About v.1</a></li>
                          <li><a href={"about-v2.html"} className={"dropdown-item py-1"}>About v.2</a></li>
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


      {/* Hero + BG parallax */}
      <section className={"jarallax bg-dark min-vh-100"} data-jarallax={""} data-speed={"0.4"} data-bs-theme={"dark"}>
        <span className={"position-absolute top-0 start-0 w-100 h-100"} style={{ "background": "radial-gradient(116.18% 118% at 50% 100%, rgba(99, 102, 241, 0.1) 0%, rgba(218, 70, 239, 0.05) 41.83%, rgba(241, 244, 253, 0.07) 82.52%)" }}></span>
        <div className={"jarallax-img"} style={{ "backgroundImage": "url(/assets/img/landing/software-agency-2/hero-bg.png)" }}></div>
        <div className={"min-vh-100 d-flex flex-column py-5"}>

          <div className={"container position-relative text-center zindex-5 pt-4 pt-md-5 pb-5 mt-auto"}>
            <div className={"row mt-5"}>
              <div className={"col-xl-10 mx-auto"}>
                <h1 className={"display-1 mb-md-4 pb-3"}>Software Development Experts</h1>
                <p className={"text-body mx-auto mb-md-5 mb-4 pb-xl-2 pb-md-0 pb-sm-2 fs-5"} style={{ "maxWidth": "36.5rem" }}>
                  We are experts with
                  <img src={"/assets/img/landing/software-agency-2/clutch-rating.png"} width={136} alt={"Clutch rating"} className={"d-inline-block mt-n3 ms-1"} />
                  providing the widest range of IT services and solutions for growing your business.
                </p>
                <a href={"#"} className={"btn btn-lg btn-primary shadow-primary"}>Start your project</a>
              </div>
            </div>
          </div>
          <div className={"container mt-auto pb-lg-2 pb-xl-3"}>
            <ul className={"list-unstyled d-flex align-items-start justify-content-center flex-wrap text-nowrap mt-xl-0 mt-md-n4 mt-sm-n3 mt-n2 ms-md-n4 ms-n3 mb-0 pt-lg-5 pt-md-4"}>
              <li className={"d-flex align-items-center text-body mt-md-4 mt-sm-3 mt-2 ms-md-4 ms-3"}>
                <i className={"bx bx-check-circle me-2 fs-5 text-primary"}></i>
                Extensive work experience
              </li>
              <li className={"d-flex align-items-center text-body mt-md-4 mt-sm-3 mt-2 ms-md-4 ms-3"}>
                <i className={"bx bx-check-circle me-2 fs-5 text-primary"}></i>
                Flexible working conditions
              </li>
              <li className={"d-flex align-items-center text-body mt-md-4 mt-sm-3 mt-2 ms-md-4 ms-3"}>
                <i className={"bx bx-check-circle me-2 fs-5 text-primary"}></i>
                Large and friendly team
              </li>
            </ul>
          </div>
        </div>
      </section>


      {/* Our Services */}
      <section className={"container my-5 py-lg-5 py-md-4 pt-2 pb-3"}>
        <h2 className={"h1 mb-md-5 mb-4 py-xl-3 pb-lg-2 pb-md-0 pb-sm-2 text-center"}>Our Services</h2>

        {/* Service item */}
        <div className={"row gy-4 mb-5 pb-xl-5 pb-md-4 pb-3"}>
          <div className={"col-lg-5 col-md-6 order-md-1 order-2 d-flex rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"md"}>
            <div className={"align-self-center pe-lg-0 pe-md-4"}>
              <h3 className={"mb-md-4"}>Product Design</h3>
              <p className={"mb-md-4 mb-3 fs-lg"}>Nullam semper enim quis vulputate mollis. Donec ultrices elementum mauris, ac porttitor mi cursus eget. Vestibulum gravida risus et lacus finibus tincidunt. Vivamus dui ante, pharetra eu blandit ac, vulputate et diam eu faucibus.</p>
              <hr className={"my-md-4 my-3"} />
              <ul className={"list-unstyled d-flex flex-wrap mt-md-n3 mt-n2 ms-md-n4 ms-n3 mb-0 pb-lg-4 pb-md-2 fw-bold"}>
                <li className={"mt-md-3 mt-2 ms-md-4 ms-3"}>UX/UI</li>
                <li className={"mt-md-3 mt-2 ms-md-4 ms-3"}>Web design</li>
                <li className={"mt-md-3 mt-2 ms-md-4 ms-3"}>Interactive design</li>
                <li className={"mt-md-3 mt-2 ms-md-4 ms-3"}>Motion design</li>
              </ul>
              <a href={"#"} className={"btn btn-lg btn-outline-primary w-sm-auto w-100 mt-4"}>Learn more</a>
            </div>
          </div>
          <div className={"col-md-6 offset-lg-1 order-md-2 order-1 rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.5"} data-disable-parallax-down={"md"}>
            <div className={"bg-secondary rounded-3"}>
              <img src={"/assets/img/landing/software-agency-2/services/01-light.png"} alt={"Image"} className={"d-dark-mode-none d-block"} />
              <img src={"/assets/img/landing/software-agency-2/services/01-dark.png"} alt={"Image"} className={"d-dark-mode-block d-none"} />
            </div>
          </div>
        </div>

        {/* Service item */}
        <div className={"row gy-4 mb-5 pb-xl-5 pb-md-4 pb-3"}>
          <div className={"col-lg-5 col-md-6 order-md-1 order-2 d-flex rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"md"}>
            <div className={"align-self-center pe-lg-0 pe-md-4"}>
              <h3 className={"mb-md-4"}>Web Development</h3>
              <p className={"mb-md-4 mb-3 fs-lg"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean in arcu ligula. Vestibulum euismod interdum risus eu interdum. Vivamus suscipit mauris at erat ultricies, vitae placerat nulla feugiat. Integer venenatis blandit efficitur.</p>
              <hr className={"my-md-4 my-3"} />
              <div className={"d-flex align-items-center mt-n3 ms-n4 pb-lg-4 pb-md-2"}>
                <div className={"mt-3 ms-4 pe-md-2"}>
                  <img src={"/assets/img/landing/software-agency-2/services/vue-light.png"} width={92} alt={"Vue.js"} className={"d-dark-mode-none d-block me-sm-1"} />
                  <img src={"/assets/img/landing/software-agency-2/services/vue-dark.png"} width={92} alt={"Vue.js"} className={"d-dark-mode-block d-none me-sm-1"} />
                </div>
                <div className={"mt-3 ms-4 pe-md-2"}>
                  <img src={"/assets/img/landing/software-agency-2/services/node-light.png"} width={63} alt={"Node.js"} className={"d-dark-mode-none d-block me-sm-1"} />
                  <img src={"/assets/img/landing/software-agency-2/services/node-dark.png"} width={63} alt={"Node.js"} className={"d-dark-mode-block d-none me-sm-1"} />
                </div>
                <div className={"mt-3 ms-4 pe-md-2"}>
                  <img src={"/assets/img/landing/software-agency-2/services/java.png"} width={77} alt={"Java"} className={"d-block me-sm-1"} />
                </div>
                <div className={"mt-3 ms-4 pe-md-2"}>
                  <img src={"/assets/img/landing/software-agency-2/services/react.png"} width={104} alt={"React"} className={"d-block me-sm-1"} />
                </div>
              </div>
              <a href={"#"} className={"btn btn-lg btn-outline-primary w-sm-auto w-100 mt-4"}>Learn more</a>
            </div>
          </div>
          <div className={"col-md-6 offset-lg-1 order-md-2 order-1 rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.5"} data-disable-parallax-down={"md"}>
            <div className={"bg-secondary rounded-3"}>
              <img src={"/assets/img/landing/software-agency-2/services/02-light.png"} alt={"Illustration"} className={"d-dark-mode-none d-block"} />
              <img src={"/assets/img/landing/software-agency-2/services/02-dark.png"} alt={"Illustration"} className={"d-dark-mode-block d-none"} />
            </div>
          </div>
        </div>

        {/* Service item */}
        <div className={"row gy-4 mb-xl-3"}>
          <div className={"col-lg-5 col-md-6 order-md-1 order-2 d-flex rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"md"}>
            <div className={"align-self-center pe-lg-0 pe-md-4"}>
              <h3 className={"mb-md-4"}>Software Testing</h3>
              <p className={"mb-md-4 mb-3 fs-lg"}>Phasellus posuere leo vitae quam faucibus cursus. Phasellus eu ex ultrices, facilisis ex at, aliquet felis. Cras id rutrum ante. Curabitur suscipit diam a facilisis laoreet. Duis id elit imperdiet eros vestibulum molestie. Nulla pellentesque justo enim,</p>
              <div className={"d-flex flex-wrap text-nowrap mb-4"}>
                <div className={"me-4 pe-3"}>
                  <h5 className={"h2 mb-1"}>85+</h5>
                  <span className={"text-body"}>Tested projects</span>
                </div>
                <div className={"me-4 pe-3"}>
                  <h5 className={"h2 mb-1"}>200+</h5>
                  <span className={"text-body"}>Happy clients</span>
                </div>
              </div>
              <a href={"#"} className={"btn btn-lg btn-outline-primary w-sm-auto w-100 mt-4"}>Learn more</a>
            </div>
          </div>
          <div className={"col-md-6 offset-lg-1 order-md-2 order-1 rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.5"} data-disable-parallax-down={"md"}>
            <div className={"bg-secondary rounded-3"}>
              <img src={"/assets/img/landing/software-agency-2/services/03-light.png"} alt={"Illustration"} className={"d-dark-mode-none d-block"} />
              <img src={"/assets/img/landing/software-agency-2/services/03-dark.png"} alt={"Illustration"} className={"d-dark-mode-block d-none"} />
            </div>
          </div>
        </div>
      </section>


      {/* Our awards */}
      <section className={"position-relative py-5 bg-dark"}>
        <span className={"position-absolute top-0 start-0 d-dark-mode-block d-none w-100 h-100 bg-secondary"}></span>
        <div className={"position-relative container my-lg-5 my-md-4 my-3 py-xl-3"} data-bs-theme={"dark"}>
          <h2 className={"h1 mb-md-4 mb-3 text-center"}>Our Awards</h2>
          <p className={"text-body mb-md-5 mb-4 pb-xl-3 pb-lg-2 pb-md-0 pb-sm-2 mx-auto text-center"} style={{ "maxWidth": "32.875rem" }}>In blandit luctus proin mauris a commodo, dolor diam tempus, aenean magna fusce eu. Id porttitor aliquam eget aliquet sagittis</p>

          {/* Swiper slider */}
          <div className={"swiper mt-n1"} data-swiper-options={"{\n            \"spaceBetween\": 24,\n            \"breakpoints\": {\n              \"0\": {\n                \"slidesPerView\": 1\n              },\n              \"500\": {\n                \"slidesPerView\": 2\n              },\n              \"768\": {\n                \"slidesPerView\": 3\n              },\n              \"1200\": {\n                \"slidesPerView\": 4\n              }\n            },\n            \"pagination\": {\n              \"el\": \".swiper-pagination\",\n              \"clickable\": true\n            }\n          }"}>
            <div className={"swiper-wrapper"}>

              {/* Swiper item */}
              <div className={"swiper-slide h-auto pt-1"}>
                <div className={"card shadow-sm card-hover position-relative h-100 py-md-1 px-md-2"}>
                  <div className={"card-body"}>
                    <img src={"/assets/img/landing/software-agency-2/awards/clutch.png"} width={170} alt={"Clutch"} className={""} />
                    <div className={"mt-5 pt-lg-5 pt-md-4 pt-sm-3"}>
                      <h3 className={"h5 mt-xl-4 mb-2 pt-lg-2 pb-1 d-flex align-items-center text-nowrap"}>
                        <a href={"#"} className={"stretched-link"}>Learn more</a>
                        <i className={"bx bx-right-arrow-circle ms-2 fs-3 text-primary"}></i>
                      </h3>
                      <p className={"mb-0"}>Phasellus eu ex ultrices, facilisis ex at aliquet felis rutrum ante.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Swiper item */}
              <div className={"swiper-slide h-auto pt-1"}>
                <div className={"card shadow-sm card-hover position-relative h-100 py-md-1 px-md-2"}>
                  <div className={"card-body"}>
                    <img src={"/assets/img/landing/software-agency-2/awards/good-firms.png"} width={170} alt={"Clutch"} className={""} />
                    <div className={"mt-5 pt-lg-5 pt-md-4 pt-sm-3"}>
                      <h3 className={"h5 mt-xl-4 mb-2 pt-lg-2 pb-1 d-flex align-items-center text-nowrap"}>
                        <a href={"#"} className={"stretched-link"}>Learn more</a>
                        <i className={"bx bx-right-arrow-circle ms-2 fs-3 text-primary"}></i>
                      </h3>
                      <p className={"mb-0"}>Nulla pellentesque justo enim, in elementum turpis tincidunt.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Swiper item */}
              <div className={"swiper-slide h-auto pt-1"}>
                <div className={"card shadow-sm card-hover position-relative h-100 py-md-1 px-md-2"}>
                  <div className={"card-body"}>
                    <img src={"/assets/img/landing/software-agency-2/awards/product-hunt.png"} width={170} alt={"Clutch"} className={""} />
                    <div className={"mt-5 pt-lg-5 pt-md-4 pt-sm-3"}>
                      <h3 className={"h5 mt-xl-4 mb-2 pt-lg-2 pb-1 d-flex align-items-center text-nowrap"}>
                        <a href={"#"} className={"stretched-link"}>Learn more</a>
                        <i className={"bx bx-right-arrow-circle ms-2 fs-3 text-primary"}></i>
                      </h3>
                      <p className={"mb-0"}>Donec pulvinar iaculis ex laoreet vestibulum interdum viverra.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Swiper item */}
              <div className={"swiper-slide h-auto pt-1"}>
                <div className={"card shadow-sm card-hover position-relative h-100 py-md-1 px-md-2"}>
                  <div className={"card-body"}>
                    <img src={"/assets/img/landing/software-agency-2/awards/awwwards.png"} width={170} alt={"Clutch"} className={""} />
                    <div className={"mt-5 pt-lg-5 pt-md-4 pt-sm-3"}>
                      <h3 className={"h5 mt-xl-4 mb-2 pt-lg-2 pb-1 d-flex align-items-center text-nowrap"}>
                        <a href={"#"} className={"stretched-link"}>Learn more</a>
                        <i className={"bx bx-right-arrow-circle ms-2 fs-3 text-primary"}></i>
                      </h3>
                      <p className={"mb-0"}>Cras ullamcorper laoreet erat suscipit. Sed id lacus blandit.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Swiper pagination */}
            <div className={"swiper-pagination position-static mt-4 pt-lg-3 pt-2"}></div>
          </div>
        </div>
      </section>


      {/* Case Studies */}
      <div className={"container my-5 py-lg-5 py-md-4 py-3"}>
        <h2 className={"h1 mb-md-4 mb-3 pt-xl-3"}>Our Services</h2>
        <div className={"row gy-sm-4 gy-3 mb-md-5 mb-4 pb-xl-2 pb-md-0 pb-sm-2"}>
          <div className={"col-md-6 col-12"}>
            <p className={"mb-0 fs-lg"}>We bring real solutions to each client's problems through a deep understanding of their market, solution, and vision.</p>
          </div>
          <div className={"col text-md-end"}>
            <a href={"#"} className={"btn btn-lg btn-outline-primary"}>See all case studies</a>
          </div>
        </div>

        {/* Swiper slider */}
        <div className={"swiper mb-xl-3"} data-swiper-options={"{\n          \"spaceBetween\": 24,\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"768\": {\n              \"slidesPerView\": 2\n            }\n          },\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto pt-1"}>
              <div className={"card h-100"}>
                <img src={"/assets/img/landing/software-agency-2/case-studies/01.jpg"} className={"card-img-top"} alt={"Card image"} />
                <div className={"card-body"}>
                  <h5 className={"card-title mb-3"}>Travelers Portal with Smart Search</h5>
                  <p className={"card-text mb-4 pb-md-3 fs-lg"}>Aenean sed mi ut erat venenatis imperdiet. Mauris sed turpis ac elit ultricies rhoncus id et magna donec euismod interdum risus.</p>
                  <a href={"#"} className={"btn btn-lg btn-outline-primary"}>See all case studies</a>
                </div>
              </div>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto pt-1"}>
              <div className={"card h-100"}>
                <img src={"/assets/img/landing/software-agency-2/case-studies/02.jpg"} className={"card-img-top"} alt={"Card image"} />
                <div className={"card-body"}>
                  <h5 className={"card-title mb-3"}>Fintech App for Financial Management</h5>
                  <p className={"card-text mb-4 pb-md-3 fs-lg"}>Nullam semper enim quis vulputate mollis. Donec ultrices elementum mauris, ac porttitor mi cursus eget vestibulum tellus sodales.</p>
                  <a href={"#"} className={"btn btn-lg btn-outline-primary"}>See all case studies</a>
                </div>
              </div>
            </div>
          </div>

          {/* Swiper pagination */}
          <div className={"swiper-pagination position-static mt-4 pt-lg-3 pt-2"}></div>
        </div>
      </div>


      {/* What Our Clients Say About Us */}
      <section className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>
        <div className={"mb-xl-3"}>
          <h2 className={"h1 mb-md-5 mb-4 pb-xl-3 pb-lg-2 pb-md-0 pb-sm-2"}>What Our Clients Say About Us</h2>

          {/* Tabs */}
          <div className={"row gy-4 gx-md-4 gx-3"}>

            {/* Nav tabs */}
            <div className={"col-lg-4 col-sm-5 order-sm-1 order-2"}>
              <ul className={"nav nav-tabs flex-column"} role={"tablist"}>
                <li className={"nav-item mb-3"}>
                  <a href={"#testimonial-1"} className={"nav-link flex-md-row flex-sm-column align-items-md-center align-items-sm-start align-items-center p-md-4 p-3 rounded-3 fw-normal active"} data-bs-toggle={"tab"} role={"tab"}>
                    <img src={"/assets/img/avatar/48.jpg"} width={56} alt={"Avatar"} className={"rounded-circle me-md-3 me-sm-0 me-3 mb-md-0 mb-sm-2"} />
                    <div>
                      <span className={"d-block mb-0 fs-lg fw-semibold"}>Jack Taylor</span>
                      Co-founder of Lorem Company
                    </div>
                  </a>
                </li>
                <li className={"nav-item mb-3"}>
                  <a href={"#testimonial-2"} className={"nav-link flex-md-row flex-sm-column align-items-md-center align-items-sm-start align-items-center p-md-4 p-3 rounded-3 fw-normal"} data-bs-toggle={"tab"} role={"tab"}>
                    <img src={"/assets/img/avatar/49.jpg"} width={56} alt={"Avatar"} className={"rounded-circle me-md-3 me-sm-0 me-3 mb-md-0 mb-sm-2"} />
                    <div>
                      <span className={"d-block mb-0 fs-lg fw-semibold"}>Annette Black</span>
                      VP of Strategy, Stretto Inc.
                    </div>
                  </a>
                </li>
                <li className={"nav-item mb-0"}>
                  <a href={"#testimonial-3"} className={"nav-link flex-md-row flex-sm-column align-items-md-center align-items-sm-start align-items-center p-md-4 p-3 rounded-3 fw-normal"} data-bs-toggle={"tab"} role={"tab"}>
                    <img src={"/assets/img/avatar/50.jpg"} width={56} alt={"Avatar"} className={"rounded-circle me-md-3 me-sm-0 me-3 mb-md-0 mb-sm-2"} />
                    <div>
                      <span className={"d-block mb-0 fs-lg fw-semibold"}>Mel Gibson</span>
                      Founder & CEO, Uber
                    </div>
                  </a>
                </li>
              </ul>
            </div>

            {/* Tabs content */}
            <div className={"col-sm-7 offset-lg-1 order-sm-2 order-1"}>
              <div className={"tab-content ps-lg-0 ps-md-4"}>
                <div className={"tab-pane fade show active"} id={"testimonial-1"} role={"tabpanel"}>
                  <h4 className={"mb-3"} style={{ "maxWidth": "22.875rem" }}>“Cool and experienced team to develop your web application.”</h4>
                  <div className={"fs-sm text-nowrap"}>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                  </div>
                  <p className={"mt-md-4 mt-3 pt-lg-3 pt-md-2 mb-0 fs-lg"}>Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim, nulla arcu fermentum massa volutpat pretium.</p>
                </div>
                <div className={"tab-pane fade"} id={"testimonial-2"} role={"tabpanel"}>
                  <h4 className={"mb-3"} style={{ "maxWidth": "22.875rem" }}>“Efficient and Innovative: Our Experience with Silicon.”</h4>
                  <div className={"fs-sm text-nowrap"}>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                  </div>
                  <p className={"mt-md-4 mt-3 pt-lg-3 pt-md-2 mb-0 fs-lg"}>Vero minima sequi adipisci architecto dolorum, error animi delectus dicta perferendis! A, exercitationem soluta quam reprehenderit rem animi amet eligendi voluptates consequatur ipsam pariatur necessitatibus laboriosam in illo eos molestias ex explicabo eaque assumenda voluptatibus ducimus consectetur perferendis! Architecto molestias, rerum reprehenderit amet sunt natus fuga blanditiis suscipit.</p>
                </div>
                <div className={"tab-pane fade"} id={"testimonial-3"} role={"tabpanel"}>
                  <h4 className={"mb-3"} style={{ "maxWidth": "22.875rem" }}>“Exceptional Service and Quality Results.”</h4>
                  <div className={"fs-sm text-nowrap"}>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                    <i className={"bx bxs-star text-warning"}></i>
                  </div>
                  <p className={"mt-md-4 mt-3 pt-lg-3 pt-md-2 mb-0 fs-lg"}>In quas adipisci assumenda voluptas eveniet obcaecati est quis sapiente voluptatum iste porro blanditiis debitis ut beatae, fugit quidem fugiat eum molestias? Dolore magni harum officia tempore eos sapiente. Voluptatibus pariatur omnis libero unde quasi optio, tenetur reprehenderit tempore necessitatibus harum mollitia qui. Maxime, quas tempore. Sunt quaerat porro facere blanditiis voluptatibus.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Sign up CTA */}
      <section className={"container"}>
        <div className={"position-relative bg-dark rounded-3 overflow-hidden py-5 px-4 px-sm-0"}>
          <span className={"position-absolute top-0 start-0 d-block w-100 h-100"} style={{ "background": "radial-gradient(116.18% 118% at 50% 100%, rgba(99, 102, 241, 0.1) 0%, rgba(218, 70, 239, 0.05) 41.83%, rgba(241, 244, 253, 0.07) 82.52%)" }}></span>
          <div className={"position-relative row justify-content-center py-sm-2 py-lg-5"}>
            <div className={"col-xl-6 col-lg-7 col-md-8 col-sm-10 text-center"}>
              <h2 className={"h1 text-light mb-4"}>Ready to Get Started?</h2>
              <p className={"fs-lg text-light opacity-70 pb-4 mb-3"}>Write your email address so we can contact you</p>

              {/* Desktop form */}
              <form className={"input-group input-group-lg d-none d-sm-flex needs-validation mb-3"} noValidate>
                <input type={"email"} className={"form-control rounded-start ps-5"} placeholder={"Your email"} required />
                <i className={"bx bx-envelope fs-lg text-muted position-absolute top-50 start-0 translate-middle-y ms-3 zindex-5"}></i>
                <div className={"invalid-tooltip position-absolute top-100 start-0"}>Please provide a valid email address.</div>
                <button type={"submit"} className={"btn btn-primary"}>Get in touch</button>
              </form>

              {/* Mobile form */}
              <form className={"needs-validation d-sm-none mb-3"} noValidate>
                <div className={"position-relative mb-3"}>
                  <input type={"email"} className={"form-control form-control-lg rounded-start ps-5"} placeholder={"Your email"} required />
                  <i className={"bx bx-envelope fs-lg text-muted position-absolute top-50 start-0 translate-middle-y ms-3 zindex-5"}></i>
                  <div className={"invalid-tooltip position-absolute top-0 start-0 mt-n4"}>Please provide a valid email address.</div>
                </div>
                <button type={"submit"} className={"btn btn-primary btn-lg w-100"}>Get in touch</button>
              </form>
              <p className={"fs-sm text-light opacity-50 mb-0"}>No subscriptions. No annual fees. No lock-ins.</p>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Services</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Case Studies</a></li>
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
          <span className={"text-muted"}>© All rights reserved. Made by </span>
          <a className={"nav-link d-inline-block p-0 opacity-80"} href={"https://createx.studio/"} target={"_blank"} rel={"noopener"}>Createx Studio</a>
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
