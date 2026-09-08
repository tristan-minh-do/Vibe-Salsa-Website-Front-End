import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-saas-v4.html. Original HTML was not modified. */
export default function LandingSaasV4Page(): JSX.Element {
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


      {/* Hero section */}
      <section className={"position-relative pt-5 overflow-hidden"}>
        <span className={"position-absolute top-0 start-0 d-dark-mode-none d-block w-100 h-100 bg-secondary"}></span>
        <span className={"position-absolute top-0 start-0 d-dark-mode-block d-none w-100 h-100"} style={{ "background": "radial-gradient(84.79% 172.9% at 73.31% 31.4%, rgba(99, 135, 241, .1) 0%, rgba(218, 70, 239, .05) 52.47%, rgba(99, 135, 241, .1) 100%)" }}>
          <span className={"d-block w-100 h-100 bg-position-center bg-size-cover bg-repeat-0"} style={{ "backgroundImage": "url(/assets/img/landing/saas-4/hero-bg.png)" }}></span>
        </span>
        <div className={"container position-relative mt-5 pt-xl-5 pt-md-3 zindex-5"}>
          <div className={"row justify-content-md-start justify-content-center flex-md-nowrap pt-lg-5 pt-4"}>
            <div className={"col-xl-5 col-md-6 col-sm-10 d-flex flex-column justify-content-between mb-md-5 mb-md-4 mb-3 pb-xl-5 pb-lg-4"}>
              <div className={"text-md-start text-center"}>
                <h1 className={"display-4 mb-lg-4 mb-3"}>Keep your finances even more easily.</h1>
                <p className={"mb-4 mx-md-0 mx-auto pb-xl-3 pb-lg-2 fs-lg"} style={{ "maxWidth": "30.5rem" }}>Here you can manage and monitor your finances much more conveniently with the help of the new application that we have created.</p>
                <a href={"#"} className={"btn btn-lg btn-primary"}>Digitize Now</a>
              </div>
              <ul className={"list-unstyled row row-cols-2 gy-sm-2 gy-1 gx-sm-4 gx-2 mt-lg-5 mt-4 mx-md-0 mx-auto pt-lg-0 pt-md-2 mb-md-5 mb-4 pb-xl-4 pb-lg-3 pb-md-2 pb-sm-0 pb-2 text-nowrap"} style={{ "maxWidth": "23.625rem" }}>
                <li className={"col d-flex align-items-start"}>
                  <i className={"bx bx-check-circle me-2 fs-5 text-primary"}></i>
                  Public economy
                </li>
                <li className={"col d-flex align-items-start"}>
                  <i className={"bx bx-check-circle me-2 fs-5 text-primary"}></i>
                  Corporate finance
                </li>
                <li className={"col d-flex align-items-start"}>
                  <i className={"bx bx-check-circle me-2 fs-5 text-primary"}></i>
                  Financial planning
                </li>
                <li className={"col d-flex align-items-start"}>
                  <i className={"bx bx-check-circle me-2 fs-5 text-primary"}></i>
                  Project finance
                </li>
              </ul>
            </div>
            <div className={"col-md-12 offset-xl-1 d-flex mt-lg-4 mb-4"}>
              <div className={"align-self-end ms-xl-0 ms-md-4 p-lg-4 p-sm-3 p-2 rounded-4 overflow-hidden"} style={{ "background": "linear-gradient(153.32deg, rgba(255, 255, 255, .3) -65.62%, rgba(255, 255, 255, .1) 83.28%)", "boxShadow": "0 .25rem 1.5rem -.0625rem rgba(0, 0, 0, .2)", "backdropFilter": "blur(25px)" }}>
                <img src={"/assets/img/landing/saas-4/hero-img.jpg"} width={1122} alt={"Layer"} className={"rounded-4"} style={{ "boxShadow": "0 0 7.5rem rgba(0, 0, 0, .1)" }} />
              </div>
            </div>
          </div>
        </div>
        <span className={"position-absolute bottom-0 start-0 w-100"}>
          <span className={"d-dark-mode-none d-block w-100 h-100 py-xl-5 pt-lg-4 pt-md-0 pt-4 pb-5 bg-light"}></span>
          <span className={"d-dark-mode-block d-none w-100 h-100 py-xl-5 pt-lg-4 pt-md-0 pt-4 pb-5 bg-dark"}></span>
        </span>
      </section>


      {/* About */}
      <section className={"container my-5 pt-xl-5 pt-lg-4 pt-md-3 pb-lg-5 pb-md-4 pb-3"}>
        <h2 className={"h1 mt-xl-3 mb-4 pb-3 text-center"}>Why Silicon App?</h2>

        {/* Nav tabs */}
        <ul className={"nav nav-tabs flex-nowrap justify-content-sm-center overflow-auto mb-lg-4 mb-3 pb-md-3 pb-2 text-nowrap"} role={"tablist"}>
          <li className={"nav-item"}>
            <a href={"#economic-analysis"} className={"nav-link active"} data-bs-toggle={"tab"} role={"tab"}>
              <i className={"bx bx-star opacity-60 me-2 fs-lg"}></i>
              Economic Analysis
            </a>
          </li>
          <li className={"nav-item"}>
            <a href={"#investments"} className={"nav-link"} data-bs-toggle={"tab"} role={"tab"}>
              <i className={"bx bx-briefcase-alt-2 opacity-60 me-2 fs-lg"}></i>
              Investments
            </a>
          </li>
          <li className={"nav-item"}>
            <a href={"#corporate-finance"} className={"nav-link"} data-bs-toggle={"tab"} role={"tab"}>
              <i className={"bx bx-bar-chart-alt-2 opacity-60 me-2 fs-lg"}></i>
              Corporate Finance
            </a>
          </li>
        </ul>

        {/* Tabs content */}
        <div className={"tab-content mb-xl-3 py-4 bg-secondary rounded-3"}>

          {/* Economic Analysis */}
          <div className={"tab-pane fade show active"} id={"economic-analysis"} role={"tabpanel"}>
            <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
              <div className={"col-lg-4 col-md-5 offset-lg-1 text-center text-md-start"}>
                <h3 className={"h2 mb-lg-4 mb-3"}>Economic Analysis</h3>
                <p className={"mb-4 pb-lg-3"}>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters</p>
                <a href={"#"} className={"btn btn-primary"}>Learn more</a>
              </div>
              <div className={"col-lg-6 col-md-7 mt-4 pt-md-0 pt-2"}>
                <img src={"/assets/img/landing/saas-4/about/01.png"} className={"d-block my-lg-2 mx-auto me-md-0"} width={595} alt={"Image"} />
              </div>
            </div>
          </div>

          {/* Investments */}
          <div className={"tab-pane fade"} id={"investments"} role={"tabpanel"}>
            <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
              <div className={"col-lg-5 col-md-6 offset-lg-1 text-center text-md-start"}>
                <h3 className={"h2 mb-lg-4 mb-3"}>Investments</h3>
                <div className={"d-sm-flex mb-4 pb-lg-3 text-sm-start"}>
                  <p className={"w-100 mb-sm-0"}>It is a long established fact that a reader will be distracted by the readable content.</p>
                  <span className={"d-sm-block d-none w-1 mx-4"}>
                    <span className={"d-dark-mode-none d-block w-100 h-100 bg-black opacity-25"}></span>
                    <span className={"d-dark-mode-block d-none w-100 h-100 bg-white opacity-25"}></span>
                  </span>
                  <p className={"w-100 mb-sm-0"}>Pulvinar urna condimentum amet tempor, ornare integer. Lorem odio</p>
                </div>
                <a href={"#"} className={"btn btn-primary"}>Learn more</a>
              </div>
              <div className={"col-lg-5 col-md-6 mt-4 pt-md-0 pt-2"}>
                <img src={"/assets/img/landing/saas-4/about/02.png"} className={"d-block my-lg-2 mx-auto me-md-0 rounded-3"} width={595} alt={"Image"} />
              </div>
            </div>
          </div>

          {/* Corporate Finance */}
          <div className={"tab-pane fade"} id={"corporate-finance"} role={"tabpanel"}>
            <div className={"row align-items-center pt-3 pt-sm-4 pt-md-0 px-3 px-sm-4 px-lg-0"}>
              <div className={"col-lg-4 col-md-5 offset-lg-1 text-center text-md-start"}>
                <h3 className={"h2 mb-lg-4 mb-3"}>Corporate Finance</h3>
                <ul className={"list-unstyled mb-4 pb-lg-3"}>
                  <li className={"d-flex justify-content-md-start justify-content-center mt-2"}>
                    <i className={"bx bx-check-circle me-2 fs-5 text-primary"}></i>
                    Transparent work management
                  </li>
                  <li className={"d-flex justify-content-md-start justify-content-center mt-2"}>
                    <i className={"bx bx-check-circle me-2 fs-5 text-primary"}></i>
                    Track your progress with interactive charts
                  </li>
                  <li className={"d-flex justify-content-md-start justify-content-center mt-2"}>
                    <i className={"bx bx-check-circle me-2 fs-5 text-primary"}></i>
                    Easiest way to track time spent on tasks
                  </li>
                </ul>
                <a href={"#"} className={"btn btn-primary"}>Learn more</a>
              </div>
              <div className={"col-lg-6 col-md-7 mt-4 pt-md-0 pt-2"}>
                <img src={"/assets/img/landing/saas-4/about/03.png"} className={"d-block my-lg-2 mx-auto me-md-0 rounded-3"} width={595} alt={"Image"} />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Industries (Slider) */}
      <section className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>
        <div className={"row gy-4 mb-xl-3"}>
          <div className={"col-xl-4 col-lg-5 d-flex flex-column order-2 order-lg-1"}>
            <h2 className={"h1 mb-md-4 mb-3 py-lg-3 text-lg-start text-center"}>Industries We Serve</h2>

            {/* Swiper slider */}
            <div className={"swiper mx-0"} data-swiper-options={"{\n              \"spaceBetween\": 30,\n              \"loop\": true,\n              \"tabs\": true,\n              \"autoHeight\": true,\n              \"navigation\": {\n                \"prevEl\": \"#prev-industry\",\n                \"nextEl\": \"#next-industry\"\n              }\n            }"}>
              <div className={"swiper-wrapper text-center text-lg-start"}>

                {/* Item */}
                <div className={"swiper-slide"} data-swiper-tab={"#industry-1"}>
                  <h3 className={"h4 mb-4"}>
                    <a href={"#"} className={"nav-link justify-content-center justify-content-lg-start fw-bold p-0"}>
                      Finance and insurance
                      <i className={"bx bx-right-arrow-alt text-primary fs-3 fw-normal ms-2 mt-1"}></i>
                    </a>
                  </h3>
                  <p>Risus massa fames metus lectus diam maecenas dui. Nibh morbi id purus eget tellus diam, integer blandit. Ac condimentum a nisl sagittis, interdum. Et viverra maecenas quis cras sed gravida volutpat, cursus enim. Enim ut nulla netus porta lacus diam. Et enim ultrices nunc, nunc. In iaculis venenatis at sit.</p>
                </div>

                {/* Item */}
                <div className={"swiper-slide"} data-swiper-tab={"#industry-2"}>
                  <h3 className={"h4 mb-4"}>
                    <a href={"#"} className={"nav-link justify-content-center justify-content-lg-start fw-bold p-0"}>
                      Startup and technology
                      <i className={"bx bx-right-arrow-alt text-primary fs-3 fw-normal ms-2 mt-1"}></i>
                    </a>
                  </h3>
                  <p>Nunc, amet et, et at habitant. Eget quis justo, metus at metus sapien. Urna quisque rutrum pharetra pulvinar vitae quam blandit non. Orci tempor cursus egestas quis orci at nisi maecenas. Enim in ultrices tortor, nibh quis sollicitudin tellus non maecenas. In libero ut semper nunc magna tortor.</p>
                </div>

                {/* Item */}
                <div className={"swiper-slide"} data-swiper-tab={"#industry-3"}>
                  <h3 className={"h4 mb-4"}>
                    <a href={"#"} className={"nav-link justify-content-center justify-content-lg-start fw-bold p-0"}>
                      E-commerce
                      <i className={"bx bx-right-arrow-alt text-primary fs-3 fw-normal ms-2 mt-1"}></i>
                    </a>
                  </h3>
                  <p>Vivamus nisl sit volutpat laoreet ligula et. Nunc, duis est justo, cras ipsum vulputate eget tellus augue. Amet, sagittis ut enim nisl commodo, pharetra. Sapien imperdiet tristique interdum aliquet varius vitae facilisis vel. Erat convallis eget elit eget iaculis. Morbi id facilisis ligula odio sed amet suspendisse duis aliquet. Justo quam convallis id sed.</p>
                </div>
              </div>
            </div>

            {/* Slider controls (Prev / next buttons) */}
            <div className={"d-flex justify-content-center justify-content-lg-start mt-2 mt-lg-auto"}>
              <button type={"button"} id={"prev-industry"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                <i className={"bx bx-chevron-left"}></i>
              </button>
              <button type={"button"} id={"next-industry"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                <i className={"bx bx-chevron-right"}></i>
              </button>
            </div>
          </div>
          <div className={"col-lg-7 offset-xl-1 order-1 order-lg-2"}>

            {/* Swiper tabs (Industry images) */}
            <div className={"swiper-tabs"}>

              {/* Industry 1 */}
              <div id={"industry-1"} className={"swiper-tab active"}>
                <img src={"/assets/img/landing/software-agency-3/industries/01.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>

              {/* Industry 2 */}
              <div id={"industry-2"} className={"swiper-tab"}>
                <img src={"/assets/img/landing/software-agency-3/industries/02.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>

              {/* Industry 3 */}
              <div id={"industry-3"} className={"swiper-tab"}>
                <img src={"/assets/img/landing/software-agency-3/industries/03.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Integration */}
      <section className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>
        <h2 className={"h1 mb-lg-4 mb-3 text-center"}>Simple Integration with Popular Tools</h2>
        <p className={"mb-lg-5 mb-4 pb-lg-0 pb-md-2 mx-auto text-center"} style={{ "maxWidth": "40.75rem" }}>In blandit luctus proin mauris a commodo, dolor diam tempus, aenean magna fusce eu. Id porttitor aliquam eget aliquet sagittis eu aut diam ut phasellus sed convallis iaculis neque ultricies convallis sed enim.</p>

        {/* Swiper slider */}
        <div className={"swiper mt-n2 mb-xl-2 mx-n2"} data-swiper-options={"{\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 2,\n              \"spaceBetween\": 4\n            },\n            \"600\": {\n              \"slidesPerView\": 3,\n              \"spaceBetween\": 16\n            },\n            \"991\": {\n              \"slidesPerView\": 4,\n              \"spaceBetween\": 24\n            },\n            \"1200\": {\n              \"slidesPerView\": 5,\n              \"spaceBetween\": 38\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto py-2"}>
              <a href={"#"} className={"card card-body card-hover h-100 py-sm-4 py-3 px-3 mx-2 border-0 shadow-sm rounded-pill"}>
                <img src={"/assets/img/landing/saas-4/integrations/01-light.png"} className={"d-dark-mode-none d-block my-sm-0 my-1 mx-auto"} width={153} alt={"Brand"} />
                <img src={"/assets/img/landing/saas-4/integrations/01-dark.png"} className={"d-dark-mode-block d-none my-sm-0 my-1 mx-auto"} width={153} alt={"Brand"} />
              </a>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto py-2"}>
              <a href={"#"} className={"card card-body card-hover h-100 py-sm-4 py-3 px-3 mx-2 border-0 shadow-sm rounded-pill"}>
                <img src={"/assets/img/landing/saas-4/integrations/02-light.png"} className={"d-dark-mode-none d-block my-sm-0 my-1 mx-auto mb-n2"} width={121} alt={"Brand"} />
                <img src={"/assets/img/landing/saas-4/integrations/02-dark.png"} className={"d-dark-mode-block d-none my-sm-0 my-1 mx-auto mb-n2"} width={121} alt={"Brand"} />
              </a>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto py-2"}>
              <a href={"#"} className={"card card-body card-hover h-100 py-sm-4 py-3 px-3 mx-2 border-0 shadow-sm rounded-pill"}>
                <img src={"/assets/img/landing/saas-4/integrations/03-light.png"} className={"d-dark-mode-none d-block my-sm-0 my-1 mx-auto"} width={128} alt={"Brand"} />
                <img src={"/assets/img/landing/saas-4/integrations/03-dark.png"} className={"d-dark-mode-block d-none my-sm-0 my-1 mx-auto"} width={128} alt={"Brand"} />
              </a>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto py-2"}>
              <a href={"#"} className={"card card-body card-hover h-100 py-sm-4 py-3 px-3 mx-2 border-0 shadow-sm rounded-pill"}>
                <img src={"/assets/img/landing/saas-4/integrations/04-light.png"} className={"d-dark-mode-none d-block my-sm-0 my-1 mx-auto"} width={138} alt={"Brand"} />
                <img src={"/assets/img/landing/saas-4/integrations/04-dark.png"} className={"d-dark-mode-block d-none my-sm-0 my-1 mx-auto"} width={138} alt={"Brand"} />
              </a>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto py-2"}>
              <a href={"#"} className={"card card-body card-hover h-100 py-sm-4 py-3 px-3 mx-2 border-0 shadow-sm rounded-pill"}>
                <img src={"/assets/img/landing/saas-4/integrations/05-light.png"} className={"d-dark-mode-none d-block my-sm-0 my-1 mx-auto"} width={164} alt={"Brand"} />
                <img src={"/assets/img/landing/saas-4/integrations/05-dark.png"} className={"d-dark-mode-block d-none my-sm-0 my-1 mx-auto"} width={164} alt={"Brand"} />
              </a>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-static mt-4 pt-lg-3 pt-2"}></div>
        </div>
      </section>


      {/* Feature section (App) */}
      <section className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>
        <div className={"row align-items-center mb-xl-5 mb-4"}>

          {/* Text */}
          <div className={"col-md-6 col-xl-5 text-center text-md-start mb-5 mb-md-0"}>
            <h2 className={"h1 pb-2 pb-lg-3"}>Explore Opportunities with Silicon App</h2>
            <p className={"pb-2 mb-4 mb-lg-5"}>In blandit luctus proin mauris a commodo, dolor diam tempus, aenean magna fusce eu. Id porttitor aliquam eget aliquet sagittis eu aut diam ut phasellus sed convallis iaculis neque ultricies convallis sed enim.</p>
            <hr />
            <div className={"d-flex justify-content-center justify-content-md-between pt-4 pt-lg-5"}>
              <div className={"mx-3 mx-md-0"}>
                <div className={"display-3 text-dark mb-1"}>23%</div>
                <span>Nulla venenatis everys</span>
              </div>
              <div className={"mx-3 mx-md-0"}>
                <div className={"display-3 text-dark mb-1"}>132b</div>
                <span>Dictum in marko elementum</span>
              </div>
            </div>
          </div>

          {/* Parallax gfx */}
          <div className={"col-md-6 offset-xl-1"}>
            <div className={"parallax ratio ratio-1x1 mx-auto"} style={{ "maxWidth": "550px" }}>
              <div className={"parallax-layer position-absolute zindex-2"} data-depth={"-0.15"}>
                <img src={"/assets/img/landing/saas-4/avatars.png"} alt={"Avatar"} />
              </div>
              <div className={"parallax-layer d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100"} data-depth={"0.1"}>
                <div className={"rounded-circle bg-primary"} style={{ "width": "70%", "height": "70%", "opacity": ".06" }}></div>
              </div>
              <div className={"parallax-layer d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100"} data-depth={"0.2"}>
                <div className={"rounded-circle bg-primary"} style={{ "width": "55%", "height": "55%", "opacity": ".06" }}></div>
              </div>
              <div className={"parallax-layer d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100 zindex-3"} data-depth={"0.4"}>
                <div className={"d-flex justify-content-center align-items-center rounded-circle bg-primary"} style={{ "width": "93px", "height": "93px", "boxShadow": "0 .1875rem 1.875rem -.125rem rgba(99,102,241, .95)" }}>
                  <span className={"h5 text-light mb-0"}>400K+</span>
                </div>
              </div>
              <div className={"parallax-layer d-flex justify-content-center align-items-center position-absolute top-0 start-0 w-100 h-100"} data-depth={"0.3"}>
                <div className={"rounded-circle bg-primary"} style={{ "width": "40%", "height": "40%", "opacity": ".06" }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Blog */}
      <div className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>
        <h2 className={"h1 mb-md-4 mb-3 pb-lg-3 pb-2 text-center"}>Latest From Our Blog</h2>

        {/* Swiper slider */}
        <div className={"swiper mb-lg-5 mb-4 pb-lg-0 pb-md-2"} data-swiper-options={"{\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1,\n              \"spaceBetween\": 24\n            },\n            \"768\": {\n              \"slidesPerView\": 2,\n              \"spaceBetween\": 24\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto"}>
              <article className={"card h-100"}>
                <div className={"card-body"}>
                  <div className={"d-flex justify-content-between mb-4"}>
                    <a href={"#"} className={"badge fs-sm bg-secondary text-decoration-none"}>Sep 10, 2023</a>
                  </div>
                  <h3 className={"h4"}>
                    <a href={"#"}>A Study on Smartwatch Design Qualities and People's Preferences</a>
                  </h3>
                  <p className={"mb-4"}>Nulla fringilla arcu justo augue fringilla in nunc volutpat sit. Dui diam, faucibus vitae ultricies vitae mollis nunc elementum. Et, habitasse porta neque tempor tellus ut. Sagittis odio porttitor erat viverra erat neque, eget nisi, faucibus. Habitasse dui dui nibh ipsum sem amet sed fusce ipsum donec amet.</p>
                  <div className={"d-flex align-items-center justify-content-between"}>
                    <a href={"#"} className={"d-flex align-items-center fw-bold text-dark text-decoration-none me-3"}>
                      <img src={"/assets/img/avatar/03.jpg"} className={"rounded-circle me-3"} width={48} alt={"Avatar"} />
                      Esther Howard
                    </a>
                    <div className={"d-flex align-items-center text-muted"}>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-like fs-lg me-1"}></i>
                        <span className={"fs-sm"}>8</span>
                      </div>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-comment fs-lg me-1"}></i>
                        <span className={"fs-sm"}>7</span>
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-share-alt fs-lg me-1"}></i>
                        <span className={"fs-sm"}>4</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto"}>
              <article className={"card h-100"}>
                <div className={"card-body"}>
                  <div className={"d-flex justify-content-between mb-4"}>
                    <a href={"#"} className={"badge fs-sm bg-secondary text-decoration-none"}>Sep 10, 2023</a>
                  </div>
                  <h3 className={"h4"}>
                    <a href={"#"}>A Study on Smartwatch Design Qualities and People's Preferences</a>
                  </h3>
                  <p className={"mb-4"}>Nulla fringilla arcu justo augue fringilla in nunc volutpat sit. Dui diam, faucibus vitae ultricies vitae mollis nunc elementum. Et, habitasse porta neque tempor tellus ut. Sagittis odio porttitor erat viverra erat neque, eget nisi, faucibus. Habitasse dui dui nibh ipsum sem amet sed fusce ipsum donec amet.</p>
                  <div className={"d-flex align-items-center justify-content-between"}>
                    <a href={"#"} className={"d-flex align-items-center fw-bold text-dark text-decoration-none me-3"}>
                      <img src={"/assets/img/avatar/09.jpg"} className={"rounded-circle me-3"} width={48} alt={"Avatar"} />
                      Esther Howard
                    </a>
                    <div className={"d-flex align-items-center text-muted"}>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-like fs-lg me-1"}></i>
                        <span className={"fs-sm"}>8</span>
                      </div>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-comment fs-lg me-1"}></i>
                        <span className={"fs-sm"}>7</span>
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-share-alt fs-lg me-1"}></i>
                        <span className={"fs-sm"}>4</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-static mt-4 pt-lg-3 pt-2"}></div>
        </div>
        <div className={"mb-xl-3 text-center"}>
          <a href={"#"} className={"btn btn-lg btn-outline-primary"}>More blog posts</a>
        </div>
      </div>


      {/* Price */}
      <section className={"bg-secondary py-5"}>
        <div className={"container mt-lg-5 my-md-4 my-3 py-xl-3"}>
          <h2 className={"h1 mb-md-4 mb-3 pb-lg-3 pb-2 text-center"}>Transparent Pricing for You</h2>
          <div className={"price-switch-wrapper"}>

            {/* Price switch */}
            <div className={"form-check form-switch price-switch justify-content-center mb-md-4 mb-3 pb-lg-3 pb-2"} data-bs-toggle={"price"}>
              <input type={"checkbox"} className={"form-check-input"} id={"pricing"} />
              <label className={"form-check-label"} htmlFor={"pricing"}>Monthly</label>
              <label className={"form-check-label d-flex align-items-start"} htmlFor={"pricing"}>Annually</label>
            </div>

            {/* Price cards */}
            <div className={"table-responsive-lg pb-4"}>
              <div className={"d-flex align-items-center"}>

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
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-dark py-5"} data-bs-theme={"dark"}>
      <div className={"container pt-2 pt-sm-4"}>
        <div className={"row"}>
          <div className={"col-md-6 col-lg-5 col-xl-4 pb-2 pb-sm-3 pb-md-0 mb-4 mb-md-0"}>
            <div className={"navbar-brand text-dark p-0 me-0 mb-3 mb-lg-4"}>
              <img src={"/assets/img/logo.svg"} width={47} alt={"Silicon"} />
              Silicon
            </div>
            <p className={"text-body mb-0"}>Suscipit ipsum tincidunt pellentesque vitae. Porttitor pellentesque enim consequat faucibus fermentum duis mollis facilisis pretium justo velit pretium nec ut imperdiet volutpat commodo facilisis.</p>
          </div>
          <div className={"col-md-6 col-xxl-5 offset-lg-1 offset-xl-2 offset-xxl-3"}>
            <div className={"row row-cols-1 row-cols-sm-2"}>
              <div className={"col pb-2 pb-sm-0 mb-4 mb-sm-0"}>
                <h3 className={"h5 pb-1 pb-sm-2 pb-lg-3"}>Contact us</h3>
                <ul className={"nav flex-column mb-3"}>
                  <li>
                    <a href={"tel:4065550120"} className={"nav-link fs-lg fw-normal px-0 py-1"}>
                      <i className={"bx bx-phone-call fs-4 me-2"}></i>
                      (406) 555‑0120
                    </a>
                  </li>
                  <li>
                    <a href={"mailto:email@example.com"} className={"nav-link fs-lg fw-normal px-0 py-1"}>
                      <i className={"bx bx-envelope fs-4 me-2"}></i>
                      email@example.com
                    </a>
                  </li>
                </ul>
                <div className={"d-flex pt-2 pt-sm-3 pt-md-4"}>
                  <a href={"#"} className={"btn btn-icon btn-sm btn-secondary btn-facebook rounded-circle me-3"} aria-label={"Facebook"}>
                    <i className={"bx bxl-facebook"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-sm btn-secondary btn-linkedin rounded-circle me-3"} aria-label={"LinkedIn"}>
                    <i className={"bx bxl-linkedin"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-sm btn-secondary btn-telegram rounded-circle me-3"} aria-label={"Telegram"}>
                    <i className={"bx bxl-telegram"}></i>
                  </a>
                  <a href={"#"} className={"btn btn-icon btn-sm btn-secondary btn-youtube rounded-circle me-3"} aria-label={"YouTube"}>
                    <i className={"bx bxl-youtube"}></i>
                  </a>
                </div>
              </div>
              <div className={"col ps-sm-4 ps-md-5"}>
                <h3 className={"h5 pb-1 pb-sm-2 pb-lg-3"}>Country</h3>
                <div className={"nav dropdown"}>
                  <a href={"#"} className={"nav-link dropdown-toggle fs-lg fw-normal px-0 py-1"} data-bs-toggle={"dropdown"}>
                    <img src={"/assets/img/flags/en.png"} className={"me-2"} width={20} alt={"USA"} />
                    USA
                  </a>
                  <div className={"dropdown-menu my-1"}>
                    <a href={"#"} className={"dropdown-item fs-base pb-1"}>
                      <img src={"/assets/img/flags/fr.png"} className={"me-2"} width={20} alt={"France"} />
                      France
                    </a>
                    <a href={"#"} className={"dropdown-item fs-base pb-1"}>
                      <img src={"/assets/img/flags/de.png"} className={"me-2"} width={20} alt={"Germany"} />
                      Germany
                    </a>
                    <a href={"#"} className={"dropdown-item fs-base pb-1"}>
                      <img src={"/assets/img/flags/it.png"} className={"me-2"} width={20} alt={"Italy"} />
                      Italy
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className={"nav d-block fs-sm pt-5 mb-0"}>
          <span className={"text-light opacity-60"}>© All rights reserved. Made by </span>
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
