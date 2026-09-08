import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/about-v3.html. Original HTML was not modified. */
export default function AboutV3Page(): JSX.Element {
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
      <section className={"position-relative pt-5 mb-5"} style={{ "backgroundColor": "#151922" }}>
        <span className={"d-dark-mode-none d-block position-absolute start-0 bottom-0 w-100 bg-white"} style={{ "height": "19.875vw" }}></span>
        <span className={"d-dark-mode-block d-none position-absolute start-0 bottom-0 w-100 bg-light"} style={{ "height": "19.875vw" }}></span>
        <div className={"container position-relative zindex-2 pt-5"} data-bs-theme={"dark"}>

          {/* Breadcrumb */}
          <nav className={"pt-lg-4"} aria-label={"breadcrumb"}>
            <ol className={"breadcrumb mb-0"}>
              <li className={"breadcrumb-item"}>
                <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
              </li>
              <li className={"breadcrumb-item active"} aria-current={"page"}>About v.3</li>
            </ol>
          </nav>

          {/* Page title */}
          <div className={"mt-4 mb-lg-5 mb-4 py-3"}>
            <h1 className={"display-4 mb-0"}>We are Silicon Team</h1>
          </div>

          {/* Gallery */}
          <div className={"row g-md-4 g-3"}>
            <div className={"col-md-6"}>
              <img src={"/assets/img/about/hero/05.jpg"} alt={"Hero image"} className={"rounded-3"} />
            </div>
            <div className={"col-md-3 col-6 d-md-block d-none mt-5 pt-3 pt-xl-4"}>
              <img src={"/assets/img/about/hero/06.jpg"} alt={"Hero image"} className={"rounded-3"} />
            </div>
            <div className={"col-md-3 col-6 d-md-block d-none"}>
              <img src={"/assets/img/about/hero/07.jpg"} alt={"Hero image"} className={"rounded-3"} />
            </div>
          </div>
        </div>
      </section>


      {/* Story */}
      <section className={"container mb-5 pt-md-1 pt-lg-4 pt-xl-5"}>
        <div className={"mt-4 py-2 pb-sm-3 pb-md-4 pb-lg-5 mx-auto text-center"} style={{ "maxWidth": "46.625rem" }}>
          <h2 className={"h1 mb-4"}>In 2017 we changed the game</h2>
          <p className={"mb-4"}>Ac vel feugiat elementum turpis. Euismod eget aliquam non, aliquam dui augue amet lectus donec adipiscing quis molestie eget urna.</p>
        </div>

        {/* Steps */}
        <div className={"steps steps-center steps-sm steps-horizontal-lg"} style={{ "--si-steps-number-size-sm": "1.5rem", "--si-steps-number-inner-size-sm": "1rem", "--si-steps-number-bg": "rgba(99,102,241,.2)", "--si-steps-number-inner-bg": "#6366f1" } as CSSProperties}>

          {/* Step */}
          <div className={"step w-100 mx-auto"} style={{ "maxWidth": "26rem" }}>
            <div className={"step-number"}><div className={"step-number-inner"}></div></div>
            <div className={"step-body"}>
              <h3 className={"mb-3"}>2018</h3>
              <p className={"mb-0"}>Nibh in natoque ut blandit est sed massa quam massa. Nisi eu aenean tristique sed tortor tincidunt.</p>
            </div>
          </div>

          {/* Step */}
          <div className={"step w-100 mx-auto"} style={{ "maxWidth": "26rem" }}>
            <div className={"step-number"}><div className={"step-number-inner"}></div></div>
            <div className={"step-body"}>
              <h3 className={"mb-3"}>2019</h3>
              <p className={"mb-0"}>Orci, lorem rutrum euismod est urna commodo. Dictum fringilla ac sit egestas pharetra tellus in tristique.</p>
            </div>
          </div>

          {/* Step */}
          <div className={"step w-100 mx-auto"} style={{ "maxWidth": "26rem" }}>
            <div className={"step-number"}><div className={"step-number-inner"}></div></div>
            <div className={"step-body"}>
              <h3 className={"mb-3"}>2021</h3>
              <p className={"mb-0"}>Quisque felis in augue dolor. Risus, id pretium vitae a adipiscing adipiscing posuere maecenas.</p>
            </div>
          </div>

          {/* Step */}
          <div className={"step w-100 mx-auto"} style={{ "maxWidth": "26rem" }}>
            <div className={"step-number"}><div className={"step-number-inner"}></div></div>
            <div className={"step-body"}>
              <h3 className={"mb-3"}>2023</h3>
              <p className={"mb-0"}>Nunc, sit tempus, varius est duis. Elementum commodo tincidunt mi quis arcu lorem consequat.</p>
            </div>
          </div>
        </div>
      </section>


      {/* Locations */}
      <section className={"container mb-5 pt-md-3 pt-lg-4 pt-xl-5"}>
        <div className={"pt-2 pt-sm-4 pb-md-3 mb-4 mt-lg-1 mt-xl-3 mx-auto text-center"} style={{ "maxWidth": "47rem" }}>
          <h2 className={"h1 mb-4"}>Our offices around the world</h2>
          <p className={"mb-3"}>Congue gravida vel imperdiet rutrum lectus felis purus blandit ullamcorper. In eleifend in ultrices ultrices aliquam augue praesent.</p>
          <a href={"contacts-v2.html"} className={"btn btn-primary mb-4"}>Contact us</a>
        </div>

        {/* Map */}
        <div className={"mb-4 pb-2"}>
          <img src={"/assets/img/about/map-light.png"} alt={"Map"} className={"d-dark-mode-none d-block"} />
          <img src={"/assets/img/about/map-dark.png"} alt={"Map"} className={"d-dark-mode-block d-none"} />
        </div>
      </section>


      {/* Team */}
      <section className={"container mb-5 py-lg-3 py-xl-4 py-xxl-5"}>
        <div className={"d-md-flex align-items-center justify-content-between text-md-start text-center pt-1 pt-sm-3 pt-md-4 mb-5"}>
          <h2 className={"h1 mb-md-0"}>Our talented team</h2>
          <a href={"#"} className={"btn btn-primary"}>
            Join our team
            <i className={"bx bx-right-arrow-alt lead ms-1"}></i>
          </a>
        </div>

        {/* Team grid */}
        <div className={"row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 pb-lg-2 pb-xl-3"}>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/24.jpg"} className={"rounded-3"} alt={"Ralph Edwards"} />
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
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Ralph Edwards</h3>
                <p className={"fs-sm mb-0"}>Founder & CEO</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/25.jpg"} className={"rounded-3"} alt={"Albert Flores"} />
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
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Albert Flores</h3>
                <p className={"fs-sm mb-0"}>Principal Consultant</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/26.jpg"} className={"rounded-3"} alt={"Jenny Wilson"} />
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
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Jenny Wilson</h3>
                <p className={"fs-sm mb-0"}>UX Designer</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/27.jpg"} className={"rounded-3"} alt={"Marvin McKinney"} />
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
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Marvin McKinney</h3>
                <p className={"fs-sm mb-0"}>Product Manager</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/28.jpg"} className={"rounded-3"} alt={"Esther Howard"} />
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
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Esther Howard</h3>
                <p className={"fs-sm mb-0"}>VP of Strategy</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/29.jpg"} className={"rounded-3"} alt={"Cameron Williamson"} />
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
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Cameron Williamson</h3>
                <p className={"fs-sm mb-0"}>Co-Founder</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/30.jpg"} className={"rounded-3"} alt={"Jerome Bell"} />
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
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Jerome Bell</h3>
                <p className={"fs-sm mb-0"}>Strategic Advisor</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/31.jpg"} className={"rounded-3"} alt={"Darrell Steward"} />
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
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Darrell Steward</h3>
                <p className={"fs-sm mb-0"}>Senior Project Manager</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Stats + Partners */}
      <section className={"bg-secondary mb-5 py-lg-4 py-xl-5"}>
        <div className={"container pt-5"}>
          <div className={"row align-items-center gy-5 pt-2 pt-sm-3 pt-md-4"}>
            <div className={"col-lg-5 text-lg-start text-center"}>
              <h2 className={"h1 mb-4 pb-lg-2"}>Company built by a global team of innovators</h2>
              <p className={"mb-4 pb-1 pb-sm-2 pb-lg-3"}>In blandit luctus proin mauris a commodo, dolor diam tempus, aenean magna fusce eu. Id porttitor aliquam eget aliquet sagittis eu aut diam ut phasellus sed convallis iaculis neque ultricies convallis sed enim</p>
              <a href={"contacts-v2.html"} className={"btn btn-primary"}>Contact us</a>
            </div>
            <div className={"col-lg-6 offset-lg-1"}>
              <div className={"row row-cols-sm-2 row-cols-1 g-4 align-items-center"}>
                <div className={"col"}>
                  <div className={"card border-0"}>
                    <div className={"card-body m-xl-3 m-1 text-center"}>
                      <a href={"#"} className={"d-inline-block mb-4 pb-2"}>
                        <img src={"/assets/img/about/clutch-logo-dark.svg"} width={116} alt={"Clutch"} className={"d-dark-mode-none d-block"} />
                        <img src={"/assets/img/about/clutch-logo-light.svg"} width={116} alt={"Clutch"} className={"d-dark-mode-block d-none"} />
                      </a>
                      <h5 className={"mb-3 fs-lg fw-normal lh-1"}>
                        <span className={"h1 d-block w-100 mb-0"}>100%</span>
                        Positive Feedback
                      </h5>
                      <div className={"mb-3 text-nowrap"}>
                        <i className={"bx bxs-star text-warning fs-sm"}></i>
                        <i className={"bx bxs-star text-warning fs-sm"}></i>
                        <i className={"bx bxs-star text-warning fs-sm"}></i>
                        <i className={"bx bxs-star text-warning fs-sm"}></i>
                        <i className={"bx bxs-star text-warning fs-sm"}></i>
                      </div>
                      <img src={"/assets/img/about/members-light.png"} width={168} alt={"Members"} className={"d-dark-mode-none d-block mx-auto"} />
                      <img src={"/assets/img/about/members-dark.png"} width={168} alt={"Members"} className={"d-dark-mode-block d-none mx-auto"} />
                    </div>
                  </div>
                </div>
                <div className={"col"}>
                  <div className={"card border-0"}>
                    <div className={"card-body m-xl-3 m-1 text-center"}>
                      <img src={"/assets/img/about/chat-light.svg"} width={56} alt={"Icon"} className={"d-dark-mode-none d-block mx-auto mb-4"} />
                      <img src={"/assets/img/about/chat-dark.svg"} width={56} alt={"Icon"} className={"d-dark-mode-block d-none mx-auto mb-4"} />
                      <h5 className={"mb-3 fs-lg fw-normal lh-1"}>
                        <span className={"h1 d-block w-100 mb-0"}>24/7</span>
                        Customer support
                      </h5>
                    </div>
                  </div>
                  <div className={"card border-0 mt-4"}>
                    <div className={"card-body m-xl-3 m-1 bg-repeat-0 bg-position-top-end"} style={{ "backgroundImage": "url(/assets/img/about/graph.svg)" }}>
                      <h5 className={"mb-3 fs-lg fw-normal lh-1 mt-5"}>
                        <span className={"h1 d-block w-100 mb-0"}>+12k</span>
                        new leads for clients
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Brands (carousel) */}
          <div className={"swiper mx-n2 mt-lg-5 mt-sm-2 mt-md-4 pt-4"} data-swiper-options={"{\n            \"slidesPerView\": 2,\n            \"loop\": true,\n            \"autoplay\": {\n              \"delay\": 6000,\n              \"disableOnInteraction\": false\n            },\n            \"breakpoints\": {\n              \"500\": {\n                \"slidesPerView\": 3,\n                \"spaceBetween\": 8\n              },\n              \"650\": {\n                \"slidesPerView\": 4,\n                \"spaceBetween\": 8\n              },\n              \"900\": {\n                \"slidesPerView\": 5,\n                \"spaceBetween\": 8\n              },\n              \"1100\": {\n                \"slidesPerView\": 6,\n                \"spaceBetween\": 8\n              }\n            }\n          }"}>
            <div className={"swiper-wrapper"}>

              {/* Item */}
              <div className={"swiper-slide py-3"}>
                <a href={"#"} className={"card card-body bg-none border-0 px-2 mx-2"}>
                  <img src={"/assets/img/brands/01.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                </a>
              </div>

              {/* Item */}
              <div className={"swiper-slide py-3"}>
                <a href={"#"} className={"card card-body bg-none border-0 px-2 mx-2"}>
                  <img src={"/assets/img/brands/02.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                </a>
              </div>

              {/* Item */}
              <div className={"swiper-slide py-3"}>
                <a href={"#"} className={"card card-body bg-none border-0 px-2 mx-2"}>
                  <img src={"/assets/img/brands/03.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                </a>
              </div>

              {/* Item */}
              <div className={"swiper-slide py-3"}>
                <a href={"#"} className={"card card-body bg-none border-0 px-2 mx-2"}>
                  <img src={"/assets/img/brands/04.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                </a>
              </div>

              {/* Item */}
              <div className={"swiper-slide py-3"}>
                <a href={"#"} className={"card card-body bg-none border-0 px-2 mx-2"}>
                  <img src={"/assets/img/brands/05.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                </a>
              </div>

              {/* Item */}
              <div className={"swiper-slide py-3"}>
                <a href={"#"} className={"card card-body bg-none border-0 px-2 mx-2"}>
                  <img src={"/assets/img/brands/06.svg"} className={"d-block mx-auto my-2"} width={154} alt={"Brand"} />
                </a>
              </div>
            </div>

            {/* Pagination (bullets) */}
            <div className={"swiper-pagination position-relative pt-2 mt-4"}></div>
          </div>
        </div>
      </section>


      {/* Testimonials */}
      <section className={"container mb-5 pb-3 py-lg-4 py-xl-5"}>
        <div className={"row gy-4 gy-md-5 pt-3 py-md-4"}>
          <div className={"col-xl-2 col-lg-3 text-lg-start text-center"}>
            <h2 className={"mb-4 mb-xl-5 pb-2 pb-md-3 pb-lg-4"}>What Our Clients Say About Us:</h2>
            <button type={"button"} id={"prev"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
              <i className={"bx bx-chevron-left"}></i>
            </button>
            <button type={"button"} id={"next"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
              <i className={"bx bx-chevron-right"}></i>
            </button>
          </div>
          <div className={"col-lg-9 offset-xl-1"}>
            <div className={"swiper"} data-swiper-options={"{\n              \"loop\": true,\n              \"navigation\": {\n                \"prevEl\": \"#prev\",\n                \"nextEl\": \"#next\"\n              },\n              \"breakpoints\": {\n                \"0\": {\n                  \"slidesPerView\": 1\n                },\n                \"500\": {\n                  \"slidesPerView\": 2\n                },\n                \"768\": {\n                  \"slidesPerView\": 3\n                }\n              }\n            }"}>
              <div className={"swiper-wrapper"}>

                {/* Item */}
                <div className={"swiper-slide h-auto p-2 pb-4"}>
                  <figure className={"d-flex flex-column h-100 mt-4"}>
                    <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                      <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                        <i className={"bx bxs-quote-left"}></i>
                      </span>
                      <blockquote className={"card-body pb-3 mb-0"}>
                        <p className={"mb-0"}>Pulvinar urna condimentum amet tempor, ornare integer. Lorem odio justo malesuada suspendisse viverra aliquet quisque turpis non. Feugiat in odio non nunc ornare consectetur.</p>
                      </blockquote>
                      <div className={"card-footer border-0 text-nowrap pt-0"}>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                      </div>
                    </div>
                    <figcaption className={"d-flex align-items-center pt-4"}>
                      <img src={"/assets/img/avatar/03.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Annette Black</h6>
                        <span className={"fs-xs text-muted"}>Co-founder of Lorem Company</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>

                {/* Item */}
                <div className={"swiper-slide h-auto p-2 pb-4"}>
                  <figure className={"d-flex flex-column h-100 mt-4"}>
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
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bx-star text-muted opacity-75"}></i>
                      </div>
                    </div>
                    <figcaption className={"d-flex align-items-center pt-4"}>
                      <img src={"/assets/img/avatar/02.jpg"} width={48} className={"rounded-circle"} alt={"Robert Fox"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Robert Fox</h6>
                        <span className={"fs-xs text-muted"}>CEO of Ipsum Company</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>

                {/* Item */}
                <div className={"swiper-slide h-auto p-2 pb-4"}>
                  <figure className={"d-flex flex-column h-100 mt-4"}>
                    <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                      <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                        <i className={"bx bxs-quote-left"}></i>
                      </span>
                      <blockquote className={"card-body pb-3 mb-0"}>
                        <p className={"mb-0"}>Sociis sit risus id. Sit facilisis dolor arcu, fermentum vestibulum arcu ele. Pulvinar at maecenas maecenas pharetra, tincidunt sollicitudin in in. Pellentesque vitae mattis aliquet velit arcu risus...</p>
                      </blockquote>
                      <div className={"card-footer border-0 text-nowrap pt-0"}>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                      </div>
                    </div>
                    <figcaption className={"d-flex align-items-center pt-4"}>
                      <img src={"/assets/img/avatar/10.jpg"} width={48} className={"rounded-circle"} alt={"Jerome Bell"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Jerome Bell</h6>
                        <span className={"fs-xs text-muted"}>Founder of the Agency </span>
                      </div>
                    </figcaption>
                  </figure>
                </div>

                {/* Item */}
                <div className={"swiper-slide h-auto p-2 pb-4"}>
                  <figure className={"d-flex flex-column h-100 mt-4"}>
                    <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                      <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                        <i className={"bx bxs-quote-left"}></i>
                      </span>
                      <blockquote className={"card-body pb-3 mb-0"}>
                        <p className={"mb-0"}>Pulvinar urna condimentum amet tempor, ornare integer. Lorem odio justo malesuada suspendisse viverra aliquet quisque turpis non. Feugiat in odio non nunc ornare consectetur.</p>
                      </blockquote>
                      <div className={"card-footer border-0 text-nowrap pt-0"}>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bx-star text-muted opacity-75"}></i>
                      </div>
                    </div>
                    <figcaption className={"d-flex align-items-center pt-4"}>
                      <img src={"/assets/img/avatar/03.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Annette Black</h6>
                        <span className={"fs-xs text-muted"}>Co-founder of Lorem Company</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>

                {/* Item */}
                <div className={"swiper-slide h-auto p-2 pb-4"}>
                  <figure className={"d-flex flex-column h-100 mt-4"}>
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
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                      </div>
                    </div>
                    <figcaption className={"d-flex align-items-center pt-4"}>
                      <img src={"/assets/img/avatar/02.jpg"} width={48} className={"rounded-circle"} alt={"Robert Fox"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Robert Fox</h6>
                        <span className={"fs-xs text-muted"}>CEO of Ipsum Company</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>

                {/* Item */}
                <div className={"swiper-slide h-auto p-2 pb-4"}>
                  <figure className={"d-flex flex-column h-100 mt-4"}>
                    <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                      <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                        <i className={"bx bxs-quote-left"}></i>
                      </span>
                      <blockquote className={"card-body pb-3 mb-0"}>
                        <p className={"mb-0"}>Sociis sit risus id. Sit facilisis dolor arcu, fermentum vestibulum arcu ele. Pulvinar at maecenas maecenas pharetra, tincidunt sollicitudin in in. Pellentesque vitae mattis aliquet velit arcu risus...</p>
                      </blockquote>
                      <div className={"card-footer border-0 text-nowrap pt-0"}>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bxs-star text-warning"}></i>
                        <i className={"bx bx-star text-muted opacity-75"}></i>
                      </div>
                    </div>
                    <figcaption className={"d-flex align-items-center pt-4"}>
                      <img src={"/assets/img/avatar/10.jpg"} width={48} className={"rounded-circle"} alt={"Jerome Bell"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Jerome Bell</h6>
                        <span className={"fs-xs text-muted"}>Founder of the Agency </span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className={"container"}>
        <div className={"position-relative bg-dark rounded-3 overflow-hidden px-3 py-5"}>
          <span className={"position-absolute top-0 start-0 w-100 h-100"} style={{ "backgroundColor": "rgba(255, 255, 255, .05)" }}></span>
          <div className={"position-relative zindex-5 text-center my-xl-3 py-1 py-md-4 py-lg-5"}>
            <p className={"lead text-light opacity-70 mb-3"}>Ready to get started?</p>
            <h2 className={"h1 text-light pb-3 pb-lg-0 mb-lg-5"}>Launch Your Project with Us</h2>
            <a href={"#"} className={"btn btn-primary btn-lg"}>Work with us</a>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer py-5"}>
      <div className={"container text-center pt-2 pt-sm-3"}>
        <div className={"navbar-brand d-inline-block text-dark p-0 me-0 mb-4 pb-md-2"}>
          <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
          Silicon
        </div>
        <ul className={"nav align-items-center justify-content-center mb-4 pb-1 pb-md-3"}>
          <li className={"nav-item mx-lg-1 px-md-2"}>
            <a href={"#"} className={"nav-link"}>Home</a>
          </li>
          <li className={"nav-item mx-lg-1 px-md-2"}>
            <a href={"#"} className={"nav-link"}>Features</a>
          </li>
          <li className={"nav-item mx-lg-1 px-md-2"}>
            <a href={"#"} className={"nav-link"}>Overview</a>
          </li>
          <li className={"nav-item mx-lg-1 px-md-2"}>
            <a href={"#"} className={"nav-link"}>Blog</a>
          </li>
          <li className={"nav-item mx-lg-1 px-md-2"}>
            <a href={"#"} className={"nav-link"}>Contact</a>
          </li>
          <li className={"nav-item mx-lg-1 px-md-2"}>
            <a href={"#"} className={"nav-link"}>Account</a>
          </li>
        </ul>
        <div className={"d-inline-block mt-n3 ms-n3 pb-2 pb-md-3 mb-4 mb-lg-5"}>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook mt-3 ms-3"} aria-label={"Facebook"}>
            <i className={"bx bxl-facebook-square"}></i>
          </a>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter mt-3 ms-3"} aria-label={"Twitter"}>
            <i className={"bx bxl-twitter"}></i>
          </a>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram mt-3 ms-3"} aria-label={"Instagram"}>
            <i className={"bx bxl-instagram"}></i>
          </a>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-youtube mt-3 ms-3"} aria-label={"YouTube"}>
            <i className={"bx bxl-youtube"}></i>
          </a>
        </div>
        <p className={"mb-0 mx-auto fs-sm text-muted"} style={{ "maxWidth": "53.5rem" }}>© All rights reserved. Made by <a className={"nav-link d-inline-block p-0"} href={"https://createx.studio/"} target={"_blank"} rel={"noopener"}>Createx Studio</a>. Pulvinar urna condimentum amet tempor, ornare integer. Lorem odio justo malesuada suspendisse viverra aliquet quisque turpis non. Feugiat in odio non nunc ornare consectetur.</p>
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
