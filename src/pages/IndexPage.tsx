import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/index.html. Original HTML was not modified. */
export default function IndexPage(): JSX.Element {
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
      <header className={"header navbar navbar-expand-lg bg-light shadow-sm fixed-top"}>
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
      <section className={"vh-100 bg-repeat-0 bg-position-center bg-size-cover overflow-hidden"} style={{ "backgroundImage": "url(/assets/img/landing/intro/hero/bg.jpg)" }} data-bs-theme={"dark"}>
        <div className={"container vh-100"}>
          <div className={"row flex-nowrap vh-100"}>
            <div className={"col-lg-4 col-md-5 d-flex flex-column text-center text-md-start py-5"}>
              <h1 className={"display-3 mt-auto mb-4"}>Silicon</h1>
              <p className={"lead text-light opacity-70 pb-5 mb-0 mb-md-3"}>Multipurpose Business /<br className={"d-none d-md-inline"} /> Technology Template</p>
              <img src={"/assets/img/landing/intro/hero/switcher.svg"} width={212} className={"d-block mx-auto mx-md-0"} alt={"Light / Dark Mode"} />
              <div className={"position-relative d-flex align-items-center justify-content-center justify-content-md-start mb-md-4 mb-lg-5 mt-auto"}>
                <div className={"btn btn-icon btn-secondary rounded-circle"}>
                  <i className={"bx bx-chevron-down"}></i>
                </div>
                <a href={"#landings"} className={"nav-link stretched-link text-light fw-normal opacity-80 py-2 px-3"} data-scroll={""} data-scroll-offset={"70"}>View Landings</a>
              </div>
            </div>
            <div className={"d-flex flex-shrink-0 align-items-start"}>
              <img src={"/assets/img/landing/intro/hero/screens01.png"} className={"rellax d-block flex-shrink-0 mt-n5"} width={486} height={1390} alt={"Screens"} data-rellax-speed={"4"} data-disable-parallax-down={"md"} />
              <img src={"/assets/img/landing/intro/hero/screens02.png"} className={"rellax d-block flex-shrink-0 mt-5"} width={486} height={1470} alt={"Screens"} data-rellax-speed={"-4"} data-disable-parallax-down={"md"} />
              <img src={"/assets/img/landing/intro/hero/screens03.png"} className={"rellax d-block flex-shrink-0"} width={486} height={1480} alt={"Screens"} data-rellax-speed={"4"} data-disable-parallax-down={"md"} />
            </div>
          </div>
        </div>
      </section>


      {/* Main features (Slider on narrow scrreens) */}
      <section className={"container pt-5"}>
        <div className="swiper mt-n3 mt-md-0 pt-md-4 pt-lg-5 mx-n2" data-swiper-options='{
          "slidesPerView": 1,
          "spaceBetween": 8,
          "pagination": {
            "el": ".swiper-pagination",
            "clickable": true
          },
          "navigation": {
            "prevEl": "#prev-news",
            "nextEl": "#next-news"
          },
          "breakpoints": {
            "500": {
              "slidesPerView": 2
            },
            "700": {
              "slidesPerView": 3
            },
            "1000": {
              "slidesPerView": 4
            }
          }
        }'>
          <div className="swiper-wrapper">


            {/* Item */}
            <div className={"swiper-slide h-auto pb-3"}>
              <div className={"card card-hover bg-light border-0 animation-on-hover h-100 mx-2"}>
                <lottie-player className={"d-dark-mode-none mx-auto mt-4 mb-2"} src={"/assets/json/animation-feature-1-light.json"} background={"transparent"} speed={"1.25"} loop style={{ "width": "180px" }}></lottie-player>
                <lottie-player className={"d-none d-dark-mode-block mx-auto mt-4 mb-2"} src={"/assets/json/animation-feature-1-dark.json"} background={"transparent"} speed={"1.25"} loop style={{ "width": "180px" }}></lottie-player>
                <div className={"card-body fs-lg fw-semibold text-center"}>Light / Dark Mode</div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto pb-3"}>
              <div className={"card card-hover bg-light border-0 animation-on-hover h-100 mx-2"}>
                <lottie-player className={"d-dark-mode-none mx-auto mt-4 mb-2"} src={"/assets/json/animation-feature-2-light.json"} background={"transparent"} speed={"1.25"} loop style={{ "width": "180px" }}></lottie-player>
                <lottie-player className={"d-none d-dark-mode-block mx-auto mt-4 mb-2"} src={"/assets/json/animation-feature-2-dark.json"} background={"transparent"} speed={"1.25"} loop style={{ "width": "180px" }}></lottie-player>
                <div className={"card-body fs-lg fw-semibold text-center"}>Figma Files Included</div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto pb-3"}>
              <div className={"card card-hover bg-light border-0 animation-on-hover h-100 mx-2"}>
                <lottie-player className={"d-dark-mode-none mx-auto mt-4 mb-2"} src={"/assets/json/animation-feature-3-light.json"} background={"transparent"} speed={"1.25"} loop style={{ "width": "180px" }}></lottie-player>
                <lottie-player className={"d-none d-dark-mode-block mx-auto mt-4 mb-2"} src={"/assets/json/animation-feature-3-dark.json"} background={"transparent"} speed={"1.25"} loop style={{ "width": "180px" }}></lottie-player>
                <div className={"card-body fs-lg fw-semibold text-center"}>50+ UI Flexible Components</div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide h-auto pb-3"}>
              <div className={"card card-hover bg-light border-0 animation-on-hover h-100 mx-2"}>
                <lottie-player className={"d-dark-mode-none mx-auto mt-4 mb-2"} src={"/assets/json/animation-feature-4-light.json"} background={"transparent"} speed={"1.25"} loop style={{ "width": "180px" }}></lottie-player>
                <lottie-player className={"d-none d-dark-mode-block mx-auto mt-4 mb-2"} src={"/assets/json/animation-feature-4-dark.json"} background={"transparent"} speed={"1.25"} loop style={{ "width": "180px" }}></lottie-player>
                <div className={"card-body fs-lg fw-semibold text-center"}>Free Lifetime Updates</div>
              </div>
            </div>
          </div>
      
          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative bottom-0 mt-2"}></div>
        </div>
      </section>


      {/* Landings (Grid) */}
      <section id={"landings"} className={"container text-center pt-5 mt-2 mt-md-4 mt-lg-5"}>
        <h2 className={"h1 pt-2 pt-lg-0"}>Landing Pages</h2>
        <p className={"fs-lg pb-2 pb-md-3 pb-lg-0 mb-4 mb-lg-5"}>Choose from pre-built layouts of our unique landing pages</p>
        <div className={"row row-cols-1 row-cols-sm-2 row-cols-lg-3"}>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/mobile-app-showcase-v1.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Mobile App Showcase v.1"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-mobile-app-showcase-v1.html"} className={"stretched-link"}>Mobile App Showcase v.1</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/mobile-app-showcase-v2.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Mobile App Showcase v.2"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-mobile-app-showcase-v2.html"} className={"stretched-link"}>Mobile App Showcase v.2</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/mobile-app-showcase-v3.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Mobile App Showcase v.3"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-mobile-app-showcase-v3.html"} className={"stretched-link"}>Mobile App Showcase v.3<span className={"badge bg-success fs-xs ms-2"}>New</span></a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/product-landing.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Product Landing"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-product.html"} className={"d-flex justify-content-center align-items-center stretched-link"}>Product Landing</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/saas-v1.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"SaaS v.1"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-saas-v1.html"} className={"stretched-link"}>SaaS v.1</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/saas-v2.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"SaaS v.2"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-saas-v2.html"} className={"stretched-link"}>SaaS v.2</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/saas-v3.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"SaaS v.3"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-saas-v3.html"} className={"stretched-link"}>SaaS v.3</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/saas-v4.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"SaaS v.4"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-saas-v4.html"} className={"stretched-link"}>SaaS v.4</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/saas-v5.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"SaaS v.4"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-saas-v5.html"} className={"stretched-link"}>SaaS v.5<span className={"badge bg-success fs-xs ms-2"}>New</span></a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/startup.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Mobile App Showcase v.2"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-startup.html"} className={"d-flex justify-content-center align-items-center stretched-link"}>Startup</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/financial.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Financial Consulting"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-financial.html"} className={"stretched-link"}>Financial Consulting</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/online-courses.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Online Courses"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-online-courses.html"} className={"stretched-link"}>Online Courses</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/medical.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Medical"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-medical.html"} className={"stretched-link"}>Medical</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/digital-agency.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Digital Agency"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-digital-agency.html"} className={"stretched-link"}>Digital Agency</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/software-agency-v1.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Software Dev Agency v.1"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-software-dev-agency-v1.html"} className={"stretched-link"}>Software Dev Agency v.1</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/software-agency-v2.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Software Dev Agency v.2"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-software-dev-agency-v2.html"} className={"stretched-link"}>Software Dev Agency v.2</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/software-agency-v3.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Software Dev Agency v.3"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-software-dev-agency-v3.html"} className={"stretched-link"}>Software Dev Agency v.3</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/conference.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Conference"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-conference.html"} className={"stretched-link"}>Conference</a>
            </h3>
          </div>
          <div className={"col card-hover shadow-none bg-none position-relative mb-4 mb-lg-5"}>
            <img src={"/assets/img/landing/intro/landings/blog-homepage.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Blog Homepage"} />
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <a href={"landing-blog.html"} className={"stretched-link"}>Blog Homepage</a>
            </h3>
          </div>
          <div className={"col position-relative mb-4 mb-lg-5"}>
            <div className={"position-relative"}>
              <img src={"/assets/img/landing/intro/landings/placeholder.jpg"} className={"b-block border rounded-3 shadow-sm"} alt={"Placeholder"} />
              <div className={"position-absolute"} style={{ "top": "38.4%", "paddingLeft": "15.38%", "paddingRight": "15.38%" }}>
                <img src={"/assets/img/landing/intro/landings/wireframe.svg"} className={"placeholder placeholder-wave bg-transparent opacity-80"} alt={""} />
              </div>
            </div>
            <h3 className={"h5 mt-4 mb-3 mb-lg-0"}>
              <span className={"nav-link justify-content-center fw-bold pe-none p-0"}>Coming Soon</span>
            </h3>
          </div>
        </div>
      </section>


      {/* More features (Grid) */}
      <section className={"container pt-4 pb-5 py-lg-5"}>
        <h2 className={"h1 text-center pt-1 pt-md-3 pt-lg-4 pb-3 pb-md-4 mb-0 mb-lg-3"}>More Silicon Features</h2>
        <div className={"row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-2 g-lg-3 g-xl-4 pb-md-3 pb-lg-5"}>

          {/* Item */}
          <div className={"col"}>
            <div className={"card h-100 bg-transparent border-0"}>
              <div className={"bg-secondary rounded-3 w-auto lh-1 p-2 mt-4 ms-4 me-auto"}>
                <i className={"bx bxl-bootstrap fs-2 text-gradient-primary"} style={{ "padding": ".375rem" }}></i>
              </div>
              <div className={"card-body"}>
                <h3 className={"h6"}>Built with Bootstrap 5</h3>
                <p className={"fs-sm mb-0"}>Silicon is the powerful front-end solution based on Bootstrap 5 — the world’s most popular responsive, mobile-first front-end component library.</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card h-100 bg-transparent border-0"}>
              <div className={"bg-secondary rounded-3 w-auto lh-1 p-2 mt-4 ms-4 me-auto"}>
                <i className={"bx bx-file fs-2 text-gradient-primary"} style={{ "padding": ".375rem" }}></i>
              </div>
              <div className={"card-body"}>
                <h3 className={"h6"}>Detailed Documentation</h3>
                <p className={"fs-sm mb-0"}>Download package includes the documentation that covers all crucial information about how to get started, customize template and components usage.</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card h-100 bg-transparent border-0"}>
              <div className={"bg-secondary rounded-3 w-auto lh-1 p-2 mt-4 ms-4 me-auto"}>
                <i className={"bx bx-mobile fs-2 text-gradient-primary"} style={{ "padding": ".375rem" }}></i>
              </div>
              <div className={"card-body"}>
                <h3 className={"h6"}>Mobile Freindly Interface</h3>
                <p className={"fs-sm mb-0"}>It's not a surprise that nowadays over 80% of users surf the inernet using their mobile devices. Silicon is 100% responsive and optimized for small touch screens.</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card h-100 bg-transparent border-0"}>
              <div className={"bg-secondary rounded-3 w-auto lh-1 p-2 mt-4 ms-4 me-auto"}>
                <svg className={"m-1"} xmlns={"http://www.w3.org/2000/svg"} width={36} height={36} fill={"none"}><g clipPath={"url(#D)"}><path d={"M6.706 11.335c0-4.925 4.007-8.932 8.932-8.932s8.932 4.007 8.932 8.932a9 9 0 0 1-.169 1.73l2.358.463c.142-.723.214-1.461.214-2.193A11.35 11.35 0 0 0 15.638 0 11.35 11.35 0 0 0 4.303 11.335c0 2.566.883 5.081 2.486 7.082l1.875-1.503a8.83 8.83 0 0 1-1.958-5.579z"} fill={"url(#A)"}></path><path d={"M15.638 6.407c2.716 0 4.927 2.21 4.927 4.927h2.403a7.34 7.34 0 0 0-7.33-7.33 7.34 7.34 0 0 0-7.33 7.33 7.33 7.33 0 0 0 .959 3.623l2.088-1.19c-.421-.739-.643-1.581-.643-2.433 0-2.716 2.21-4.927 4.926-4.927z"} fill={"url(#B)"}></path><path d={"M28.375 17.3a3.31 3.31 0 0 0-1.06.173 3.33 3.33 0 0 0-3.186-2.374c-.392 0-.767.069-1.116.193a3.33 3.33 0 0 0-3.129-2.203c-.32 0-.628.046-.921.131v-1.884a3.33 3.33 0 0 0-3.324-3.324 3.33 3.33 0 0 0-3.324 3.324v6.998c-.293-.084-.602-.131-.921-.131a3.33 3.33 0 0 0-3.324 3.324v6.236a8.25 8.25 0 0 0 8.237 8.237h7.157a8.25 8.25 0 0 0 8.237-8.237v-7.14a3.33 3.33 0 0 0-3.324-3.324zm.921 10.464c0 3.217-2.617 5.834-5.834 5.834h-7.157c-3.217 0-5.834-2.617-5.834-5.834v-6.236c0-.508.413-.921.921-.921s.921.413.921.921v4.852h2.403V11.336c0-.508.413-.921.921-.921s.921.413.921.921v5.077 3.526.684h2.403v-.684-3.526c0-.508.413-.921.921-.921s.921.413.921.921v4.211h2.403v-2.201c0-.508.413-.921.921-.921s.921.413.921.921v2.201h2.403c0-.508.413-.921.921-.921s.921.413.921.921v7.14z"} fill={"url(#C)"}></path></g><defs><linearGradient id={"A"} x1={"4.303"} y1={"9.252"} x2={"26.973"} y2={"9.252"} gradientUnits={"userSpaceOnUse"}><stop offset={"0"} stopColor={"#6366f1"}></stop><stop offset={".5"} stopColor={"#8b5cf6"}></stop><stop offset={"1"} stopColor={"#d946ef"}></stop></linearGradient><linearGradient id={"B"} x1={"8.309"} y1={"9.506"} x2={"22.968"} y2={"9.506"} gradientUnits={"userSpaceOnUse"}><stop offset={"0"} stopColor={"#6366f1"}></stop><stop offset={".5"} stopColor={"#8b5cf6"}></stop><stop offset={"1"} stopColor={"#d946ef"}></stop></linearGradient><linearGradient id={"C"} x1={"8.068"} y1={"22.073"} x2={"31.7"} y2={"22.073"} gradientUnits={"userSpaceOnUse"}><stop offset={"0"} stopColor={"#6366f1"}></stop><stop offset={".5"} stopColor={"#8b5cf6"}></stop><stop offset={"1"} stopColor={"#d946ef"}></stop></linearGradient><clipPath id={"D"}><path fill={"#fff"} d={"M0 0h36v36H0z"}></path></clipPath></defs></svg>
              </div>
              <div className={"card-body"}>
                <h3 className={"h6"}>Touch-Enabled Sliders</h3>
                <p className={"fs-sm mb-0"}>In the era of touch screens it's important to ensure great user experience on mobile, especially when it comes to such frequently used interface component as slider.</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card h-100 bg-transparent border-0"}>
              <div className={"bg-secondary rounded-3 w-auto lh-1 p-2 mt-4 ms-4 me-auto"}>
                <i className={"bx bxl-html5 text-gradient-primary m-1"} style={{ "fontSize": "2.25rem" }}></i>
              </div>
              <div className={"card-body"}>
                <h3 className={"h6"}>W3C Valid HTML Code</h3>
                <p className={"fs-sm mb-0"}>All HTML files are checked via W3C validator to ensure 100% valid code. As you probably know invalid HTML limits innovation, but Silicon is innovative at its core.</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card h-100 bg-transparent border-0"}>
              <div className={"bg-secondary rounded-3 w-auto lh-1 p-2 mt-4 ms-4 me-auto"}>
                <i className={"bx bxl-nodejs text-gradient-primary m-1"} style={{ "fontSize": "2.25rem" }}></i>
              </div>
              <div className={"card-body"}>
                <h3 className={"h6"}>Kick-Start Your Development</h3>
                <p className={"fs-sm mb-0"}>Start your development process fast and easy with Node.js and Gulp setup. Configuration files are included in download package. Full tasks automation.</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card h-100 bg-transparent border-0"}>
              <div className={"bg-secondary rounded-3 w-auto lh-1 p-2 mt-4 ms-4 me-auto"}>
                <i className={"bx bxl-sass text-gradient-primary m-1"} style={{ "fontSize": "2.25rem" }}></i>
              </div>
              <div className={"card-body"}>
                <h3 className={"h6"}>Easy to Customize with Sass</h3>
                <p className={"fs-sm mb-0"}>Silicon is built using Sass. Easily change colors, typography and much more. It is the most mature, stable, and powerful CSS extension language in the world.</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card h-100 bg-transparent border-0"}>
              <div className={"bg-secondary rounded-3 w-auto lh-1 p-2 mt-4 ms-4 me-auto"}>
                <i className={"bx bxl-javascript text-gradient-primary m-1"} style={{ "fontSize": "2.25rem" }}></i>
              </div>
              <div className={"card-body"}>
                <h3 className={"h6"}>Future Proof Java-Script</h3>
                <p className={"fs-sm mb-0"}>Silicon core scripts as well as all dependencies are written in vanilla JS. And now with Bootstrap 5 we finally drop jQuery and use ES6 modules.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer border-top pt-5 pb-4 pb-lg-5"}>
      <div className={"container text-center pt-2 pt-md-4 pt-lg-5 pb-xl-3"}>
        <div className={"row justify-content-center pt-xxl-2"}>
          <div className={"col-xl-6 col-lg-7 col-md-9 col-sm-11"}>
            <h2 className={"h1 pb-3 mb-3"}>Subscribe to Our Newsletter</h2>
            <form className={"subscription-form position-relative validate"} action={"https://studio.us12.list-manage.com/subscribe/post?u=c7103e2c981361a6639545bd5&amp;id=29ca296126"} method={"post"} name={"mc-embedded-subscribe-form"} target={"_blank"} noValidate>
              <div className={"d-flex flex-column flex-sm-row"}>
                <div className={"position-relative w-100 mb-3 mb-sm-0 me-sm-3"}>
                  <input className={"form-control form-control-lg ps-5"} type={"email"} name={"EMAIL"} placeholder={"Your email"} required />
                  <i className={"bx bx-envelope fs-xl text-muted position-absolute top-50 start-0 translate-middle-y ms-3"}></i>
                </div>
                <button className={"btn btn-primary shadow-primary btn-lg"} type={"submit"} name={"subscribe"}>Subscribe*</button>
              </div>
              {/* real people should not fill this in and expect good things - do not remove this or risk form bot signups */}
              <div style={{ "position": "absolute", "left": "-5000px" }} aria-hidden={"true"}>
                <input className={"subscription-form-antispam"} type={"text"} name={"b_c7103e2c981361a6639545bd5_29ca296126"} tabIndex={-1} />
              </div>
              <p className={"mt-4 mb-0"}>*Enjoy using Silicon Template and stay tuned for the latest updates and news.</p>
              <div className={"subscription-status position-absolute top-100 start-50 translate-middle-x"}></div>
            </form>
          </div>
        </div>
        <div className={"pt-5 mt-lg-3 mt-xl-4"}>
          <p className={"text-muted mb-0"}>© All rights reserved. Made with <i className={"bx bx-heart d-inline-block fs-lg text-gradient-primary align-middle mt-n1 mx-1"}></i> by  <a href={"https://createx.studio/"} className={"text-muted"} target={"_blank"} rel={"noopener"}>Createx Studio</a></p>
        </div>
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
