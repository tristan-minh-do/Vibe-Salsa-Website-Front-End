import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-software-dev-agency-v3.html. Original HTML was not modified. */
export default function LandingSoftwareDevAgencyV3Page(): JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null)
  useThemeEffects(rootRef)
  return (
    <div ref={rootRef}>
      <style>{"\n      .page-loading {\n        position: fixed;\n        top: 0;\n        right: 0;\n        bottom: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        -webkit-transition: all .4s .2s ease-in-out;\n        transition: all .4s .2s ease-in-out;\n        background-color: #fff;\n        opacity: 0;\n        visibility: hidden;\n        z-index: 9999;\n      }\n      [data-bs-theme=\"dark\"] .page-loading {\n        background-color: #0b0f19;\n      }\n      .page-loading.active {\n        opacity: 1;\n        visibility: visible;\n      }\n      .page-loading-inner {\n        position: absolute;\n        top: 50%;\n        left: 0;\n        width: 100%;\n        text-align: center;\n        -webkit-transform: translateY(-50%);\n        transform: translateY(-50%);\n        -webkit-transition: opacity .2s ease-in-out;\n        transition: opacity .2s ease-in-out;\n        opacity: 0;\n      }\n      .page-loading.active > .page-loading-inner {\n        opacity: 1;\n      }\n      .page-loading-inner > span {\n        display: block;\n        font-size: 1rem;\n        font-weight: normal;\n        color: #9397ad;\n      }\n      [data-bs-theme=\"dark\"] .page-loading-inner > span {\n        color: #fff;\n        opacity: .6;\n      }\n      .page-spinner {\n        display: inline-block;\n        width: 2.75rem;\n        height: 2.75rem;\n        margin-bottom: .75rem;\n        vertical-align: text-bottom;\n        border: .15em solid #b4b7c9;\n        border-right-color: transparent;\n        border-radius: 50%;\n        -webkit-animation: spinner .75s linear infinite;\n        animation: spinner .75s linear infinite;\n      }\n      [data-bs-theme=\"dark\"] .page-spinner {\n        border-color: rgba(255,255,255,.4);\n        border-right-color: transparent;\n      }\n      @-webkit-keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes spinner {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n    "}</style>
<style>{"\n\n      /* Spin animation */\n      @-webkit-keyframes hero-spin {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      @keyframes hero-spin {\n        100% {\n          -webkit-transform: rotate(360deg);\n          transform: rotate(360deg);\n        }\n      }\n      .hero-animation-spin {\n        -webkit-animation: hero-spin 35s linear infinite;\n        animation: hero-spin 35s linear infinite;\n      }\n\n      /* Fade animation */\n      @-webkit-keyframes hero-fade {\n        0%, 100% { opacity: 0 }\n        50% { opacity: 1 }\n      }\n      @keyframes hero-fade {\n        0%, 100% { opacity: 0 }\n        50% { opacity: 1 }\n      }\n      .hero-animation-fade {\n        -webkit-animation: hero-fade 4s ease-in infinite;\n        animation: hero-fade 4s ease-in infinite;\n      }\n      .hero-animation-delay-1,\n      .hero-animation-delay-2,\n      .hero-animation-delay-3 {\n        opacity: 0;\n      }\n      .hero-animation-delay-1 { animation-delay: .75s; }\n      .hero-animation-delay-2 { animation-delay: 1.5s; }\n      .hero-animation-delay-3 { animation-delay: 2s; }\n    "}</style>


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


      {/* Hero + animations */}
      <section className={"position-relative d-flex align-items-center min-vh-100 py-5 bg-dark overflow-hidden"}>
        <span className={"position-absolute top-0 start-0 d-dark-mode-block d-none w-100 h-100 bg-secondary opacity-75"}></span>
        <div className={"container position-relative mt-5 mb-lg-5 mb-md-4 mb-3 pt-3 pb-xl-3"} data-bs-theme={"dark"}>
          <div className={"row gy-5"}>
            <div className={"col-xl-5 col-lg-6"}>
              <div className={"position-relative zindex-5 text-lg-start text-center"}>
                <h1 className={"display-2 mb-4 pb-lg-3 pb-md-2"}>Top <span className={"text-primary"}>software</span> engineering company</h1>
                <p className={"mb-4 pb-lg-3 pb-md-2"}>
                  <span className={"me-2 text-light"}>We are the Top Rated agency on</span>
                  <img src={"/assets/img/landing/software-agency-3/clutch-rating.png"} width={193} alt={"Clutch rating"} className={"mt-n1"} />
                </p>
                <a href={"#"} className={"btn btn-lg btn-primary"}>Start your project</a>
              </div>
            </div>
            <div className={"col-lg-6 offset-xl-1"}>
              <div className={"position-relative ms-xl-0 ms-lg-4"}>
                <div className={"position-absolute top-50 start-50 translate-middle ratio ratio-1x1"} style={{ "width": "125%", "maxWidth": "49.75rem" }}>
                  <div className={"p-md-0 p-5"}>
                    <img src={"/assets/img/landing/software-agency-3/hero-bg.png"} alt={"Shape"} className={"hero-animation-spin p-md-0 p-5"} />
                  </div>
                </div>
                <div className={"position-relative row row-cols-sm-2 row-cols-1 gx-xl-4 gx-lg-3 gx-md-4 gx-3"}>
                  <div className={"col"}>
                    <div className={"d-sm-grid d-flex gap-xl-4 gap-lg-3 gap-md-4 gap-sm-3 gap-2"}>
                      <div className={"d-flex align-items-center justify-content-center bg-secondary rounded-3"} style={{ "minHeight": "176px", "backdropFilter": "blur(6px)" }}>
                        <div className={"p-xl-4 p-sm-3 p-2 fs-xl fw-semibold text-center"}>
                          <span className={"hero-animation-fade text-white"}>I need AI engineers</span>
                        </div>
                      </div>
                      <div className={"d-flex align-items-center justify-content-center bg-secondary rounded-3"} style={{ "minHeight": "176px", "backdropFilter": "blur(6px)" }}>
                        <div className={"p-xl-4 p-sm-3 p-2 fs-xl fw-semibold text-center"}>
                          <span className={"hero-animation-fade hero-animation-delay-2 text-white"}>We are looking for Shopify Experts</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"col mt-sm-5 mt-2 pt-sm-5"}>
                    <div className={"d-sm-grid d-flex gap-xl-4 gap-lg-3 gap-md-4 gap-sm-3 gap-2"}>
                      <div className={"d-flex align-items-center justify-content-center bg-secondary rounded-3"} style={{ "minHeight": "176px", "backdropFilter": "blur(6px)" }}>
                        <div className={"p-xl-4 p-sm-3 p-2 fs-xl fw-semibold text-center"}>
                          <span className={"hero-animation-fade hero-animation-delay-1 text-white"}>I need MVP for startup</span>
                        </div>
                      </div>
                      <div className={"d-flex align-items-center justify-content-center bg-secondary rounded-3"} style={{ "minHeight": "176px", "backdropFilter": "blur(6px)" }}>
                        <div className={"p-xl-4 p-sm-3 p-2 fs-xl fw-semibold text-center"}>
                          <span className={"hero-animation-fade hero-animation-delay-3 text-white"}>I need web development</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* About */}
      <section className={"container my-5 py-lg-5 py-md-4 py-3"}>
        <div className={"row gy-4 py-xl-3"}>
          <div className={"col-md-6"}>
            <img src={"/assets/img/landing/software-agency-1/about-img.jpg"} alt={"Image"} className={"rounded-3"} />
          </div>
          <div className={"col-lg-5 col-md-6 offset-lg-1 d-flex"}>
            <div className={"align-self-center ps-lg-0 ps-md-4"}>
              <h2 className={"h1 mb-lg-4 mb-3"}>Award-Winning Software Company</h2>
              <p className={"mb-4 pb-lg-3 fs-lg"}>Erat pharetra sed at fringilla etiam nullam platea fringilla. Gravida sodales sit mauris amet massa justo. Egestas ipsum amet tortor hendrerit amet phasellus adipiscing. Eget porta posuere pellentesque sed commodo gravida dignissim dignissim iaculis. Elementum nibh duis at in.</p>
              <div className={"d-flex align-items-center ms-sm-n4 ms-n3 mb-4 pb-lg-3"}>
                <div className={"ms-sm-4 ms-3"}>
                  <img src={"/assets/img/landing/software-agency-3/awards/clutch-light.png"} width={63} alt={"Clutch"} className={"d-dark-mode-none d-block"} />
                  <img src={"/assets/img/landing/software-agency-3/awards/clutch-dark.png"} width={63} alt={"Clutch"} className={"d-dark-mode-block d-none"} />
                </div>
                <div className={"ms-sm-4 ms-3"}>
                  <img src={"/assets/img/landing/software-agency-3/awards/forbes-light.png"} width={72} alt={"Clutch"} className={"d-dark-mode-none d-block"} />
                  <img src={"/assets/img/landing/software-agency-3/awards/forbes-dark.png"} width={72} alt={"Clutch"} className={"d-dark-mode-block d-none"} />
                </div>
                <div className={"ms-sm-4 ms-3"}>
                  <img src={"/assets/img/landing/software-agency-3/awards/awwwards-light.png"} width={37} alt={"Clutch"} className={"d-dark-mode-none d-block"} />
                  <img src={"/assets/img/landing/software-agency-3/awards/awwwards-dark.png"} width={37} alt={"Clutch"} className={"d-dark-mode-block d-none"} />
                </div>
              </div>
              <a href={"#"} className={"btn btn-lg btn-outline-primary"}>More about us</a>
            </div>
          </div>
        </div>
      </section>


      {/* Solutions */}
      <section className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>
        <h2 className={"h1 mb-lg-5 mb-4 pb-lg-0 pb-md-2 text-center"}>Сustom Software Solutions</h2>

        {/* Swiper slider */}
        <div className={"swiper mb-xl-3"} data-swiper-options={"{\n          \"spaceBetween\": 24,\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"500\": {\n              \"slidesPerView\": 2\n            },\n            \"768\": {\n              \"slidesPerView\": 3\n            },\n            \"1200\": {\n              \"slidesPerView\": 4\n            }\n          },\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto"}>
              <div className={"card h-100"}>
                <div className={"card-body my-md-5 my-4 py-xl-2 py-md-0 py-sm-2 text-center"}>
                  <img src={"/assets/img/landing/software-agency-3/icons/01.svg"} alt={"Icon"} className={"d-block mb-3 mx-auto"} />
                  <h3 className={"h5 mb-3"}>Software Development</h3>
                  <p className={"mb-0"}>Commodo senectus massa est urna mi. Mattis dis arcu aenean libero viverra gravida.</p>
                </div>
              </div>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto"}>
              <div className={"card h-100"}>
                <div className={"card-body my-md-5 my-4 py-xl-2 py-md-0 py-sm-2 text-center"}>
                  <img src={"/assets/img/landing/software-agency-3/icons/02.svg"} alt={"Icon"} className={"d-block mb-3 mx-auto"} />
                  <h3 className={"h5 mb-3"}>App Development</h3>
                  <p className={"mb-0"}>Enim vehicula integer mattis morbi risus. Hendrerit pharetra arcu quam viverra.</p>
                </div>
              </div>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto"}>
              <div className={"card h-100"}>
                <div className={"card-body my-md-5 my-4 py-xl-2 py-md-0 py-sm-2 text-center"}>
                  <img src={"/assets/img/landing/software-agency-3/icons/03.svg"} alt={"Icon"} className={"d-block mb-3 mx-auto"} />
                  <h3 className={"h5 mb-3"}>Support & Maintenance</h3>
                  <p className={"mb-0"}>Turpis ultrices lacinia ut placerat dignissim morbi. Amet lectus sed tortor in elit adipiscing magnis.</p>
                </div>
              </div>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto"}>
              <div className={"card h-100"}>
                <div className={"card-body my-md-5 my-4 py-xl-2 py-md-0 py-sm-2 text-center"}>
                  <img src={"/assets/img/landing/software-agency-3/icons/04.svg"} alt={"Icon"} className={"d-block mb-3 mx-auto"} />
                  <h3 className={"h5 mb-3"}>Software QA & Testing</h3>
                  <p className={"mb-0"}>Amet felis viverra proin feugiat. Eget metus metus lorem dolor pellentesque.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Swiper pagination */}
          <div className={"swiper-pagination position-static mt-4 pt-lg-3 pt-2"}></div>
        </div>
      </section>


      {/* Industries (Slider) */}
      <section className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>
        <h2 className={"h1 mb-4 text-center d-lg-none"}>Industries We Serve</h2>
        <div className={"row gy-md-5 gy-4 mb-xl-3"}>
          <div className={"col-xl-4 col-lg-5 d-flex flex-column order-2 order-lg-1"}>
            <h2 className={"h1 mb-4 pb-3 pt-2 d-none d-lg-block"}>Industries We Serve</h2>

            {/* Swiper slider */}
            <div className={"swiper mx-0"} data-swiper-options={"{\n              \"spaceBetween\": 24,\n              \"loop\": true,\n              \"tabs\": true,\n              \"autoHeight\": true,\n              \"navigation\": {\n                \"prevEl\": \"#prev-industry\",\n                \"nextEl\": \"#next-industry\"\n              }\n            }"}>
              <div className={"swiper-wrapper text-lg-start text-center"}>

                {/* Swiper item */}
                <div className={"swiper-slide"} data-swiper-tab={"#industry-1"}>
                  <h3 className={"h5 mb-lg-4 mb-3"}>Finance and insurance</h3>
                  <p>Risus massa fames metus lectus diam maecenas dui. Nibh morbi id purus eget tellus diam, integer blandit. Ac condimentum a nisl sagittis, interdum. Et viverra maecenas quis cras sed gravida volutpat, cursus enim. </p>
                </div>

                {/* Swiper item */}
                <div className={"swiper-slide"} data-swiper-tab={"#industry-2"}>
                  <h3 className={"h5 mb-lg-4 mb-3"}>Startup and technology</h3>
                  <p>Interdum amet lobortis viverra et sapien aliquam nunc amet. Bibendum eu pellentesque sit risus leo commodo. Nibh dictum tellus lectus in risus eget cursus vitae nisi lacinia aliquam utuismod cras pellentesque.</p>
                </div>

                {/* Swiper item */}
                <div className={"swiper-slide"} data-swiper-tab={"#industry-3"}>
                  <h3 className={"h5 mb-lg-4 mb-3"}>E-commerce</h3>
                  <p>Egestas nunc eleifend lacinia suspendisse bibendum ultrices risus. Facilisis neque eleifend diam orci id. Iaculis dignissim sed malesuada porttitor ac iaculis nullam donec sed volutpat quis vulputate sollicitudin tincidunt.</p>
                </div>
              </div>
            </div>

            {/* Swiper controls (Prev / next buttons) */}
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


      {/* Technologies */}
      <section className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>

        {/* Swiper slider */}
        <div className={"swiper mb-xl-3 text-center"} data-swiper-options={"{\n          \"spaceBetween\": 24,\n          \"autoplay\": true,\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 2\n            },\n            \"500\": {\n              \"slidesPerView\": 3\n            },\n            \"768\": {\n              \"slidesPerView\": 4\n            },\n            \"1200\": {\n              \"slidesPerView\": 6\n            }\n          },\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Swiper item */}
            <div className={"swiper-slide"}>
              <div className={"mb-3"}>
                <img src={"/assets/img/landing/software-agency-3/technologies/js-light.svg"} alt={"Logo"} className={"d-dark-mode-none d-inline-block"} />
                <img src={"/assets/img/landing/software-agency-3/technologies/js-dark.svg"} alt={"Logo"} className={"d-dark-mode-inline-block d-none"} />
              </div>
              <span className={"text-body"}>Javascript</span>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide"}>
              <div className={"mb-3"}>
                <img src={"/assets/img/landing/software-agency-3/technologies/node-light.svg"} alt={"Logo"} className={"d-dark-mode-none d-inline-block"} />
                <img src={"/assets/img/landing/software-agency-3/technologies/node-dark.svg"} alt={"Logo"} className={"d-dark-mode-inline-block d-none"} />
              </div>
              <span className={"text-body"}>Node.JS</span>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide"}>
              <div className={"mb-3"}>
                <img src={"/assets/img/landing/software-agency-3/technologies/react-light.svg"} alt={"Logo"} className={"d-dark-mode-none d-inline-block"} />
                <img src={"/assets/img/landing/software-agency-3/technologies/react-dark.svg"} alt={"Logo"} className={"d-dark-mode-inline-block d-none"} />
              </div>
              <span className={"text-body"}>React</span>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide"}>
              <div className={"mb-3"}>
                <img src={"/assets/img/landing/software-agency-3/technologies/php-light.svg"} alt={"Logo"} className={"d-dark-mode-none d-inline-block"} />
                <img src={"/assets/img/landing/software-agency-3/technologies/php-dark.svg"} alt={"Logo"} className={"d-dark-mode-inline-block d-none"} />
              </div>
              <span className={"text-body"}>PHP</span>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide"}>
              <div className={"mb-3"}>
                <img src={"/assets/img/landing/software-agency-3/technologies/angular-light.svg"} alt={"Logo"} className={"d-dark-mode-none d-inline-block"} />
                <img src={"/assets/img/landing/software-agency-3/technologies/angular-dark.svg"} alt={"Logo"} className={"d-dark-mode-inline-block d-none"} />
              </div>
              <span className={"text-body"}>Angular</span>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide"}>
              <div className={"mb-3"}>
                <img src={"/assets/img/landing/software-agency-3/technologies/python-light.svg"} alt={"Logo"} className={"d-dark-mode-none d-inline-block"} />
                <img src={"/assets/img/landing/software-agency-3/technologies/python-dark.svg"} alt={"Logo"} className={"d-dark-mode-inline-block d-none"} />
              </div>
              <span className={"text-body"}>Python</span>
            </div>
          </div>

          {/* Swiper pagination */}
          <div className={"swiper-pagination position-static mt-4 pt-lg-3 pt-2"}></div>
        </div>
      </section>


      {/* Projects */}
      <section className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>
        <h2 className={"h1 mb-lg-5 mb-4 pb-lg-0 pb-md-2 text-center"}>Explore Our Featured Projects</h2>

        {/* Project item */}
        <div className={"row gy-4 mb-4 pb-md-3 pb-2"}>
          <div className={"col-md-6 rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.5"} data-disable-parallax-down={"md"}>
            <div className={"bg-secondary rounded-3"}>
              <img src={"/assets/img/landing/software-agency-3/projects/01.png"} alt={"Project image"} />
            </div>
          </div>
          <div className={"col-xl-4 col-lg-5 col-md-6 col-sm-8 offset-lg-1 d-flex rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"md"}>
            <div className={"align-self-center ps-lg-0 ps-md-4"}>
              <h4 className={"mb-lg-4 mb-3 fs-base fw-normal text-body"}>Mobile App</h4>
              <h3 className={"h2 mb-lg-4 mb-3"}>Task management app</h3>
              <p className={"mb-lg-4 mb-3"}>Odio mus adipiscing nunc sed viverra massa aliquam sit vestibulum maecenas arcu adipiscing tincidunt at velit pharetra varius sit.</p>
              <ul className={"mb-lg-4 mb-3 fs-sm text-muted list-inline"} style={{ "maxWidth": "19.125rem" }}>
                <li className={"list-inline-item me-1"}>
                  Product Strategy
                  <span className={"ms-1"}>/</span>
                </li>
                <li className={"list-inline-item me-1"}>
                  Front end Development
                  <span className={"ms-1"}>/</span>
                </li>
                <li className={"list-inline-item me-1"}>
                  Systems Design
                  <span className={"ms-1"}>/</span>
                </li>
                <li className={"list-inline-item me-1"}>
                  Web Development
                </li>
              </ul>
              <a href={"#"} className={"btn btn-lg btn-outline-primary"}>Read More</a>
            </div>
          </div>
        </div>

        {/* Project item */}
        <div className={"row gy-4 mb-4 pb-md-3 pb-2"}>
          <div className={"col-md-6 rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.5"} data-disable-parallax-down={"md"}>
            <div className={"bg-secondary rounded-3"}>
              <img src={"/assets/img/landing/software-agency-3/projects/02.png"} alt={"Project image"} />
            </div>
          </div>
          <div className={"col-xl-4 col-lg-5 col-md-6 col-sm-8 offset-lg-1 d-flex rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"md"}>
            <div className={"align-self-center ps-lg-0 ps-md-4"}>
              <h4 className={"mb-lg-4 mb-3 fs-base fw-normal text-body"}>Landing Page</h4>
              <h3 className={"h2 mb-lg-4 mb-3"}>Landing page for electric scooters</h3>
              <p className={"mb-lg-4 mb-3"}>Vitae non luctus rhoncus ipsum feugiat luctus ornare. Pretium nulla sed quis duis tristique orci. Odio in pellentesque urna sit facilisi convallis vel tempus.</p>
              <ul className={"mb-lg-4 mb-3 fs-sm text-muted list-inline"} style={{ "maxWidth": "19.125rem" }}>
                <li className={"list-inline-item me-1"}>
                  Product Strategy
                  <span className={"ms-1"}>/</span>
                </li>
                <li className={"list-inline-item me-1"}>
                  Front end Development
                  <span className={"ms-1"}>/</span>
                </li>
                <li className={"list-inline-item me-1"}>
                  Systems Design
                  <span className={"ms-1"}>/</span>
                </li>
                <li className={"list-inline-item me-1"}>
                  Web Development
                </li>
              </ul>
              <a href={"#"} className={"btn btn-lg btn-outline-primary"}>Read More</a>
            </div>
          </div>
        </div>

        {/* Project item */}
        <div className={"row gy-4 mb-xl-3"}>
          <div className={"col-md-6 rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.5"} data-disable-parallax-down={"md"}>
            <div className={"bg-secondary rounded-3"}>
              <img src={"/assets/img/landing/software-agency-3/projects/03.png"} alt={"Project image"} />
            </div>
          </div>
          <div className={"col-xl-4 col-lg-5 col-md-6 col-sm-8 offset-lg-1 d-flex rellax"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"md"}>
            <div className={"align-self-center ps-lg-0 ps-md-4"}>
              <h4 className={"mb-lg-4 mb-3 fs-base fw-normal text-body"}>Web App</h4>
              <h3 className={"h2 mb-lg-4 mb-3"}>Сrypto market dashboard</h3>
              <p className={"mb-lg-4 mb-3"}>Donec donec ultricies feugiat imperdiet enim cras eget enim elementum eget ultrices praesent pretium morbi.</p>
              <ul className={"mb-lg-4 mb-3 fs-sm text-muted list-inline"} style={{ "maxWidth": "19.125rem" }}>
                <li className={"list-inline-item me-1"}>
                  Front end Development
                  <span className={"ms-1"}>/</span>
                </li>
                <li className={"list-inline-item me-1"}>
                  Systems Design
                  <span className={"ms-1"}>/</span>
                </li>
                <li className={"list-inline-item me-1"}>
                  Web Development
                </li>
              </ul>
              <a href={"#"} className={"btn btn-lg btn-outline-primary"}>Read More</a>
            </div>
          </div>
        </div>
      </section>


      {/* Benefits */}
      <section className={"container mb-lg-5 mb-4 pb-3"}>
        <h2 className={"h1 mb-lg-5 mb-4 pb-lg-0 pb-md-2 text-center"}>Our benefits</h2>

        {/* Swiper slider */}
        <div className={"swiper mb-xl-3 text-sm-start text-center"} data-swiper-options={"{\n          \"spaceBetween\": 24,\n          \"autoplay\": true,\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"500\": {\n              \"slidesPerView\": 2\n            },\n            \"768\": {\n              \"slidesPerView\": 3\n            },\n            \"1200\": {\n              \"slidesPerView\": 4\n            }\n          },\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Swiper item */}
            <div className={"swiper-slide"}>
              <div className={"mx-sm-0 mx-auto"} style={{ "maxWidth": "19.125rem" }}>
                <h4 className={"h5 mb-3"}>Prototype in 24 hrs</h4>
                <p className={"mb-0"}>Commodo senectus massa est urna mi. Mattis dis arcu aenean libero viverra gravida id. Imperdiet elit integer elit.</p>
              </div>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide"}>
              <div className={"mx-sm-0 mx-auto"} style={{ "maxWidth": "19.125rem" }}>
                <h4 className={"h5 mb-3"}>MVP within two weeks</h4>
                <p className={"mb-0"}>Purus netus eget facilisis morbi pellentesque. Fermentum mi sit a mi ebentot pellentesque.</p>
              </div>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide"}>
              <div className={"mx-sm-0 mx-auto"} style={{ "maxWidth": "19.125rem" }}>
                <h4 className={"h5 mb-3"}>Kickstart development</h4>
                <p className={"mb-0"}>Purus netus eget facilisis morbi pellentesque. Fermentum mi sit a mi ebentot pellentesque.</p>
              </div>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide"}>
              <div className={"mx-sm-0 mx-auto"} style={{ "maxWidth": "19.125rem" }}>
                <h4 className={"h5 mb-3"}>24/7 Tech support</h4>
                <p className={"mb-0"}>Commodo senectus massa est urna mi. Mattis dis arcu aenean libero viverra gravida id. Imperdiet elit integer elit.</p>
              </div>
            </div>
          </div>

          {/* Swiper pagination */}
          <div className={"swiper-pagination position-static mt-4 pt-lg-3 pt-2"}></div>
        </div>
      </section>


      {/* Brands (carousel on screens < 1100px) */}
      <section className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>
        <div className={"swiper mx-n2"} data-swiper-options={"{\n          \"spaceBetween\": 8,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 2\n            },\n            \"768\": {\n              \"slidesPerView\": 3\n            },\n            \"1200\": {\n              \"slidesPerView\": 4\n            }\n          }\n        }"}>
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
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-2 mt-4"}></div>
        </div>
      </section>


      {/* Blog */}
      <section className={"container mb-5 pb-lg-5 pb-md-4 pb-3"}>

        {/* Swiper slider */}
        <div className={"swiper mb-xl-3 text-sm-start text-center"} data-swiper-options={"{\n          \"spaceBetween\": 24,\n          \"autoplay\": true,\n          \"breakpoints\": {\n            \"0\": {\n              \"slidesPerView\": 1\n            },\n            \"500\": {\n              \"slidesPerView\": 2\n            },\n            \"768\": {\n              \"slidesPerView\": 3\n            }\n          },\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto"}>
              <article className={"card h-100 border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                  <img src={"/assets/img/blog/05.jpg"} className={"rounded-3"} alt={"Image"} />
                </div>
                <div className={"card-body pb-0 px-0"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Business</a>
                    <span className={"fs-sm text-muted"}>12 hours ago</span>
                  </div>
                  <h3 className={"h5 mb-0 fw-semibold"}>
                    <a href={"#"}>How to check the website before releasing?</a>
                  </h3>
                </div>
              </article>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto"}>
              <article className={"card h-100 border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                  <img src={"/assets/img/blog/07.jpg"} className={"rounded-3"} alt={"Image"} />
                </div>
                <div className={"card-body pb-0 px-0"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Digital</a>
                    <span className={"fs-sm text-muted"}>11 hours ago</span>
                  </div>
                  <h3 className={"h5 mb-0 fw-semibold"}>
                    <a href={"#"}>Inclusive Marketing: Why and How Does it Work?</a>
                  </h3>
                </div>
              </article>
            </div>

            {/* Swiper item */}
            <div className={"swiper-slide h-auto"}>
              <article className={"card h-100 border-0 bg-transparent"}>
                <div className={"position-relative"}>
                  <a href={"#"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                  <img src={"/assets/img/blog/08.jpg"} className={"rounded-3"} alt={"Image"} />
                </div>
                <div className={"card-body pb-0 px-0"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Development</a>
                    <span className={"fs-sm text-muted"}>10 hours ago</span>
                  </div>
                  <h3 className={"h5 mb-0 fw-semibold"}>
                    <a href={"#"}>Your Guide to Optimising A JavaScript-enabled Website</a>
                  </h3>
                </div>
              </article>
            </div>
          </div>

          {/* Swiper pagination */}
          <div className={"swiper-pagination position-static mt-4 pt-lg-3 pt-2"}></div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer position-relative bg-dark pt-5 pb-4 pb-lg-5"}>
      <span className={"position-absolute top-0 start-0 d-dark-mode-block d-none w-100 h-100 bg-secondary opacity-75"}></span>
      <div className={"position-relative container pt-lg-4"} data-bs-theme={"dark"}>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Services</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Our Clients</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Testimonials</a></li>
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
