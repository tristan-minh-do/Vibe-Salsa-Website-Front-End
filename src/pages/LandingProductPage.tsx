import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-product.html. Original HTML was not modified. */
export default function LandingProductPage(): JSX.Element {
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


      {/* Hero section */}
      <section className={"min-vh-100 bg-dark bg-size-cover bg-repeat-0 bg-position-center position-relative overflow-hidden py-5 mb-5"} style={{ "backgroundImage": "url(/assets/img/landing/product/hero/bg.jpg)" }} data-bs-theme={"dark"}>
        <div className={"container pt-lg-3"}>
          <div className={"row flex-lg-nowrap"}>
            <div className={"col-lg-7 col-xl-6 col-xxl-5 text-center text-lg-start pt-4 pt-md-5 mt-xxl-4"}>
              <p className={"text-body lead pt-5 mt-sm-2 mt-lg-4 mt-xl-5"}>Make your moments fly with</p>
              <h1 className={"display-3 pb-md-2 mb-5"}>ProDrone 2.0</h1>
              <div className={"mt-n4 ms-lg-n4 ms-n3 pb-sm-3 pb-md-4"}>
                <a href={"https://www.youtube.com/watch?v=NJ3Z1hSOoMc"} className={"btn btn-lg btn-primary mt-lg-4 mt-3 ms-lg-4 ms-3"} data-bs-toggle={"video"}>
                  Watch video
                  <i className={"bx bx-play ms-1 lead"}></i>
                </a>
                <a href={"#"} className={"btn btn-lg btn-light mt-lg-4 mt-3 ms-lg-4 ms-3"}>
                  Learn more
                  <i className={"bx bx-right-arrow-alt ms-1 lead"}></i>
                </a>
              </div>
              <div className={"swiper-slider mx-auto mt-5 pt-xl-5 pt-lg-2 pt-xl-4"} style={{ "maxWidth": "33rem" }}>
                <div className={"swiper"} data-swiper-options={"{\n                  \"slidesPerView\": 1,\n                  \"effect\": \"coverflow\",\n                  \"centeredSlides\": true,\n                  \"loop\": true,\n                  \"speed\": 650,\n                  \"coverflowEffect\": {\n                    \"rotate\": 0,\n                    \"stretch\": 0,\n                    \"depth\": 560,\n                    \"modifier\": 1,\n                    \"slideShadows\": true\n                  },\n                  \"autoplay\": {\n                    \"delay\": 6000,\n                    \"disableOnInteraction\": false\n                  },\n                  \"pagination\": {\n                    \"el\": \".swiper-pagination\",\n                    \"type\": \"fraction\"\n                  },\n                  \"navigation\": {\n                    \"prevEl\": \".btn-prev\",\n                    \"nextEl\": \".btn-next\"\n                  }\n                }"}>
                  <div className={"swiper-wrapper"}>
                    <div className={"swiper-slide"}>
                      <img src={"/assets/img/landing/product/hero/slider/01.jpg"} width={434} alt={"Slider image"} className={"d-block mx-auto rounded-3"} />
                    </div>
                    <div className={"swiper-slide"}>
                      <img src={"/assets/img/landing/product/hero/slider/02.jpg"} width={434} alt={"Slider image"} className={"d-block mx-auto rounded-3"} />
                    </div>
                    <div className={"swiper-slide"}>
                      <img src={"/assets/img/landing/product/hero/slider/03.jpg"} width={434} alt={"Slider image"} className={"d-block mx-auto rounded-3"} />
                    </div>
                  </div>

                  {/* Prev/Next buttons + count */}
                  <div className={"d-flex justify-content-center align-items-center pb-3 pt-4 mt-3"}>
                    <button type={"button"} className={"btn btn-prev btn-icon position-relative top-0 mt-0 ms-0 me-2"} style={{ "transform": "none" }} aria-label={"Previous"}>
                      <i className={"bx bx-chevron-left"}></i>
                    </button>
                    <div className={"swiper-pagination text-light opacity-70 fs-sm fw-medium position-relative top-0 w-auto"} style={{ "minWidth": "70px" }}></div>
                    <button type={"button"} className={"btn btn-next btn-icon position-relative top-0 mt-0 ms-2 me-0"} style={{ "transform": "none" }} aria-label={"Next"}>
                      <i className={"bx bx-chevron-right"}></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured image */}
            <div className={"d-none d-lg-block pt-5 mt-lg-4 mt-xl-5 ms-lg-n5 mx-xl-0"}>
              <img src={"/assets/img/landing/product/hero/image.png"} className={"d-block pt-xxl-4 mt-5"} width={1058} alt={"Hero image"} />
            </div>
          </div>
        </div>
      </section>


      {/* Text + Video */}
      <section className={"mb-5 pt-md-2 pt-lg-4 pt-xl-5"}>
        <div className={"container mt-4 pt-2"}>
          <div className={"row row-cols-md-2 row-cols-1 gy-4 mb-5"}>
            <div className={"col"}>
              <h2 className={"h1 mb-0"}>Shoot like a pro with our new easy to use <span className={"text-primary"}>ProDrone 2.0</span></h2>
            </div>
            <div className={"col"}>
              <p className={"mb-0 fs-lg"}>Featuring a 1-inch CMOS sensor that can shoot 4K/60fps videos and 20MP photos, ProDrone 2.0 grants filmmakers absolute creative freedom. It carefully optimizes user experience and intelligent features. </p>
            </div>
          </div>
          <div className={"position-relative rounded-3 overflow-hidden"}>
            <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center zindex-5"}>
              <a href={"https://www.youtube.com/watch?v=aOwTUgqUfH8"} className={"btn btn-video btn-icon btn-xl stretched-link bg-white"} data-bs-toggle={"video"} aria-label={"Play video"}>
                <i className={"bx bx-play"}></i>
              </a>
            </div>
            <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-40"}></span>
            <img src={"/assets/img/landing/product/video-cover.jpg"} alt={"Cover image"} />
          </div>
        </div>
      </section>


      {/* Benefits */}
      <section className={"container mb-5 pt-md-2 pt-lg-4 pt-xl-5"}>
        <h2 className={"h1 my-4 pt-2 text-center"}>The benefits of world-changing drone</h2>
        <div className={"row pb-4"}>
          <div className={"col-md-3 col-6 order-md-1 order-2"}>
            <div className={"d-flex flex-column justify-content-between h-100 text-center"}>

              {/* Item */}
              <div className={"mt-md-5 mt-4"}>
                <img src={"/assets/img/landing/product/benefits/battery.svg"} alt={"Icon"} className={"d-inline-block mb-4"} />
                <h3 className={"h4 mb-0 lh-1"}>
                  <span className={"d-block mb-2 fs-base fw-normal"}>Flight time</span>
                  60 min
                </h3>
              </div>

              {/* Item */}
              <div className={"mt-md-5 mt-4"}>
                <img src={"/assets/img/landing/product/benefits/drone.svg"} alt={"Icon"} className={"d-inline-block mb-4"} />
                <h3 className={"h4 mb-0 lh-1"}>
                  <span className={"d-block mb-2 fs-base fw-normal"}>Obstacle sensing</span>
                  5-Direction
                </h3>
              </div>

              {/* Item */}
              <div className={"mt-md-5 mt-4"}>
                <img src={"/assets/img/landing/product/benefits/monitor.svg"} alt={"Icon"} className={"d-inline-block mb-4"} />
                <h3 className={"h4 mb-0 lh-1"}>
                  <span className={"d-block mb-2 fs-base fw-normal"}>Ultra-clear video</span>
                  4K
                </h3>
              </div>
            </div>
          </div>
          <div className={"col-md-6 col-12 order-md-2 order-1"}>
            <div className={"d-flex flex-column justify-content-between h-100"}>

              {/* Image */}
              <div className={"mx-md-n5 mb-md-n5"}>
                <img src={"/assets/img/landing/product/benefits/image.png"} alt={"Image"} />
              </div>

              {/* Items row */}
              <div className={"row row-cols-2 mt-md-5 mt-4 text-center"}>

                {/* Item */}
                <div className={"col"}>
                  <img src={"/assets/img/landing/product/benefits/thermometer.svg"} alt={"Icon"} className={"d-inline-block mb-4"} />
                  <h3 className={"h4 mb-0 lh-1"}>
                    <span className={"d-block mb-2 fs-base fw-normal"}>Working temperature</span>
                    -10°C to 40°C
                  </h3>
                </div>

                {/* Item */}
                <div className={"col"}>
                  <img src={"/assets/img/landing/product/benefits/led-light.svg"} alt={"Icon"} className={"d-inline-block mb-4"} />
                  <h3 className={"h4 mb-0 lh-1"}>
                    <span className={"d-block mb-2 fs-base fw-normal"}>For night time</span>
                    LED searchlight
                  </h3>
                </div>
              </div>
            </div>
          </div>
          <div className={"col-md-3 col-6 order-md-3 order-3"}>
            <div className={"d-flex flex-column justify-content-between h-100 text-center"}>

              {/* Item */}
              <div className={"mt-md-5 mt-4"}>
                <img src={"/assets/img/landing/product/benefits/zoom-in.svg"} alt={"Icon"} className={"d-inline-block mb-4"} />
                <h3 className={"h4 mb-0 lh-1"}>
                  <span className={"d-block mb-2 fs-base fw-normal"}>Optical camera</span>
                  2x zoom
                </h3>
              </div>

              {/* Item */}
              <div className={"mt-md-5 mt-4"}>
                <img src={"/assets/img/landing/product/benefits/computer-microprocessor.svg"} alt={"Icon"} className={"d-inline-block mb-4"} />
                <h3 className={"h4 mb-0 lh-1"}>
                  <span className={"d-block mb-2 fs-base fw-normal"}>Sensor</span>
                  1 inch
                </h3>
              </div>

              {/* Item */}
              <div className={"mt-md-5 mt-4"}>
                <img src={"/assets/img/landing/product/benefits/audio.svg"} alt={"Icon"} className={"d-inline-block mb-4"} />
                <h3 className={"h4 mb-0 lh-1"}>
                  <span className={"d-block mb-2 fs-base fw-normal"}>Noise reduction</span>
                  4dB
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Gallery (carousels) */}
      <section className={"mb-5 pt-md-3 pt-lg-4 pt-xl-5"}>
        <h2 className={"h1 pt-lg-2 pt-xl-3 mb-5 text-center"}>User shots gallery</h2>
        <div className={"pb-2 pb-sm-3 pb-md-4"}>

          {/* LTR */}
          <div className={"swiper"} data-swiper-options={"{\n            \"loop\": true,\n            \"grabCursor\": false,\n            \"centeredSlides\": true,\n            \"autoplay\": {\n              \"delay\": 0,\n              \"disableOnInteraction\": false\n            },\n            \"freeMode\": true,\n            \"speed\": 38000,\n            \"freeModeMomentum\": false,\n            \"breakpoints\": {\n              \"0\": {\n                \"slidesPerView\": 1,\n                \"spaceBetween\": 8\n              },\n              \"500\": {\n                \"spaceBetween\": 16\n              },\n              \"768\": {\n                \"slidesPerView\": 2,\n                \"spaceBetween\": 24\n              }\n            }\n          }"}>
            <div className={"swiper-wrapper"}>

              {/* Item */}
              <div className={"swiper-slide"}>
                <img src={"/assets/img/landing/product/gallery/01.jpg"} alt={"Gallery image"} className={"rounded-3"} />
              </div>

              {/* Item */}
              <div className={"swiper-slide"}>
                <img src={"/assets/img/landing/product/gallery/02.jpg"} alt={"Gallery image"} className={"rounded-3"} />
              </div>

              {/* Item */}
              <div className={"swiper-slide"}>
                <img src={"/assets/img/landing/product/gallery/03.jpg"} alt={"Gallery image"} className={"rounded-3"} />
              </div>
            </div>
          </div>

          {/* RTL */}
          <div className={"swiper mt-md-4 mt-sm-3 mt-2"} dir={"rtl"} data-swiper-options={"{\n            \"loop\": true,\n            \"grabCursor\": false,\n            \"centeredSlides\": true,\n            \"autoplay\": {\n              \"delay\": 0,\n              \"disableOnInteraction\": false\n            },\n            \"freeMode\": true,\n            \"speed\": 38000,\n            \"freeModeMomentum\": false,\n            \"breakpoints\": {\n              \"0\": {\n                \"slidesPerView\": 1,\n                \"spaceBetween\": 8\n              },\n              \"500\": {\n                \"spaceBetween\": 16\n              },\n              \"768\": {\n                \"slidesPerView\": 2,\n                \"spaceBetween\": 24\n              }\n            }\n          }"}>
            <div className={"swiper-wrapper"}>

              {/* Item */}
              <div className={"swiper-slide"}>
                <img src={"/assets/img/landing/product/gallery/04.jpg"} alt={"Gallery image"} className={"rounded-3"} />
              </div>

              {/* Item */}
              <div className={"swiper-slide"}>
                <img src={"/assets/img/landing/product/gallery/05.jpg"} alt={"Gallery image"} className={"rounded-3"} />
              </div>

              {/* Item */}
              <div className={"swiper-slide"}>
                <img src={"/assets/img/landing/product/gallery/06.jpg"} alt={"Gallery image"} className={"rounded-3"} />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Specs */}
      <section className={"container pb-5 pt-md-2 pt-lg-4 pt-xl-5"}>
        <h2 className={"h1 mb-5"}>Specs</h2>
        <div className={"row pb-md-2 pb-lg-4 pb-xl-5 mb-xxl-2"}>
          <div className={"col-lg-8 col-md-9"}>
            <div className={"table-responsive border-top mb-0"}>
              <table className={"table align-middle"}>
                <tbody>
                  <tr>
                    <th scope={"row"} className={"ps-0 h5"}>
                      Weight (Battery & Propellers Included)
                    </th>
                    <td className={"pe-0"}>
                      <span className={"d-inline-block my-4 py-1"}>
                        1400 g
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope={"row"} className={"ps-0 h5"}>
                      Max Flight Time
                    </th>
                    <td className={"pe-0"}>
                      <span className={"d-inline-block my-4 py-1"}>
                        Approx. 60 minutes
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope={"row"} className={"ps-0 h5"}>
                      Vision System
                    </th>
                    <td className={"pe-0"}>
                      <div className={"d-inline-block my-4 py-1"}>
                        <ul className={"list-unstyled mb-0"}>
                          <li>Forward Vision System</li>
                          <li>Backward Vision System</li>
                          <li>Downward Vision System</li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th scope={"row"} className={"ps-0 h5"}>
                      Obstacle Sensing
                    </th>
                    <td className={"pe-0"}>
                      <div className={"d-inline-block my-4 py-1"}>
                        <ul className={"list-unstyled mb-0"}>
                          <li>Front & Rear Obstacle Avoidance</li>
                          <li>Left & Right Infrared Obstacle Avoidance</li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th scope={"row"} className={"ps-0 h5"}>
                      Camera Sensor
                    </th>
                    <td className={"pe-0"}>
                      <div className={"d-inline-block my-4 py-1"}>
                        <ul className={"list-unstyled mb-0"}>
                          <li>1" CMOS</li>
                          <li>Effective pixels: 20 M</li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th scope={"row"} className={"ps-0 h5"}>
                      Max. Video Recording Resolution
                    </th>
                    <td className={"pe-0"}>
                      <span className={"d-inline-block my-4 py-1"}>
                        4K 60P
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope={"row"} className={"ps-0 h5"}>
                      Max Transmission Distance
                    </th>
                    <td className={"pe-0"}>
                      <span className={"d-inline-block my-4 py-1"}>
                        FCC: 4.3 mi
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope={"row"} className={"ps-0 h5"}>
                      Video Transmission System
                    </th>
                    <td className={"pe-0"}>
                      <span className={"d-inline-block my-4 py-1"}>
                        Lightbridge
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope={"row"} className={"ps-0 h5"}>
                      Operating Frequency
                    </th>
                    <td className={"pe-0"}>
                      <span className={"d-inline-block my-4 py-1"}>
                        2.4 GHz/5.8 GHz
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className={"col-md-3 offset-lg-1"}>
            <div className={"row row-cols-2 row-cols-md-1"}>
              <div className={"col"}>
                <img src={"/assets/img/landing/product/specs/01.png"} alt={"Image"} />
              </div>
              <div className={"col"}>
                <img src={"/assets/img/landing/product/specs/02.png"} alt={"Image"} />
              </div>
              <div className={"col"}>
                <img src={"/assets/img/landing/product/specs/03.png"} alt={"Image"} />
              </div>
              <div className={"col"}>
                <img src={"/assets/img/landing/product/specs/04.png"} alt={"Image"} />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Colors */}
      <section className={"mb-5 py-5 bg-secondary"}>
        <div className={"container my-xl-5 my-lg-4 pb-2 py-sm-3 py-md-4"}>
          <div className={"row my-2"}>
            <div className={"col-xl-4 col-lg-5"}>
              <div className={"mb-lg-0 mb-5 mx-lg-0 mx-auto text-lg-start text-center"} style={{ "maxWidth": "26rem" }}>
                <h2 className={"h1 mb-4 pb-3"}>
                  Two colors.<br />
                  Choose your best.
                </h2>
                <p className={"mb-4"}>“ProDrone 2.0 changes the rules of the game in aerial photography. Now you can capture more details from a safe distance, as well as implement different visual effects with different focal lengths.”</p>
                <h5 className={"mb-1"}>Wade Warren</h5>
                <span>ProDrone Inc. Co-Owner</span>
              </div>
            </div>
            <div className={"col-lg-7 offset-xl-1"}>
              <div className={"row row-cols-sm-2 row-cols-1 gy-4"}>

                {/* Item */}
                <div className={"col"}>
                  <div className={"card card-hover border-0 shadow position-relative"}>
                    <img src={"/assets/img/landing/product/colors/01.png"} alt={"Skin image"} className={"card-img-top"} />
                    <div className={"card-body mt-n5 mx-3 mb-3 pt-0 text-center"}>
                      <span>White ProDrone 2.0</span>
                      <h3 className={"mt-2 mb-4"}>$1200</h3>
                      <a href={"#"} className={"btn btn-primary stretched-link"}>Buy now</a>
                    </div>
                  </div>
                </div>

                {/* Item */}
                <div className={"col"}>
                  <div className={"card card-hover border-0 shadow position-relative"}>
                    <img src={"/assets/img/landing/product/colors/02.png"} alt={"Skin image"} className={"card-img-top"} />
                    <div className={"card-body mt-n5 mx-3 mb-3 pt-0 text-center"}>
                      <span>White ProDrone 2.0</span>
                      <h3 className={"mt-2 mb-4"}>$1100</h3>
                      <a href={"#"} className={"btn btn-primary stretched-link"}>Buy now</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className={"overflow-hidden pt-lg-5 pt-3 pt-sm-4"}>
        <div className={"container position-relative"}>
          <div className={"w-100 position-absolute top-0 start-50 translate-middle-x text-center px-3"} style={{ "maxWidth": "40rem" }}>
            <h3 className={"display-5 mb-4 pb-2"}>
              Don't miss anything with <span className={"text-primary"}>ProDrone 2.0</span>
            </h3>
            <a href={"#"} className={"btn btn-lg btn-primary"}>Buy now</a>
          </div>
        </div>
        <div className={"pt-5 pt-sm-4 pt-md-0 mt-lg-n5 me-n4 me-sm-n5"}>
          <img src={"/assets/img/landing/product/cta.png"} width={1296} alt={"Image"} className={"d-block mx-auto"} />
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-dark pt-5 pb-4 pb-lg-5"} data-bs-theme={"dark"}>
      <div className={"container pt-lg-4"}>
        <div className={"row gy-5 pb-5"}>
          <div className={"col-lg-4"}>
            <div style={{ "maxWidth": "26rem" }}>
              <h3 className={"mb-4"}>Newsletter</h3>
              <p className={"text-body mb-4 pb-2"}>Please, subscribe to our newsletter to keep updated about our news and offers.</p>
              <form className={"needs-validation"} noValidate>
                <div className={"input-group"}>
                  <input type={"email"} id={"subscr-email"} className={"form-control rounded-start ps-5"} placeholder={"Your email"} required />
                  <i className={"bx bx-envelope fs-lg text-muted position-absolute top-50 start-0 translate-middle-y ms-3 zindex-5"}></i>
                  <div className={"invalid-tooltip position-absolute top-100 start-0"}>Please provide a valid email address.</div>
                  <button type={"submit"} className={"btn btn-primary"}>Subscribe</button>
                </div>
              </form>
            </div>
          </div>
          <div className={"col-lg-7 offset-lg-1"}>
            <div className={"d-flex flex-lg-row flex-column justify-content-lg-between mt-n4 mx-n2"}>
              <div className={"mt-4 px-2"}>
                <h3 className={"mb-4 pb-lg-2"}>Our office</h3>
                <ul className={"nav flex-column mb-0"}>
                  <li className={"mb-1"}>
                    <a href={"#"} className={"nav-link align-items-start fw-normal px-0 py-1"}>
                      <i className={"bx bx-map fs-5 text-primary me-2"}></i>
                      3517 W. Gray St. Utica, <br /> Pennsylvania 57867
                    </a>
                  </li>
                  <li className={"mb-1"}>
                    <a href={"tel:4065550120"} className={"nav-link align-items-start fw-normal px-0 py-1"}>
                      <i className={"bx bx-phone-call fs-5 text-primary me-2"}></i>
                      (406) 555‑0120
                    </a>
                  </li>
                  <li>
                    <a href={"mailto:email@example.com"} className={"nav-link align-items-start fw-normal px-0 py-1"}>
                      <i className={"bx bx-envelope fs-5 text-primary me-2"}></i>
                      email@example.com
                    </a>
                  </li>
                </ul>
              </div>
              <div className={"mt-4 px-2"}>
                <h3 className={"mb-4 pb-lg-2"}>Payments accepted</h3>
                <div className={"mt-n3 ms-n3"}>
                  <a href={"#"} className={"mt-3 ms-3 d-inline-block"}>
                    <img src={"/assets/img/landing/product/payments/visa.png"} width={96} alt={"Visa"} />
                  </a>
                  <a href={"#"} className={"mt-3 ms-3 d-inline-block"}>
                    <img src={"/assets/img/landing/product/payments/mastercard.png"} width={96} alt={"Visa"} />
                  </a>
                  <a href={"#"} className={"mt-3 ms-3 d-inline-block"}>
                    <img src={"/assets/img/landing/product/payments/paypal.png"} width={96} alt={"Visa"} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={"container pt-4"}>
        <div className={"d-flex flex-sm-row flex-column align-items-center justify-content-between text-center text-md-start pt-4 border-top border-light"}>
          <p className={"nav d-block fs-sm mb-sm-0 mb-4"}>
            <span className={"text-light opacity-50"}>© All rights reserved. Made by </span>
            <a className={"nav-link d-inline-block p-0"} href={"https://createx.studio/"} target={"_blank"} rel={"noopener"}>Createx Studio</a>
          </p>
          <div className={"mt-n3 ms-n3"}>
            <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook rounded-circle mt-3 ms-3"} aria-label={"Facebook"}>
              <i className={"bx bxl-facebook"}></i>
            </a>
            <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram rounded-circle mt-3 ms-3"} aria-label={"Instagram"}>
              <i className={"bx bxl-instagram"}></i>
            </a>
            <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter rounded-circle mt-3 ms-3"} aria-label={"Twitter"}>
              <i className={"bx bxl-twitter"}></i>
            </a>
          </div>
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
