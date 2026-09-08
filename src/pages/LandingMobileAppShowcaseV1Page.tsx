import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-mobile-app-showcase-v1.html. Original HTML was not modified. */
export default function LandingMobileAppShowcaseV1Page(): JSX.Element {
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
      <section className={"overflow-hidden pt-5"} style={{ "background": "radial-gradient(116.18% 118% at 50% 100%, rgba(99, 102, 241, 0.1) 0%, rgba(218, 70, 239, 0.05) 41.83%, rgba(241, 244, 253, 0.07) 82.52%)" }}>
        <div className={"container pt-3 pt-sm-4 pt-xl-5"}>
          <div className={"row pt-md-2 pt-lg-5"}>
            <div className={"col-md-5 d-flex flex-column mt-md-4 pt-5 pb-3 pb-sm-4 py-md-5"}>
              <h1 className={"display-4 text-center text-md-start mb-4"}>Manage All Your Money in One App</h1>
              <p className={"fs-lg text-center text-md-start pb-2 pb-md-3 mb-4 mb-lg-5"}>We offer you a new generation of the mobile banking.<br />Save, spend & manage money in your pocket.</p>
              <div className={"d-flex flex-column flex-sm-row justify-content-center justify-content-md-start"}>
                <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 me-sm-3 me-lg-4 mb-3"}>
                  <img src={"/assets/img/market/appstore-light.svg"} className={"light-mode-img"} width={124} alt={"App Store"} />
                  <img src={"/assets/img/market/appstore-dark.svg"} className={"dark-mode-img"} width={124} alt={"App Store"} />
                </a>
                <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 mb-3"}>
                  <img src={"/assets/img/market/googleplay-light.svg"} className={"light-mode-img"} width={139} alt={"Google Play"} />
                  <img src={"/assets/img/market/googleplay-dark.svg"} className={"dark-mode-img"} width={139} alt={"Google Play"} />
                </a>
              </div>
              <div className={"position-relative d-inline-flex align-items-center justify-content-center justify-content-md-start mt-auto pt-3 pt-md-4 pb-xl-2"}>
                <a href={"#features"} className={"btn btn-icon btn-light bg-white stretched-link rounded-circle me-3"} data-scroll={""} data-scroll-offset={"120"} aria-label={"Scroll for more"}>
                  <i className={"bx bx-chevron-down"}></i>
                </a>
                <span className={"fs-sm"}>Discover more</span>
              </div>     
            </div>
            <div className={"col-md-7 align-self-end"}>
              <div className={"position-relative overflow-hidden mt-4 pb-3 pt-4 mx-auto me-md-0"} style={{ "maxWidth": "632px" }}>
                <div className={"ratio ratio-1x1"}></div>
                <img src={"/assets/img/landing/app-showcase-1/hero-phone-1.png"} className={"rellax position-absolute top-0 start-0 zindex-2"} data-rellax-speed={"1.6"} data-disable-parallax-down={"md"} alt={"Phone"} />
                <img src={"/assets/img/landing/app-showcase-1/hero-phone-2.png"} className={"rellax position-absolute top-0 start-0"} data-rellax-speed={"2.8"} data-disable-parallax-down={"md"} alt={"Phone"} />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Brands (carousel on screens < 1100px) */}
      <section className={"container py-5 mt-md-2 mt-lg-4"}>
        <div className={"swiper pt-2 mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 2,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 3,\n              \"spaceBetween\": 8\n            },\n            \"650\": {\n              \"slidesPerView\": 4,\n              \"spaceBetween\": 8\n            },\n            \"900\": {\n              \"slidesPerView\": 5,\n              \"spaceBetween\": 8\n            },\n            \"1100\": {\n              \"slidesPerView\": 6,\n              \"spaceBetween\": 8\n            }\n          }\n        }"}>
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


      {/* Features */}
      <section id={"features"} className={"container pt-lg-2 pt-xl-3 pb-3 pb-xl-5 mt-n2 mt-sm-0 mb-2 mb-md-4 mb-lg-5"}>
        <div className={"row pb-xl-3"}>

          {/* Parallax gfx */}
          <div className={"col-lg-5 d-none d-lg-block"}>
            <div className={"position-relative"} style={{ "maxWidth": "348px" }}>
              <img src={"/assets/img/landing/app-showcase-1/features/phone.png"} alt={"Phone"} />
              <div className={"rellax position-absolute top-0"} data-rellax-vertical-scroll-axis={"x"} data-rellax-horizontal-speed={"0.75"} data-disable-parallax-down={"lg"} style={{ "maxWidth": "348px", "right": "-2.75rem" }}>
                <img src={"/assets/img/landing/app-showcase-1/features/card.png"} alt={"Card"} />
              </div>
            </div>
          </div>

          {/* Feature list */}
          <div className={"col-lg-7"}>
            <h2 className={"h1 text-center text-md-start mb-4"}>App Features</h2>
            <p className={"fs-lg text-muted text-center text-md-start mb-4 mb-xl-5"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin volutpat mollis egestas. Nam luctus facilisis ultrices. Pellentesque volutpat ligula est. Mattis fermentum, at nec lacus.</p>
            <div className={"row row-cols-1 row-cols-sm-2 pt-2 pt-sm-3 pt-xl-2"}>

              {/* Item */}
              <div className={"col pb-2 pb-xl-0 mb-4 mb-xl-5"}>
                <div className={"d-flex align-items-start pe-xl-3"}>
                  <div className={"d-table bg-secondary rounded-3 flex-shrink-0 p-3 mb-3"}>
                    <img src={"/assets/img/landing/app-showcase-1/features/payments.svg"} alt={"Icon"} />
                  </div>
                  <div className={"ps-4 ps-sm-3 ps-md-4"}>
                    <h3 className={"h5 pb-1 mb-2"}>Easy Payments</h3>
                    <p className={"mb-0"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo.</p>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"col pb-2 pb-xl-0 mb-4 mb-xl-5"}>
                <div className={"d-flex align-items-start ps-xl-3"}>
                  <div className={"d-table bg-secondary rounded-3 flex-shrink-0 p-3 mb-3"}>
                    <img src={"/assets/img/landing/app-showcase-1/features/security.svg"} alt={"Icon"} />
                  </div>
                  <div className={"ps-4 ps-sm-3 ps-md-4"}>
                    <h3 className={"h5 pb-1 mb-2"}>Data Security</h3>
                    <p className={"mb-0"}>Augue pulvinar justo, fermentum fames aliquam accumsan vestibulum non.</p>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"col pb-2 pb-xl-0 mb-4 mb-xl-5"}>
                <div className={"d-flex align-items-start pe-xl-3"}>
                  <div className={"d-table bg-secondary rounded-3 flex-shrink-0 p-3 mb-3"}>
                    <img src={"/assets/img/landing/app-showcase-1/features/statistics.svg"} alt={"Icon"} />
                  </div>
                  <div className={"ps-4 ps-sm-3 ps-md-4"}>
                    <h3 className={"h5 pb-1 mb-2"}>Cost Statistics</h3>
                    <p className={"mb-0"}>Mattis urna ultricies non amet, purus in auctor non. Odio vulputate ac nibh.</p>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"col pb-2 pb-xl-0 mb-4 mb-xl-5"}>
                <div className={"d-flex align-items-start ps-xl-3"}>
                  <div className={"d-table bg-secondary rounded-3 flex-shrink-0 p-3 mb-3"}>
                    <img src={"/assets/img/landing/app-showcase-1/features/support.svg"} alt={"Icon"} />
                  </div>
                  <div className={"ps-4 ps-sm-3 ps-md-4"}>
                    <h3 className={"h5 pb-1 mb-2"}>Support 24/7</h3>
                    <p className={"mb-0"}>A elementum, imperdiet enim, pretium etiam facilisi in aenean quam mauris.</p>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"col pb-2 pb-xl-0 mb-4 mb-xl-5"}>
                <div className={"d-flex align-items-start pe-xl-3"}>
                  <div className={"d-table bg-secondary rounded-3 flex-shrink-0 p-3 mb-3"}>
                    <img src={"/assets/img/landing/app-showcase-1/features/cashback.svg"} alt={"Icon"} />
                  </div>
                  <div className={"ps-4 ps-sm-3 ps-md-4"}>
                    <h3 className={"h5 pb-1 mb-2"}>Regular Cashback</h3>
                    <p className={"mb-0"}>Sit facilisis dolor arcu, fermentum vestibulum arcu elementum imperdiet eleifend.</p>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"col pb-2 pb-xl-0 mb-4 mb-xl-5"}>
                <div className={"d-flex align-items-start ps-xl-3"}>
                  <div className={"d-table bg-secondary rounded-3 flex-shrink-0 p-3 mb-3"}>
                    <img src={"/assets/img/landing/app-showcase-1/features/happy.svg"} alt={"Icon"} />
                  </div>
                  <div className={"ps-4 ps-sm-3 ps-md-4"}>
                    <h3 className={"h5 pb-1 mb-2"}>Top Standards</h3>
                    <p className={"mb-0"}>Faucibus cursus maecenas lorem cursus nibh. Sociis sit risus id. Sit facilisis dolor arcu.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* How it works (Slider) */}
      <section className={"position-relative bg-secondary py-5"}>
        <div className={"container mt-3 pt-md-2 pt-lg-4 pb-2 pb-md-4 pb-lg-5"}>
          <h2 className={"h1 text-center pb-2 pb-md-0 mb-4 mb-md-5"}>How Does It Work?</h2>
          <div className={"position-relative mx-5"}>

            {/* Slider prev/next buttons */}
            <button type={"button"} id={"prev-screen"} className={"btn btn-prev btn-icon position-absolute top-50 start-0 ms-n5 translate-middle-y"} aria-label={"Previous"}>
              <i className={"bx bx-chevron-left"}></i>
            </button>
            <button type={"button"} id={"next-screen"} className={"btn btn-next btn-icon position-absolute top-50 end-0 me-n5 translate-middle-y"} aria-label={"Next"}>
              <i className={"bx bx-chevron-right"}></i>
            </button>

            {/* Phone frame */}
            <div className={"position-absolute top-0 start-50 translate-middle-x h-100 w-100 w-md-33 zindex-5"}>
              <div className={"d-flex bg-repeat-0 bg-size-cover w-100 h-100 mx-auto"} style={{ "maxWidth": "328px", "backgroundImage": "url(/assets/img/landing/app-showcase-1/screens/phone-frame.png)" }}></div>
            </div>

            {/* Phone screen */}
            <div className={"position-absolute top-0 start-50 translate-middle-x h-100 w-100 w-md-33"}>
              <div className={"d-flex bg-repeat-0 bg-size-cover w-100 h-100 mx-auto"} style={{ "maxWidth": "328px", "backgroundImage": "url(/assets/img/landing/app-showcase-1/screens/phone-screen.png)" }}></div>
            </div>

            {/* Swiper slider */}
            <div className={"swiper mobile-app-slider"} data-swiper-options={"{\n              \"slidesPerView\": 1,\n              \"centeredSlides\": true,\n              \"loop\": true,\n              \"tabs\": true,\n              \"pagination\": {\n                \"el\": \"#swiper-progress\",\n                \"type\": \"progressbar\"\n              },\n              \"navigation\": {\n                \"prevEl\": \"#prev-screen\",\n                \"nextEl\": \"#next-screen\"\n              },\n              \"breakpoints\": {\n                \"768\": { \"slidesPerView\": 3 }\n              }\n            }"}>
              <div className={"swiper-wrapper"}>

                {/* Item */}
                <div className={"swiper-slide"} data-swiper-tab={"#text-1"}>
                  <img src={"/assets/img/landing/app-showcase-1/screens/01.png"} className={"d-block mx-auto"} width={328} alt={"Screen"} />
                </div>

                {/* Item */}
                <div className={"swiper-slide"} data-swiper-tab={"#text-2"}>
                  <img src={"/assets/img/landing/app-showcase-1/screens/02.png"} className={"d-block mx-auto"} width={328} alt={"Screen"} />
                </div>

                {/* Item */}
                <div className={"swiper-slide"} data-swiper-tab={"#text-3"}>
                  <img src={"/assets/img/landing/app-showcase-1/screens/03.png"} className={"d-block mx-auto"} width={328} alt={"Screen"} />
                </div>

                {/* Item */}
                <div className={"swiper-slide"} data-swiper-tab={"#text-4"}>
                  <img src={"/assets/img/landing/app-showcase-1/screens/04.png"} className={"d-block mx-auto"} width={328} alt={"Screen"} />
                </div>

              </div>
            </div>
          </div>

          {/* Swiper tabs (Description text) */}
          <div className={"row justify-content-center pt-4 mt-2 mt-md-3"}>
            <div className={"swiper-tabs col-xl-6 col-lg-7 col-md-8 text-center"}>

              {/* Text 1 */}
              <div id={"text-1"} className={"swiper-tab active"}>
                <h3 className={"h4 pb-1 mb-2"}>Step 1. Advanced budget management</h3>
                <p className={"mb-0"}>Consequat ut cras nisl, enim purus in facilisi. Ipsum amet, lectus malesuada risus sollicitudin accumsan. Id sem elit vel vel lectus risus senectus.</p>
              </div>

              {/* Text 2 */}
              <div id={"text-2"} className={"swiper-tab"}>
                <h3 className={"h4 pb-1 mb-2"}>Step 2. Latest transaction history</h3>
                <p className={"mb-0"}>Enim, et amet praesent pharetra. Mi non ante hendrerit amet sed. Arcu sociis tristique quisque hac in consectetur condimentum.</p>
              </div>

              {/* Text 3 */}
              <div id={"text-3"} className={"swiper-tab"}>
                <h3 className={"h4 pb-1 mb-2"}>Step 3. Transfers to people from your contact list</h3>
                <p className={"mb-0"}>Proin volutpat mollis egestas. Nam luctus facilisis ultrices. Pellentesque volutpat ligula est. Mattis fermentum, at nec lacus.</p>
              </div>

              {/* Text 4 */}
              <div id={"text-4"} className={"swiper-tab"}>
                <h3 className={"h4 pb-1 mb-2"}>Step 4. Card-to-card transfers</h3>
                <p className={"mb-0"}>A sed lorem felis, pulvinar pharetra. At tempus, vel sed faucibus amet sit elementum sed erat. Id nunc blandit pharetra facilisis.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Slider progress */}
        <div id={"swiper-progress"} className={"swiper-pagination bottom-0"} style={{ "top": "auto" }}></div>
      </section>


      {/* Fetures */}
      <section className={"container pt-5 pb-2 pb-md-3 py-lg-5"}>
        <div className={"row align-items-center my-3 py-md-3 py-lg-5"}>
          <div className={"col-md-6 col-xl-5 offset-lg-1 offset-xl-2 order-md-2 mb-2 mb-md-0 pb-4 pb-md-0"}>
            <div className={"position-relative mx-auto mx-md-0"} style={{ "maxWidth": "469px" }}>
              <img src={"/assets/img/landing/app-showcase-1/features/screen01.png"} className={"rellax d-block"} alt={"Screen"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"md"} />
              <div className={"rellax position-absolute top-0 end-0 w-100 h-100"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.75"} data-disable-parallax-down={"md"}>
                <img src={"/assets/img/landing/app-showcase-1/features/screen02.png"} alt={"Screen"} />
              </div>
            </div>
          </div>
          <div className={"col-md-6 col-lg-5 col-xl-4 offset-xl-1 order-md-1 pb-md-4"}>
            <h2 className={"pb-3"}>Make your money transfer simple and clear</h2>
            <ul className={"list-unstyled pb-3 mb-3"}>
              <li className={"d-flex align-items-center mb-2"}>
                <i className={"bx bx-check-circle fs-xl text-primary me-2"}></i>
                Banking transactions are free for you
              </li>
              <li className={"d-flex align-items-center mb-2"}>
                <i className={"bx bx-check-circle fs-xl text-primary me-2"}></i>
                No monthly cash commission
              </li>
              <li className={"d-flex align-items-center mb-2"}>
                <i className={"bx bx-check-circle fs-xl text-primary me-2"}></i>
                Manage payments and transactions online
              </li>
            </ul>
            <a href={"#"} className={"btn btn-primary"}>
              Learn more
              <i className={"bx bx-right-arrow-alt fs-xl ms-2 me-n1"}></i>
            </a>
          </div>
        </div>
        <div className={"row align-items-center mt-2 mt-md-0 pt-5 pt-md-4 pt-lg-0 pb-md-3 pb-lg-5"}>
          <div className={"col-md-6 col-lg-5 offset-xl-1 mb-2 mb-md-0 pb-4 pb-md-0"}>
            <div className={"position-relative mx-auto mx-md-0"} style={{ "maxWidth": "462px" }}>
              <img src={"/assets/img/landing/app-showcase-1/features/screen03.png"} className={"rellax d-block"} alt={"Screen"} data-rellax-percentage={"0.5"} data-rellax-speed={"-0.5"} data-disable-parallax-down={"md"} />
              <div className={"rellax position-absolute top-0 end-0 w-100 h-100 me-md-n3"} data-rellax-percentage={"0.5"} data-rellax-speed={"0.75"} data-disable-parallax-down={"md"}>
                <img src={"/assets/img/landing/app-showcase-1/features/screen04.png"} alt={"Screen"} />
              </div>
            </div>
          </div>
          <div className={"col-md-6 col-xl-5 offset-lg-1"}>
            <h2 className={"pb-3"}>Receive payment from international bank details</h2>
            <div className={"row row-cols-1 row-cols-sm-2 text-start pb-3"}>
              <div className={"col pb-4"}>
                <div className={"d-table bg-secondary rounded-3 flex-shrink-0 p-3 mb-3"}>
                  <img src={"/assets/img/landing/app-showcase-1/features/payments.svg"} alt={"Easy Payments"} />
                </div>
                <p className={"mb-0"}>Manage your payments online. Mollis congue egestas egestas fermentum fames.</p>
              </div>
              <div className={"col pb-4"}>
                <div className={"d-table bg-secondary rounded-3 flex-shrink-0 p-3 mb-3"}>
                  <img src={"/assets/img/landing/app-showcase-1/features/cashback.svg"} alt={"Regular Cashback"} />
                </div>
                <p className={"mb-0"}>A elementur and imperdiet enim, pretium etiam facilisi aenean quam mauris.</p>
              </div>
            </div>
            <a href={"#"} className={"btn btn-primary"}>
              Learn more
              <i className={"bx bx-right-arrow-alt fs-xl ms-2 me-n1"}></i>
            </a>
          </div>
        </div>
        {/* Extra spacing for dark mode only */}
        <div className={"pt-5 d-none d-dark-mode-block"}></div>
      </section>


      {/* Testimonials */}
      <section className={"py-5 mb-md-2"} style={{ "background": "radial-gradient(116.18% 118% at 50% 100%, rgba(99, 102, 241, 0.1) 0%, rgba(218, 70, 239, 0.05) 41.83%, rgba(241, 244, 253, 0.07) 82.52%)" }}>
        <div className={"container py-lg-4"}>
          <div className={"row py-md-3"}>
            <div className={"col-xl-3 col-lg-4 pt-2"}>
              <h2 className={"h1 text-center text-lg-start pb-2"}>Clients are Loving Our App</h2>
              
              {/* Slider prev/next buttons */}
              <div className={"d-flex justify-content-center justify-content-lg-start pt-lg-5"}>
                <button type={"button"} id={"prev-review"} className={"btn btn-prev btn-icon btn-sm me-3"} aria-label={"Previous"}>
                  <i className={"bx bx-chevron-left"}></i>
                </button>
                <button type={"button"} id={"next-review"} className={"btn btn-next btn-icon btn-sm"} aria-label={"Next"}>
                  <i className={"bx bx-chevron-right"}></i>
                </button>
              </div>
            </div>
            <div className={"col-lg-8 offset-xl-1 pt-4 mt-2 mt-md-3 mt-lg-0 pt-lg-0"}>
              <div className={"px-2 px-sm-0"}>
                <div className={"swiper mx-n2"} data-swiper-options={"{\n                  \"slidesPerView\": 1,\n                  \"spaceBetween\": 8,\n                  \"navigation\": {\n                    \"prevEl\": \"#prev-review\",\n                    \"nextEl\": \"#next-review\"\n                  },\n                  \"loop\": true,\n                  \"breakpoints\": {\n                    \"600\": { \"slidesPerView\": 2 }\n                  }\n                }"}>
                  <div className={"swiper-wrapper"}>
      
                    {/* Item */}
                    <div className={"swiper-slide h-auto pt-4 pb-3 px-2"}>
                      <div className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-4 mb-0"}>
                            <div className={"text-nowrap pt-1 mb-3"}>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bx-star text-muted opacity-75"}></i>
                              <i className={"bx bx-star text-muted opacity-75"}></i>
                            </div>
                            <p className={"fs-lg mb-0"}>Sit pretium aliquam tempor, orci dolor sed maecenas rutrum sagittis. Laoreet posuere rhoncus, egestas lacus, egestas justo aliquam vel. Nisi vitae lectus hac hendrerit. Montes justo turpis sit amet.</p>
                          </blockquote>
                          <div className={"card-footer d-flex align-items-center border-0 pt-0"}>
                            <img src={"/assets/img/avatar/42.png"} width={48} className={"rounded-circle ms-n1"} alt={"Fannie Summers"} />
                            <div className={"ps-2 ms-1"}>
                              <h6 className={"fs-base fw-semibold mb-0"}>Fannie Summers</h6>
                              <span className={"fs-sm text-muted"}>Designer</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
      
                    {/* Item */}
                    <div className={"swiper-slide h-auto pb-3 px-2 pt-4"}>
                      <div className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-4 mb-0"}>
                            <div className={"text-nowrap pt-1 mb-3"}>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                            </div>
                            <p className={"fs-lg mb-0"}>Nunc senectus leo vel venenatis accumsan vestibulum sollicitudin amet porttitor. Nisl bibendum nulla tincidunt eu enim ornare dictumst sit amet. Dictum pretium dolor tincidunt egestas eget nunc.</p>
                          </blockquote>
                          <div className={"card-footer d-flex align-items-center border-0 pt-0"}>
                            <img src={"/assets/img/avatar/43.png"} width={48} className={"rounded-circle ms-n1"} alt={"Robert Fox"} />
                            <div className={"ps-2 ms-1"}>
                              <h6 className={"fs-base fw-semibold mb-0"}>Robert Fox</h6>
                              <span className={"fs-sm text-muted"}>QA Engineer</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
      
                    {/* Item */}
                    <div className={"swiper-slide h-auto pb-3 px-2 pt-4"}>
                      <div className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-4 mb-0"}>
                            <div className={"text-nowrap pt-1 mb-3"}>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bx-star text-muted opacity-75"}></i>
                            </div>
                            <p className={"fs-lg mb-0"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris ipsum odio, bibendum ornare mi at, efficitur urna. Sit pretium aliquam tempor, orci dolor sed maecenas.</p>
                          </blockquote>
                          <div className={"card-footer d-flex align-items-center border-0 pt-0"}>
                            <img src={"/assets/img/avatar/44.png"} width={48} className={"rounded-circle ms-n1"} alt={"Annette Black"} />
                            <div className={"ps-2 ms-1"}>
                              <h6 className={"fs-base fw-semibold mb-0"}>Annette Black</h6>
                              <span className={"fs-sm text-muted"}>Project Manager</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
      
                    {/* Item */}
                    <div className={"swiper-slide h-auto pb-3 px-2 pt-4"}>
                      <div className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                        <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                          <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                            <i className={"bx bxs-quote-left"}></i>
                          </span>
                          <blockquote className={"card-body pb-4 mb-0"}>
                            <div className={"text-nowrap pt-1 mb-3"}>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                              <i className={"bx bxs-star text-warning"}></i>
                            </div>
                            <p className={"fs-lg mb-0"}>Etiam augue ante, imperdiet et nunc sed, bibendum faucibus est. Suspendisse egestas facilisis erat eu eleifend. Pellentesque finibus congue egestas egestas suspendisse blandit justo.</p>
                          </blockquote>
                          <div className={"card-footer d-flex align-items-center border-0 pt-0"}>
                            <img src={"/assets/img/avatar/45.png"} width={48} className={"rounded-circle ms-n1"} alt={"Jerome Bell"} />
                            <div className={"ps-2 ms-1"}>
                              <h6 className={"fs-base fw-semibold mb-0"}>Jerome Bell</h6>
                              <span className={"fs-sm text-muted"}>Developer</span>
                            </div>
                          </div>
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


      {/* FAQ */}
      <section className={"container py-5 mb-lg-2"}>
        <div className={"row py-2 py-md-4 py-lg-5"}>
          <div className={"col-xl-4 col-md-5 text-center text-md-start pt-md-2 pb-2 pb-md-0 mb-4 mb-md-0"}>
            <h2 className={"pb-3 mb-1 mb-lg-3"}>Any questions? <br className={"d-none d-md-inline"} />Check out the FAQs</h2>
            <p className={"fs-lg pb-3 mb-2 mb-lg-3"}>Still have unanswered questions and need to get in touch?</p>
            <div className={"row row-cols-1 row-cols-sm-2 g-3 g-sm-4"}>
              <div className={"col"}>
                <div className={"card card-hover"}>
                  <div className={"card-body pb-3"}>
                    <i className={"bx bxs-phone-call d-block fs-2 text-primary mb-2 py-1"}></i>
                    <p className={"fs-sm mb-2"}>Still have  questions?</p>
                    <a href={"#"} className={"btn btn-link stretched-link px-0"}>
                      Call us
                      <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"col"}>
                <div className={"card card-hover"}>
                  <div className={"card-body pb-3"}>
                    <i className={"bx bx-message-rounded-dots d-block fs-2 text-success mb-2 py-1"}></i>
                    <p className={"fs-sm mb-2"}>Still have  questions?</p>
                    <a href={"#"} className={"btn btn-link text-success stretched-link px-0"}>
                      Chat with us
                      <i className={"bx bx-right-arrow-alt fs-xl ms-2"}></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={"col-md-7 offset-xl-1"}>
            <div className={"accordion"} id={"faq"}>
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h2 className={"accordion-header"} id={"q1-heading"}>
                  <button className={"accordion-button shadow-none rounded-3"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q1"} aria-expanded={"true"} aria-controls={"q1"}>
                    Is any of my personal information stored in the App?
                  </button>
                </h2>
                <div id={"q1"} className={"accordion-collapse collapse show"} aria-labelledby={"q1-heading"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                    <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                  </div>
                </div>
              </div>
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h2 className={"accordion-header"} id={"q2-heading"}>
                  <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q2"} aria-expanded={"false"} aria-controls={"q2"}>
                    What formats can I download my transaction history in?
                  </button>
                </h2>
                <div id={"q2"} className={"accordion-collapse collapse"} aria-labelledby={"q2-heading"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                    <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                  </div>
                </div>
              </div>
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h2 className={"accordion-header"} id={"q3-heading"}>
                  <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q3"} aria-expanded={"false"} aria-controls={"q3"}>
                    Can I schedule future transfers?
                  </button>
                </h2>
                <div id={"q3"} className={"accordion-collapse collapse"} aria-labelledby={"q3-heading"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                    <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                  </div>
                </div>
              </div>
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h2 className={"accordion-header"} id={"q4-heading"}>
                  <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q4"} aria-expanded={"false"} aria-controls={"q4"}>
                    When can I use Banking App services?
                  </button>
                </h2>
                <div id={"q4"} className={"accordion-collapse collapse"} aria-labelledby={"q4-heading"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                    <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                  </div>
                </div>
              </div>
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h2 className={"accordion-header"} id={"q5-heading"}>
                  <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q5"} aria-expanded={"false"} aria-controls={"q5"}>
                    Can I create my own password that is easy for me to remember?
                  </button>
                </h2>
                <div id={"q5"} className={"accordion-collapse collapse"} aria-labelledby={"q5-heading"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                    <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                  </div>
                </div>
              </div>
              <div className={"accordion-item border-0 rounded-3 shadow-sm"}>
                <h2 className={"accordion-header"} id={"q6-heading"}>
                  <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q6"} aria-expanded={"false"} aria-controls={"q6"}>
                    What happens if I forget or lose my password?
                  </button>
                </h2>
                <div id={"q6"} className={"accordion-collapse collapse"} aria-labelledby={"q6-heading"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque. Nisi, enim, arcu purus gravida adipiscing euismod montes, duis egestas. Vehicula eu etiam quam tristique tincidunt suspendisse ut consequat.</p>
                    <p className={"mb-0"}>Ornare senectus fusce dignissim ut. Integer consequat in eu tortor, faucibus et lacinia posuere. Turpis sit viverra lorem suspendisse lacus aliquam auctor vulputate. Quis egestas aliquam nunc purus lacus, elit leo elit facilisi. Dignissim amet adipiscing massa integer.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Subscription CTA */}
      <section className={"container"}>
        <div className={"bg-secondary rounded-3 py-5 px-3 px-sm-4 px-lg-5 px-xl-0"}>
          <div className={"row align-items-center py-lg-4"}>
            <div className={"col-xl-5 col-md-6 offset-xl-1 mb-4 mb-md-0"}>
              <div className={"d-flex align-items-center"}>
                <img src={"/assets/img/landing/app-showcase-1/notification-icon.svg"} width={78} alt={"Bell icon"} />
                <div className={"ps-3 ms-sm-3"}>
                  <h2 className={"h4 mb-0"}>Subscribe to our newsletter to stay informed about latest updates</h2>
                </div>
              </div>
            </div>
            <div className={"col-xl-5 col-md-6"}>
              <div className={"ps-lg-5 ms-xl-2"}>
                <form className={"input-group input-group-lg needs-validation"} noValidate>
                  <input type={"email"} id={"subscr-email"} className={"form-control rounded-start ps-5"} placeholder={"Your email"} required />
                  <i className={"bx bx-envelope fs-xl text-muted position-absolute top-50 start-0 translate-middle-y ms-3 zindex-5"}></i>
                  <div className={"invalid-tooltip position-absolute top-100 start-0"}>Please provide a valid email address.</div>
                  <button type={"submit"} className={"btn btn-primary px-sm-4"}>Subscribe</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer pt-5 pb-4 pb-lg-5"}>
      <div className={"container text-center pt-lg-3"}>
        <div className={"navbar-brand justify-content-center text-dark mb-2 mb-lg-4"}>
          <img src={"/assets/img/logo.svg"} className={"me-2"} width={60} alt={"Silicon"} />
          <span className={"fs-4"}>Silicon</span>
        </div>
        <ul className={"nav justify-content-center pt-3 pb-4 pb-lg-5"}>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Home</a></li>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Features</a></li>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Overview</a></li>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Blog</a></li>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Contacts</a></li>
          <li className={"nav-item"}><a href={"#"} className={"nav-link"}>Account</a></li>
        </ul>
        <div className={"d-flex flex-column flex-sm-row justify-content-center"}>
          <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 me-sm-4 mb-3"}>
            <img src={"/assets/img/market/appstore-light.svg"} className={"light-mode-img"} width={124} alt={"App Store"} />
            <img src={"/assets/img/market/appstore-dark.svg"} className={"dark-mode-img"} width={124} alt={"App Store"} />
          </a>
          <a href={"#"} className={"btn btn-dark btn-lg px-3 py-2 mb-3"}>
            <img src={"/assets/img/market/googleplay-light.svg"} className={"light-mode-img"} width={139} alt={"Google Play"} />
            <img src={"/assets/img/market/googleplay-dark.svg"} className={"dark-mode-img"} width={139} alt={"Google Play"} />
          </a>
        </div>
        <div className={"d-flex justify-content-center pt-4 mt-lg-3"}>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook mx-2"} aria-label={"Facebook"}>
            <i className={"bx bxl-facebook"}></i>
          </a>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram mx-2"} aria-label={"Instagram"}>
            <i className={"bx bxl-instagram"}></i>
          </a>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter mx-2"} aria-label={"Twitter"}>
            <i className={"bx bxl-twitter"}></i>
          </a>
          <a href={"#"} className={"btn btn-icon btn-secondary btn-youtube mx-2"} aria-label={"YouTube"}>
            <i className={"bx bxl-youtube"}></i>
          </a>
        </div>
        <p className={"nav d-block fs-sm text-center pt-5 mt-lg-4 mb-0"}>
          <span className={"opacity-80"}>© All rights reserved. Made by </span>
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
