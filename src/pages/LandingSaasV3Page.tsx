import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-saas-v3.html. Original HTML was not modified. */
export default function LandingSaasV3Page(): JSX.Element {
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


      {/* Hero */}
      <section className={"bg-dark bg-size-cover bg-repeat-0 bg-position-center position-relative overflow-hidden py-5 mb-4"} style={{ "backgroundImage": "url(/assets/img/landing/saas-3/hero/hero-bg.jpg)" }} data-bs-theme={"dark"}>
        <div className={"container position-relative zindex-2 pt-5 pb-md-2 pb-lg-4 pb-xl-5"}>
          <div className={"row pt-3 pb-2 py-md-4"}>

            {/* Text */}
            <div className={"col-xl-5 col-md-6 pt-lg-5 text-center text-md-start mb-4 mb-md-0"}>
              <h1 className={"display-3 pb-2 pb-sm-3"}>Make Your Life Even Easier with Crypto Bank</h1>
              <p className={"text-body fs-lg d-md-none d-xl-block pb-2 pb-md-0 mb-4 mb-md-5"}>Odio venenatis a, non egestas ut ultrices ultrices quis orci ipsum eu tellus tempor sed amet mauris pellentesque ut vitae.</p>
              <div className={"d-flex justify-content-center justify-content-md-start pb-2 pt-lg-2 pt-xl-0"}>
                <a href={"#"} className={"btn btn-lg btn-primary shadow-primary me-3 me-sm-4"}>Start trial now</a>
                <a href={"#"} className={"btn btn-lg btn-outline-secondary"}>Contact us</a>
              </div>
              <div className={"d-flex align-items-center justify-content-center justify-content-md-start text-start pt-4 pt-lg-5 mt-xxl-5"}>
                <div className={"d-flex me-3"}>
                  <div className={"d-flex align-items-center justify-content-center bg-light rounded-circle"} style={{ "width": "52px", "height": "52px" }}>
                    <img src={"/assets/img/avatar/14.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                  </div>
                  <div className={"d-flex align-items-center justify-content-center bg-light rounded-circle ms-n3"} style={{ "width": "52px", "height": "52px" }}>
                    <img src={"/assets/img/avatar/08.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                  </div>
                  <div className={"d-flex align-items-center justify-content-center bg-light rounded-circle ms-n3"} style={{ "width": "52px", "height": "52px" }}>
                    <img src={"/assets/img/avatar/15.jpg"} className={"rounded-circle"} width={48} alt={"Avatar"} />
                  </div>
                </div>
                <div className={"text-light"}><strong>400k+</strong> users already with us</div>
              </div>
            </div>

             {/* Parallax gfx */}
            <div className={"col-xl-7 col-md-6 d-md-flex justify-content-end"}>
              <div className={"parallax mx-auto ms-md-0 me-md-n5"} style={{ "maxWidth": "675px" }}>
                <div className={"parallax-layer zindex-2"} data-depth={"0.1"}>
                  <img src={"/assets/img/landing/saas-3/hero/layer01.png"} alt={"Card"} />
                </div>
                <div className={"parallax-layer zindex-3"} data-depth={"0.25"}>
                  <img src={"/assets/img/landing/saas-3/hero/layer02.png"} alt={"Bubble"} />
                </div>
                <div className={"parallax-layer"} data-depth={"-0.15"}>
                  <img src={"/assets/img/landing/saas-3/hero/layer03.png"} alt={"Bubble"} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Brands (carousel on screens < 1100px) */}
      <section className={"container border-bottom-lg pt-sm-2"}>
        <div className={"swiper mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 2,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 3,\n              \"spaceBetween\": 8\n            },\n            \"650\": {\n              \"slidesPerView\": 4,\n              \"spaceBetween\": 8\n            },\n            \"850\": {\n              \"slidesPerView\": 5,\n              \"spaceBetween\": 8\n            },\n            \"992\": {\n              \"slidesPerView\": 6,\n              \"spaceBetween\": 8\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide py-2"}>
              <a href={"#"} className={"px-2 mx-2"}>
                <img src={"/assets/img/brands/01.svg"} className={"d-block mx-auto my-2"} width={155} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-2"}>
              <a href={"#"} className={"px-2 mx-2"}>
                <img src={"/assets/img/brands/02.svg"} className={"d-block mx-auto my-2"} width={155} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-2"}>
              <a href={"#"} className={"px-2 mx-2"}>
                <img src={"/assets/img/brands/03.svg"} className={"d-block mx-auto my-2"} width={155} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-2"}>
              <a href={"#"} className={"px-2 mx-2"}>
                <img src={"/assets/img/brands/04.svg"} className={"d-block mx-auto my-2"} width={155} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-2"}>
              <a href={"#"} className={"px-2 mx-2"}>
                <img src={"/assets/img/brands/05.svg"} className={"d-block mx-auto my-2"} width={155} alt={"Brand"} />
              </a>
            </div>

            {/* Item */}
            <div className={"swiper-slide py-2"}>
              <a href={"#"} className={"px-2 mx-2"}>
                <img src={"/assets/img/brands/06.svg"} className={"d-block mx-auto my-2"} width={155} alt={"Brand"} />
              </a>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-3"}></div>
        </div>
      </section>


      {/* Feature section (Trading) */}
      <section className={"container py-5 my-md-2 my-lg-4 my-xl-5"}>

        {/* Text */}
        <h2 className={"h1 text-center mx-auto mt-n2 mt-sm-0 pt-md-2"} style={{ "maxWidth": "530px" }}>Get Possibilities for Better Trading with Silicon</h2>
        <ul className={"list-unstyled d-flex flex-wrap justify-content-center mb-5"}>
          <li className={"d-flex fs-xl mx-3 mt-2 mt-sm-3"}>
            <i className={"bx bx-check lead text-primary mt-1 me-2"}></i>
            <span>Spend with the Crypto and get up to <strong className={"text-primary ms-1"}>12% back</strong></span>
          </li>
          <li className={"d-flex fs-xl mx-3 mt-2 mt-sm-3"}>
            <i className={"bx bx-check lead text-primary mt-1 me-2"}></i>
            <span>Invite friends and get <strong className={"text-primary ms-1"}>new opportunities</strong></span>
          </li>
          <li className={"d-flex fs-xl mx-3 mt-2 mt-sm-3"}>
            <i className={"bx bx-check lead text-primary mt-1 me-2"}></i>
            <span>Trade and earn <strong className={"text-primary mx-1"}>200+ cryptocurrencies</strong> and get a permanent <strong className={"text-primary ms-1"}>5% discount</strong></span>
          </li>
        </ul>

        {/* Parallax gfx */}
        <div className={"position-relative px-4 px-sm-5 mb-3 mb-md-4"}>
          <img src={"/assets/img/landing/saas-3/feature-1/main.png"} width={1079} className={"d-block mx-auto"} style={{ "borderRadius": "1.5rem", "boxShadow": "0 1.875rem 7.5rem -.625rem rgba(124,125,152, .2)" }} alt={"Dashboard"} />
          <div className={"position-absolute w-100"} style={{ "left": "0", "bottom": "13%", "paddingRight": "74.33%" }}>
            <img src={"/assets/img/landing/saas-3/feature-1/popup01.png"} width={308} className={"rellax d-block"} style={{ "borderRadius": ".75rem", "boxShadow": "0 .75rem 3.75rem -.625rem rgba(124,125,152, .2)" }} alt={"Popup"} data-rellax-percentage={"0.5"} data-rellax-speed={"1"} data-disable-parallax-down={"lg"} />
          </div>
          <div className={"position-absolute w-100"} style={{ "right": "0", "top": "12%", "paddingLeft": "74.16%" }}>
            <img src={"/assets/img/landing/saas-3/feature-1/popup02.png"} width={310} className={"rellax d-block"} style={{ "borderRadius": ".75rem", "boxShadow": "-.46875rem 2.25rem 6.5rem 0 rgba(126,123,160, .2)" }} alt={"Popup"} data-rellax-percentage={"0.5"} data-rellax-speed={"1"} data-disable-parallax-down={"lg"} />
          </div>
          <div className={"position-absolute w-100"} style={{ "right": "0", "bottom": "9.4%", "paddingLeft": "64.83%", "paddingRight": "5.5%" }}>
            <img src={"/assets/img/landing/saas-3/feature-1/popup03.png"} width={322} className={"rellax d-block ms-auto"} style={{ "borderRadius": ".75rem", "boxShadow": "-.46875rem 2.25rem 6.5rem 0 rgba(120,118,148, .14)" }} alt={"Popup"} data-rellax-percentage={"0.5"} data-rellax-speed={".5"} data-disable-parallax-down={"lg"} />
          </div>
        </div>
      </section>


      {/* Feature section (App) */}
      <section className={"container pb-5 mb-md-2 mb-lg-4 mb-xl-5"}>
        <div className={"row align-items-center pt-2 pb-3"}>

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
                <img src={"/assets/img/landing/saas-3/feature-2/avatars.png"} alt={"Avatar"} />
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


      {/* Feature section (Crypto bank) */}
      <section className={"container pt-2 pt-sm-4 pb-5 mb-md-2 mb-lg-4 mb-xl-5"}>
        <div className={"row align-items-center mb-2 pb-sm-3 pb-md-4"}>

          {/* Text */}
          <div className={"col-md-5 col-lg-6 col-xl-5 offset-xl-1 order-md-2 text-center text-md-start mb-5 mb-md-0"}>
            <h2 className={"h1 pb-2 pb-lg-3"}>Make Your Life a lot Easier with Crypto Bank</h2>
            <p className={"pb-2 mb-4 mb-xl-5"}>Sociis sit risus id. Sit facilisis dolor fermentum vestibulum arcuulvi maecenas maecenas pharet tincidunt sollicitudin in pellentesque vitae.</p>
            <hr />
            <div className={"d-flex flex-wrap flex-sm-nowrap justify-content-center justify-content-md-between pt-3"}>
              <img src={"/assets/img/landing/saas-3/feature-3/binance.svg"} width={48} className={"d-block m-2 mx-md-0"} alt={"Bitcoin"} />
              <img src={"/assets/img/landing/saas-3/feature-3/ens.svg"} width={48} className={"d-block m-2 mx-md-0"} alt={"Ens"} />
              <img src={"/assets/img/landing/saas-3/feature-3/tether.svg"} width={48} className={"d-block m-2 mx-md-0"} alt={"Tether"} />
              <img src={"/assets/img/landing/saas-3/feature-3/alqo.svg"} width={48} className={"d-block m-2 mx-md-0"} alt={"Alqo"} />
              <img src={"/assets/img/landing/saas-3/feature-3/blockfi.svg"} width={48} className={"d-block m-2 mx-md-0"} alt={"BlockFi"} />
              <img src={"/assets/img/landing/saas-3/feature-3/bitcoin.svg"} width={48} className={"d-block m-2 mx-md-0"} alt={"Bitcoin"} />
            </div>
          </div>

          {/* Parallax gfx */}
          <div className={"col-md-7 col-lg-6 order-md-1"}>
            <div className={"position-relative pt-5"} style={{ "maxWidth": "636px" }}>
              <img src={"/assets/img/landing/saas-3/feature-3/popup.png"} className={"rellax position-absolute top-0 mt-n5"} alt={"Card"} data-rellax-percentage={"0.5"} data-rellax-speed={"1"} data-disable-parallax-down={"lg"} />
              <img src={"/assets/img/landing/saas-3/feature-3/dashboard.jpg"} className={"d-block rounded-3 mt-sm-4 mt-md-0 mt-lg-4"} alt={"Dashboard"} style={{ "boxShadow": "0 1.875rem 7.5rem -.625rem rgba(124,125,152, .2)" }} />
            </div>
          </div>
        </div>
      </section>


      {/* How it works (Steps + Video) */}
      <section className={"container"}>
        <div className={"text-center pb-4 pb-md-0 mb-2 mb-md-5 mx-auto"} style={{ "maxWidth": "530px" }}>
          <h2 className={"h1"}>How Does It Work?</h2>
          <p className={"mb-0"}>Lorem ipsum dolor sit amet, consectetur adipiscing elit volutpat mollis egestas nam luctus facilisis ultrices</p>
        </div>

        {/* Steps */}
        <div className={"steps steps-sm steps-horizontal-md steps-center pb-5 mb-md-2 mb-lg-3"}>
          <div className={"step"}>
            <div className={"step-number"}>
              <div className={"step-number-inner"}>1</div>
            </div>
            <div className={"step-body"}>
              <h3 className={"h4 mb-3"}>Registration </h3>
              <p className={"mb-0"}>Massa enim libero dictumst consectetur in convallis lobortis</p>
            </div>
          </div>
          <div className={"step"}>
            <div className={"step-number"}>
              <div className={"step-number-inner"}>2</div>
            </div>
            <div className={"step-body"}>
              <h3 className={"h4 mb-3"}>Identity verification</h3>
              <p className={"mb-0"}>At ultricies id non quisque integer eget velit. Facilisis enim</p>
            </div>
          </div>
          <div className={"step"}>
            <div className={"step-number"}>
              <div className={"step-number-inner"}>3</div>
            </div>
            <div className={"step-body"}>
              <h3 className={"h4 mb-3"}>Start trading</h3>
              <p className={"mb-0"}>Pellentesque rhoncus viverra vestibulum, purus purus</p>
            </div>
          </div>
          <div className={"step"}>
            <div className={"step-number"}>
              <div className={"step-number-inner"}>4</div>
            </div>
            <div className={"step-body"}>
              <h3 className={"h4 mb-3"}>Earn with Silicon</h3>
              <p className={"mb-0"}>Massa enim libero dictumst consectetur in convallis lobortis</p>
            </div>
          </div>
        </div>

        {/* Video */}
        <div className={"bg-secondary position-relative rounded-3 overflow-hidden px-4 px-sm-5"}>
          <div className={"position-absolute top-50 start-50 w-75 h-75 translate-middle d-flex align-items-center justify-content-center zindex-5"}>
            <a href={"https://www.youtube.com/watch?v=wODsNtortYw"} className={"btn btn-video btn-icon btn-xl bg-white stretched-link"} data-bs-toggle={"video"} aria-label={"Play video"}>
              <i className={"bx bx-play"}></i>
            </a>
          </div>
          <div className={"pt-4 mt-sm-3 px-3 px-sm-5 mx-md-5"}>
            <img src={"/assets/img/landing/saas-3/video-cover.png"} width={786} className={"rellax d-block mx-auto mt-lg-4"} alt={"Card"} data-rellax-percentage={"0.5"} data-rellax-speed={"1.1"} data-disable-parallax-down={"lg"} />
          </div>
        </div>
      </section>


      {/* Testimonials */}
      <section className={"container py-5 mb-2 mt-sm-2 my-md-4 my-lg-5"}>
        <div className={"row pt-2 py-xl-3"}>
          <div className={"col-lg-3 col-md-4"}>
            <h2 className={"h1 text-center text-md-start mx-auto mx-md-0 pt-md-2"} style={{ "maxWidth": "300px" }}>What Our <br className={"d-none d-md-inline"} />Clients Say <br className={"d-none d-md-inline"} />About Us:</h2>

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
                      <img src={"/assets/img/avatar/40.jpg"} width={48} className={"rounded-circle"} alt={"Robert Fox"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Robert Fox</h6>
                        <span className={"fs-xs text-muted"}>Founder of Lorem Company</span>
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
                      <img src={"/assets/img/avatar/06.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Annette Black</h6>
                        <span className={"fs-xs text-muted"}>CEO of Ipsum Company</span>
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
                      <img src={"/assets/img/avatar/41.jpg"} width={48} className={"rounded-circle"} alt={"Jerome Bell"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Jerome Bell</h6>
                        <span className={"fs-xs text-muted"}>Founder of the Agency </span>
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
                        <i className={"bx bxs-star text-warning"}></i>
                      </div>
                    </div>
                    <figcaption className={"d-flex align-items-center ps-4 pt-4"}>
                      <img src={"/assets/img/avatar/05.jpg"} width={48} className={"rounded-circle"} alt={"Albert Flores"} />
                      <div className={"ps-3"}>
                        <h6 className={"fs-sm fw-semibold mb-0"}>Albert Flores</h6>
                        <span className={"fs-xs text-muted"}>CEO of Dolor Ltd.</span>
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
        <div className={"bg-dark bg-size-cover bg-position-center bg-repeat-0 position-relative overflow-hidden rounded-3 py-lg-3 py-xl-5 px-4 px-lg-5 px-xl-0"} style={{ "backgroundImage": "url(/assets/img/landing/saas-3/cta-bg.jpg)" }} data-bs-theme={"dark"}>
          <div className={"row position-relative zindex-2 py-5 my-1 my-md-3"}>
            <div className={"col-md-6"}>
              <div className={"mx-auto"} style={{ "maxWidth": "440px" }}>
                <h2 className={"h1 pb-1 pb-md-3 pb-lg-4"}>Let's start your investing easier now!</h2>
                <ul className={"list-unstyled fs-lg d-md-none pb-3"}>
                  <li className={"d-flex text-body mb-2"}>
                    <i className={"bx bx-check lead text-primary me-2"} style={{ "marginTop": ".125rem" }}></i>
                    Purus vestibulum pharetra amet tincidunt pretium
                  </li>
                  <li className={"d-flex text-body mb-2"}>
                    <i className={"bx bx-check lead text-primary me-2"} style={{ "marginTop": ".125rem" }}></i>
                    Haretra justo magna pharetra dui gravida sed nec
                  </li>
                  <li className={"d-flex text-body"}>
                    <i className={"bx bx-check lead text-primary me-2"} style={{ "marginTop": ".125rem" }}></i>
                    Venenatis risus faucibus volutpat amet feugiat a
                  </li>
                </ul>
                <a href={"#"} className={"btn btn-lg btn-primary shadow-primary w-100 w-sm-auto"}>Start trial now</a>
              </div>
            </div>
            <div className={"col-md-6 pt-lg-3 pt-xl-4"}>
              <ul className={"list-unstyled fs-lg d-none d-md-block"}>
                <li className={"d-flex text-body mb-2"}>
                  <i className={"bx bx-check lead text-primary me-2"} style={{ "marginTop": ".125rem" }}></i>
                  Purus vestibulum pharetra amet tincidunt pretium
                </li>
                <li className={"d-flex text-body mb-2"}>
                  <i className={"bx bx-check lead text-primary me-2"} style={{ "marginTop": ".125rem" }}></i>
                  Haretra justo magna pharetra dui gravida sed nec
                </li>
                <li className={"d-flex text-body"}>
                  <i className={"bx bx-check lead text-primary me-2"} style={{ "marginTop": ".125rem" }}></i>
                  Venenatis risus faucibus volutpat amet feugiat a
                </li>
              </ul>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Features</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Integrations</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Our Clients</a></li>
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
