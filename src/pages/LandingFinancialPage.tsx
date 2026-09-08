import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-financial.html. Original HTML was not modified. */
export default function LandingFinancialPage(): JSX.Element {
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
      <section className={"pt-lg-4 mt-lg-3"}>
        <div className={"position-relative overflow-hidden"}>
  
          {/* Image */}
          <div className={"container-fluid position-relative position-lg-absolute top-0 start-0 h-100"}>
            <div className={"row h-100 me-n4 me-n2"}>
              <div className={"col-lg-7 position-relative"}>
                <div className={"d-none d-sm-block d-lg-none"} style={{ "height": "400px" }}></div>
                <div className={"d-sm-none"} style={{ "height": "300px" }}></div>
                <div className={"jarallax position-absolute top-0 start-0 w-100 h-100 rounded-3 rounded-start-0 overflow-hidden"} data-jarallax={""} data-speed={"0.3"}>
                  <div className={"jarallax-img"} style={{ "backgroundImage": "url(/assets/img/landing/financial/hero-img.jpg)" }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className={"container position-relative zindex-5 pt-lg-5 px-0 px-lg-3"}>
            <div className={"row pt-lg-5 mx-n4 mx-lg-n3"}>
              <div className={"col-xl-6 col-lg-7 offset-lg-5 offset-xl-6 pb-5"}>
  
                {/* Card */}
                <div className={"card bg-dark border-light overflow-hidden py-4 px-2 p-sm-4"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100"} style={{ "backgroundColor": "rgba(255,255,255,.05)" }}></span>
                  <div className={"card-body position-relative zindex-5"}>
                    <p className={"fs-xl fw-bold text-primary text-uppercase mb-3"}>Power your business</p>
                    <h1 className={"display-5 text-light pb-3 mb-3"}>Clever Financial Consulting</h1>
                    <p className={"fs-lg text-light opacity-70 mb-5"}>Helping our clients meet their financial needs for more than 10 years. We offer you  the full spectrum of global financial services.</p>
                    <div className={"d-flex flex-column flex-sm-row"}>
                      <a href={"#"} className={"btn btn-primary shadow-primary btn-lg mb-3 mb-sm-0 me-sm-4"}>Get started</a>
                      <a href={"#"} className={"btn btn-outline-light btn-lg"}>
                        Who we are
                        <i className={"bx bx-right-arrow-alt fs-4 lh-1 ms-2 me-n1"}></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className={"col-xxl-3 col-lg-4 offset-lg-8 offset-xxl-9 pt-lg-5 mt-xxl-5"}>
  
                {/* Contacts (List) */}
                <ul className={"list-unstyled mb-0 px-4 px-lg-0"}>
                  <li className={"d-flex align-items-center pb-1 mb-2"}>
                    <i className={"bx bx-map fs-xl text-primary me-2"}></i>
                    6391 Elgin St. Celina, Delaware 10299
                  </li>
                  <li className={"d-flex align-items-center pb-1 mb-2"}>
                    <i className={"bx bx-envelope fs-xl text-primary me-2"}></i>
                    <a href={"mailto:email@example.com"} className={"nav-link fw-normal p-0"}>email@example.com</a>
                  </li>
                  <li className={"d-flex align-items-center pb-1 mb-2"}>
                    <i className={"bx bx-phone-call fs-xl text-primary me-2"}></i>
                    <a href={"tel:4065550120"} className={"nav-link fw-normal p-0"}>(406) 555‑0120</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Services (Turns into carousel on narrow screens) */}
      <section className={"container py-5 mt-md-3 my-lg-5"}>
        <h2 className={"h1 pt-xl-2 pb-4 mb-2 mb-lg-3"}>Our Services</h2>
        <div className={"swiper"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 24,\n          \"autoHeight\": true,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 2\n            },\n            \"991\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide"}>
              <a href={"#"}><img src={"/assets/img/landing/financial/services/01.jpg"} className={"rounded-3"} alt={"Image"} /></a>
              <div className={"pt-4"}>
                <h3 className={"h4"}>Consulting Services</h3>
                <ul className={"list-unstyled"}>
                  <li className={"d-flex align-items-center fs-sm mb-2"}>
                    <i className={"bx bx-check fs-xl text-primary me-2"}></i>
                    Ut auctor egestas leo arcu
                  </li>
                  <li className={"d-flex align-items-center fs-sm mb-2"}>
                    <i className={"bx bx-check fs-xl text-primary me-2"}></i>
                    Adipiscing velit enim nec id etiam
                  </li>
                  <li className={"d-flex align-items-center fs-sm mb-2"}>
                    <i className={"bx bx-check fs-xl text-primary me-2"}></i>
                    Imperdiet quis suspendisse imperdiet
                  </li>
                </ul>
              </div>
              <a href={"#"} className={"btn btn-link px-0"}>
                Learn more
                <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide"}>
              <a href={"#"}><img src={"/assets/img/landing/financial/services/02.jpg"} className={"rounded-3"} alt={"Image"} /></a>
              <div className={"pt-4"}>
                <h3 className={"h4"}>Banking Expertise</h3>
                <ul className={"list-unstyled"}>
                  <li className={"d-flex align-items-center fs-sm mb-2"}>
                    <i className={"bx bx-check fs-xl text-primary me-2"}></i>
                    Quis euismod lacus, at consectetur porta
                  </li>
                  <li className={"d-flex align-items-center fs-sm mb-2"}>
                    <i className={"bx bx-check fs-xl text-primary me-2"}></i>
                    Dictumst enim lectus dis eget non metus cras
                  </li>
                  <li className={"d-flex align-items-center fs-sm mb-2"}>
                    <i className={"bx bx-check fs-xl text-primary me-2"}></i>
                    Risus volutpat tellus hendrerit nibh
                  </li>
                </ul>
              </div>
              <a href={"#"} className={"btn btn-link px-0"}>
                Learn more
                <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide"}>
              <a href={"#"}><img src={"/assets/img/landing/financial/services/03.jpg"} className={"rounded-3"} alt={"Image"} /></a>
              <div className={"pt-4"}>
                <h3 className={"h4"}>Product Solutions</h3>
                <ul className={"list-unstyled"}>
                  <li className={"d-flex align-items-center fs-sm mb-2"}>
                    <i className={"bx bx-check fs-xl text-primary me-2"}></i>
                    Sit scelerisque venenatis, at orci
                  </li>
                  <li className={"d-flex align-items-center fs-sm mb-2"}>
                    <i className={"bx bx-check fs-xl text-primary me-2"}></i>
                    Felis nascetur tempus nibh dictum tristique mus
                  </li>
                  <li className={"d-flex align-items-center fs-sm mb-2"}>
                    <i className={"bx bx-check fs-xl text-primary me-2"}></i>
                    Consectetur neque vestibulum, vel ut fermentum
                  </li>
                </ul>
              </div>
              <a href={"#"} className={"btn btn-link px-0"}>
                Learn more
                <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
              </a>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative d-lg-none mt-5"}></div>
        </div>
      </section>


      {/* COVID banner */}
      <section className={"container"}>
        <div className={"card bg-white border-primary shadow-sm px-4 px-lg-0"} data-bs-theme={"light"}>
          <div className={"row align-items-center py-3"}>
            <div className={"col-xl-5 col-md-6 offset-lg-1 text-center text-md-start py-4 py-lg-5"}>
              <h2 className={"h1"}>Our Response to COVID-19</h2>
              <h3 className={"h4 text-primary"}>Get remote financial consulting help</h3>
              <p className={"mb-4 mb-lg-5"}>At ultricies id non quisque integer eget velit. Facilisis enim malesuada metus, risus amet ultricies. Magna aliquam id nunc ut eu.</p>
              <a href={"#"} className={"btn btn-primary"}>Find out more</a>
            </div>
            <div className={"col-xl-6 col-lg-5 col-md-6"}>
              <lottie-player className={"mx-auto"} src={"/assets/json/animation-financial-landing.json"} background={"transparent"} speed={"1"} loop autoPlay style={{ "maxWidth": "416px" }}></lottie-player>
            </div>
          </div>
        </div>
      </section>


      {/* Features (Icon boxes) */}
      <section className={"container py-5 my-2 my-md-4 my-lg-5"}>
        <h2 className={"h1 text-center pt-1 pt-xl-3 mb-lg-4"}>Why Us?</h2>
        <div className={"swiper mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"spaceBetween\": 8,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 2\n            },\n            \"800\": {\n              \"slidesPerView\": 3\n            },\n            \"1200\": {\n              \"slidesPerView\": 4\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <div className={"card h-100 card-body card-hover mx-2"}>
                <i className={"bx bx-rocket display-5 fw-normal card-icon"} style={{ "color": "#b4b7c9" }}></i>
                <h3 className={"h5 pt-3 pb-1 mb-2"}>Innovative Solutions</h3>
                <p className={"mb-0"}>Massa enim libero dictumst consectetur in convallis. Lobortis cursus mi a magna ullamcorper consectetur.</p>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <div className={"card h-100 card-body card-hover mx-2"}>
                <i className={"bx bx-like display-5 fw-normal card-icon"} style={{ "color": "#b4b7c9" }}></i>
                <h3 className={"h5 pt-3 pb-1 mb-2"}>Success Guarantee</h3>
                <p className={"mb-0"}>At ultricies id non quisque integer eget velit. Facilisis enim malesuada metus, risus amet ultricies. Magna aliquam id nunc.</p>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <div className={"card h-100 card-body card-hover mx-2"}>
                <i className={"bx bx-time-five display-5 fw-normal card-icon"} style={{ "color": "#b4b7c9" }}></i>
                <h3 className={"h5 pt-3 pb-1 mb-2"}>On Time Service</h3>
                <p className={"mb-0"}>Nisi augue at ridiculus odio ullamcorper in id. In bibendum diam nunc dignissim magna morbi mattis enim.</p>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto py-3"}>
              <div className={"card h-100 card-body card-hover mx-2"}>
                <i className={"bx bx-group display-5 fw-normal card-icon"} style={{ "color": "#b4b7c9" }}></i>
                <h3 className={"h5 pt-3 pb-1 mb-2"}>Professional Team</h3>
                <p className={"mb-0"}>Pellentesque rhoncus viverra vestibulum, purus purus quisque quisque sed. Cras vestibulum facilisis dictumst consequat.</p>
              </div>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative d-xl-none pt-3 mt-4"}></div>
        </div>
        <div className={"d-flex flex-column flex-sm-row justify-content-center pt-3 pt-sm-4"}>
          <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>Request a price</a>
        </div>
      </section>


      {/* Industries (Slider) */}
      <section className={"container pt-xl-3 pb-5"}>
        <h2 className={"h1 text-center text-lg-start pb-4 mb-1 mb-lg-3"}>Industries We Serve</h2>
        <div className={"row pb-2 pb-md-4 pb-lg-5"}>
          <div className={"col-xl-4 col-lg-5 d-flex flex-column order-2 order-lg-1"}>

            {/* Swiper slider */}
            <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n              \"spaceBetween\": 30,\n              \"loop\": true,\n              \"tabs\": true,\n              \"autoHeight\": true,\n              \"navigation\": {\n                \"prevEl\": \"#prev-industry\",\n                \"nextEl\": \"#next-industry\"\n              }\n            }"}>
              <div className={"swiper-wrapper text-center text-lg-start"}>

                {/* Item */}
                <div className={"swiper-slide"} data-swiper-tab={"#industry-1"}>
                  <h3 className={"h4 mb-4"}>
                    <a href={"#"} className={"nav-link justify-content-center justify-content-lg-start fw-bold p-0"}>
                      Transportation & Logistics
                      <i className={"bx bx-right-arrow-alt text-primary fs-3 fw-normal ms-2 mt-1"}></i>
                    </a>
                  </h3>
                  <p>Risus massa fames metus lectus diam maecenas dui. Nibh morbi id purus eget tellus diam, integer blandit. Ac condimentum a nisl sagittis, interdum. Et viverra maecenas quis cras sed gravida volutpat, cursus enim. Enim ut nulla netus porta lacus diam. Et enim ultrices nunc, nunc. In iaculis venenatis at sit.</p>
                </div>

                {/* Item */}
                <div className={"swiper-slide"} data-swiper-tab={"#industry-2"}>
                  <h3 className={"h4 mb-4"}>
                    <a href={"#"} className={"nav-link justify-content-center justify-content-lg-start fw-bold p-0"}>
                      Construction & Real Estate
                      <i className={"bx bx-right-arrow-alt text-primary fs-3 fw-normal ms-2 mt-1"}></i>
                    </a>
                  </h3>
                  <p>Nunc, amet et, et at habitant. Eget quis justo, metus at metus sapien. Urna quisque rutrum pharetra pulvinar vitae quam blandit non. Orci tempor cursus egestas quis orci at nisi maecenas. Enim in ultrices tortor, nibh quis sollicitudin tellus non maecenas. In libero ut semper nunc magna tortor.</p>
                </div>

                {/* Item */}
                <div className={"swiper-slide"} data-swiper-tab={"#industry-3"}>
                  <h3 className={"h4 mb-4"}>
                    <a href={"#"} className={"nav-link justify-content-center justify-content-lg-start fw-bold p-0"}>
                      Education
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
          <div className={"col-lg-7 offset-xl-1 order-1 order-lg-2 pt-lg-3 mt-lg-n5 mb-4 mb-lg-0"}>

            {/* Swiper tabs (Industry images) */}
            <div className={"swiper-tabs mt-lg-n5"}>

              {/* Industry 1 */}
              <div id={"industry-1"} className={"swiper-tab active"}>
                <img src={"/assets/img/landing/financial/industries/01.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>

              {/* Industry 2 */}
              <div id={"industry-2"} className={"swiper-tab"}>
                <img src={"/assets/img/landing/financial/industries/02.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>

              {/* Industry 3 */}
              <div id={"industry-3"} className={"swiper-tab"}>
                <img src={"/assets/img/landing/financial/industries/03.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Brands (Carousel) */}
      <section className={"container my-n2 my-md-0"}>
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


      {/* Testimonials */}
      <section className={"container py-5 mb-2 mt-md-2 mb-md-4 mt-lg-4 mb-lg-5"}>
        <div className={"row pt-xl-1 pb-xl-3"}>
          <div className={"col-lg-3 col-md-4"}>
            <h2 className={"text-center text-md-start mx-auto mx-md-0 pt-md-2"} style={{ "maxWidth": "300px" }}>What Our <br className={"d-none d-md-inline"} />Clients Say <br className={"d-none d-md-inline"} />About Us:</h2>

            {/* Slider controls (Prev / next buttons) */}
            <div className={"d-flex justify-content-center justify-content-md-start pb-4 mb-2 pt-2 pt-md-4 mt-md-5"}>
              <button type={"button"} id={"prev-testimonial"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                <i className={"bx bx-chevron-left"}></i>
              </button>
              <button type={"button"} id={"next-testimonial"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                <i className={"bx bx-chevron-right"}></i>
              </button>
            </div>
          </div>
          <div className={"col-lg-9 col-md-8"}>
            <div className={"swiper mx-n2"} data-swiper-options={"{\n              \"slidesPerView\": 1,\n              \"spaceBetween\": 8,\n              \"loop\": true,\n              \"navigation\": {\n                \"prevEl\": \"#prev-testimonial\",\n                \"nextEl\": \"#next-testimonial\"\n              },\n              \"breakpoints\": {\n                \"500\": {\n                  \"slidesPerView\": 2\n                },\n                \"1000\": {\n                  \"slidesPerView\": 2\n                },\n                \"1200\": {\n                  \"slidesPerView\": 3\n                }\n              }\n            }"}>
              <div className={"swiper-wrapper"}>
  
                {/* Item */}
                <div className={"swiper-slide h-auto pt-4"}>
                  <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0 mx-2"}>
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
                      <img src={"/assets/img/avatar/03.jpg"} width={48} className={"rounded-circle"} alt={"Fannie Summers"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Fannie Summers</h6>
                        <span className={"fs-xs text-muted"}>Medical Center patient</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
  
                {/* Item */}
                <div className={"swiper-slide h-auto pt-4"}>
                  <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0 mx-2"}>
                    <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                      <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                        <i className={"bx bxs-quote-left"}></i>
                      </span>
                      <blockquote className={"card-body pb-3 mb-0"}>
                        <p className={"mb-0"}>Phasellus luctus nisi id orci condimentum, at cursus nisl vestibulum. Orci varius natoque penatibus et magnis dis parturient montes commodo.</p>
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
                      <img src={"/assets/img/avatar/02.jpg"} width={48} className={"rounded-circle"} alt={"Robert Fox"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Robert Fox</h6>
                        <span className={"fs-xs text-muted"}>Medical Center patient</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
  
                {/* Item */}
                <div className={"swiper-slide h-auto pt-4"}>
                  <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0 mx-2"}>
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
                      <img src={"/assets/img/avatar/06.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Annette Black</h6>
                        <span className={"fs-xs text-muted"}>Medical Center patient</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
  
                {/* Item */}
                <div className={"swiper-slide h-auto pt-4"}>
                  <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0 mx-2"}>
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
                      <img src={"/assets/img/avatar/05.jpg"} width={48} className={"rounded-circle"} alt={"Jerome Bell"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Jerome Bell</h6>
                        <span className={"fs-xs text-muted"}>Medical Center patient</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
  
                {/* Item */}
                <div className={"swiper-slide h-auto pt-4"}>
                  <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0 mx-2"}>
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
                      <img src={"/assets/img/avatar/01.jpg"} width={48} className={"rounded-circle"} alt={"Albert Flores"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Albert Flores</h6>
                        <span className={"fs-xs text-muted"}>Medical Center patient</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Latest news (Carousel) */}
      <section className={"bg-secondary py-5"}>
        <div className={"container py-2 py-md-4 py-lg-5"}>
          <h2 className={"h1 text-center pb-4 mb-1 mb-lg-3"}>Latest News</h2>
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
              <div className={"swiper mx-n2"} data-swiper-options={"{\n                \"slidesPerView\": 1,\n                \"loop\": true,\n                \"pagination\": {\n                  \"el\": \".swiper-pagination\",\n                  \"clickable\": true\n                },\n                \"navigation\": {\n                  \"prevEl\": \"#prev-news\",\n                  \"nextEl\": \"#next-news\"\n                },\n                \"breakpoints\": {\n                  \"500\": {\n                    \"slidesPerView\": 2\n                  },\n                  \"1000\": {\n                    \"slidesPerView\": 3\n                  }\n                }\n              }"}>
                <div className={"swiper-wrapper"}>
      
                  {/* Item */}
                  <div className={"swiper-slide h-auto pb-3"}>
                    <article className={"card h-100 border-0 shadow-sm mx-2"}>
                      <div className={"position-relative"}>
                        <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                        <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                          <i className={"bx bx-bookmark"}></i>
                        </a>
                        <img src={"/assets/img/landing/financial/news/01.jpg"} className={"card-img-top"} alt={"Image"} />
                      </div>
                      <div className={"card-body pb-4"}>
                        <div className={"d-flex align-items-center justify-content-between mb-3"}>
                          <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Business</a>
                          <span className={"fs-sm text-muted"}>12 hours ago</span>
                        </div>
                        <h3 className={"h5 mb-0"}>
                          <a href={"#"}>How agile is your forecasting process?</a>
                        </h3>
                      </div>
                      <div className={"card-footer py-4"}>
                        <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                          <img src={"/assets/img/avatar/40.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-base fw-semibold mb-0"}>Marvin McKinney</h6>
                            <span className={"fs-sm text-muted"}>Deputy Director, Capital Department</span>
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
                        <img src={"/assets/img/landing/financial/news/02.jpg"} className={"card-img-top"} alt={"Image"} />
                      </div>
                      <div className={"card-body pb-4"}>
                        <div className={"d-flex align-items-center justify-content-between mb-3"}>
                          <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Enterprise</a>
                          <span className={"fs-sm text-muted"}>1 day ago</span>
                        </div>
                        <h3 className={"h5 mb-0"}>
                          <a href={"#"}>A future with high public debt: low-for-long is not low forever</a>
                        </h3>
                      </div>
                      <div className={"card-footer py-4"}>
                        <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                          <img src={"/assets/img/avatar/04.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-base fw-semibold mb-0"}>Jenny Wilson</h6>
                            <span className={"fs-sm text-muted"}>Financial Sector Expert</span>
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
                        <img src={"/assets/img/landing/financial/news/03.jpg"} className={"card-img-top"} alt={"Image"} />
                      </div>
                      <div className={"card-body pb-4"}>
                        <div className={"d-flex align-items-center justify-content-between mb-3"}>
                          <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Finance</a>
                          <span className={"fs-sm text-muted"}>Nov 24, 2023</span>
                        </div>
                        <h3 className={"h5 mb-0"}>
                          <a href={"#"}>Understanding the rise in long-term rates</a>
                        </h3>
                      </div>
                      <div className={"card-footer py-4"}>
                        <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                          <img src={"/assets/img/avatar/05.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-base fw-semibold mb-0"}>Albert Flores</h6>
                            <span className={"fs-sm text-muted"}>Financial Counsellor and Director</span>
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
                        <img src={"/assets/img/landing/financial/news/04.jpg"} className={"card-img-top"} alt={"Image"} />
                      </div>
                      <div className={"card-body pb-4"}>
                        <div className={"d-flex align-items-center justify-content-between mb-3"}>
                          <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Ticks & Trips</a>
                          <span className={"fs-sm text-muted"}>Oct 13, 2023</span>
                        </div>
                        <h3 className={"h5 mb-0"}>
                          <a href={"#"}>Stocks making the biggest moves after hours</a>
                        </h3>
                      </div>
                      <div className={"card-footer py-4"}>
                        <a href={"#"} className={"d-flex align-items-center text-decoration-none"}>
                          <img src={"/assets/img/avatar/41.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                          <div className={"ps-3"}>
                            <h6 className={"fs-base fw-semibold mb-0"}>Jerome Bell</h6>
                            <span className={"fs-sm text-muted"}>Business Analyst</span>
                          </div>
                        </a>
                      </div>
                    </article>
                  </div>
                </div>
      
                {/* Pagination (bullets) */}
                <div className={"swiper-pagination position-relative bottom-0 mt-4 mb-lg-2"}></div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Contact form */}
      <section className={"position-relative py-5"}>
        <div className={"container position-relative zindex-5 py-2 py-md-4 py-lg-5"}>
          <div className={"row justify-content-center text-center pt-xl-2 pb-4 mb-1 mb-lg-3"}>
            <div className={"col-xl-6 col-lg-7 col-md-8 col-sm-11"}>
              <h2 className={"mb-4"}>Let's Change the Game Together</h2>
              <p className={"text-muted mb-0"}>Like what you have seen? Let’s get started. Just fill in a few details and we will get in touch as soon as possible.</p>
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
