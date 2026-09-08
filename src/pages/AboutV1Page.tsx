import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/about-v1.html. Original HTML was not modified. */
export default function AboutV1Page(): JSX.Element {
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
                  <a href={"#"} className={"nav-link dropdown-toggle"} data-bs-toggle={"dropdown"}>Landings</a>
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
                  <a href={"#"} className={"nav-link dropdown-toggle active"} data-bs-toggle={"dropdown"}>Pages</a>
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
      <section className={"position-relative pt-5"}>

        {/* Background */}
        <div className={"position-absolute top-0 start-0 w-100 bg-position-bottom-center bg-size-cover bg-repeat-0"} style={{ "backgroundImage": "url(/assets/img/about/hero-bg.svg)" }}>
          <div className={"d-lg-none"} style={{ "height": "960px" }}></div>
          <div className={"d-none d-lg-block"} style={{ "height": "768px" }}></div>
        </div>

        {/* Content */}
        <div className={"container position-relative zindex-5 pt-5"}>
          <div className={"row"}>
            <div className={"col-lg-6"}>
              
              {/* Breadcrumb */}
              <nav className={"pt-md-2 pt-lg-3 pb-4 pb-md-5 mb-xl-4"} aria-label={"breadcrumb"}>
                <ol className={"breadcrumb mb-0"}>
                  <li className={"breadcrumb-item"}>
                    <a href={"index.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
                  </li>
                  <li className={"breadcrumb-item active"} aria-current={"page"}>About v.1</li>
                </ol>
              </nav>

              {/* Text */}
              <h1 className={"pb-2 pb-md-3"}>About Silicon</h1>
              <p className={"fs-xl pb-4 mb-1 mb-md-2 mb-lg-3"} style={{ "maxWidth": "526px" }}>We are a dedicated team of passionate product managers, full stack developers, UX/UI designers, QA engineers and marketing experts helping businesses of every size — from new startups to public companies — launch their projects using our software.</p>
              <img src={"/assets/img/about/clutch-dark.png"} className={" d-dark-mode-none"} width={175} alt={"Clutch"} />
              <img src={"/assets/img/about/clutch-light.png"} className={"d-none d-dark-mode-block"} width={175} alt={"Clutch"} />
              <div className={"row row-cols-3 pt-4 pt-md-5 mt-2 mt-xl-4"}>
                <div className={"col"}>
                  <h3 className={"h2 mb-2"}>2,480</h3>
                  <p className={"mb-0"}><strong>Remote</strong> Sales Experts</p>
                </div>
                <div className={"col"}>
                  <h3 className={"h2 mb-2"}>760</h3>
                  <p className={"mb-0"}><strong>New Clients</strong> per Month</p>
                </div>
                <div className={"col"}>
                  <h3 className={"h2 mb-2"}>1,200</h3>
                  <p className={"mb-0"}><strong>Requests</strong> per Week</p>
                </div>
              </div>
            </div>

            {/* Images */}
            <div className={"col-lg-6 mt-xl-3 pt-5 pt-lg-4"}>
              <div className={"row row-cols-2 gx-3 gx-lg-4"}>
                <div className={"col pt-lg-5 mt-lg-1"}>
                  <img src={"/assets/img/about/hero/01.jpg"} className={"d-block rounded-3 mb-3 mb-lg-4"} alt={"Image"} />
                  <img src={"/assets/img/about/hero/02.jpg"} className={"d-block rounded-3"} alt={"Image"} />
                </div>
                <div className={"col"}>
                  <img src={"/assets/img/about/hero/03.jpg"} className={"d-block rounded-3 mb-3 mb-lg-4"} alt={"Image"} />
                  <img src={"/assets/img/about/hero/04.jpg"} className={"d-block rounded-3"} alt={"Image"} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      {/* Benefits (features) */}
      <section className={"container mt-3 mb-5 pt-lg-5"} id={"benefits"}>
        <div className={"swiper pt-3"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 2\n            },\n            \"991\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper pt-4"}>

            {/* Item */}
            <div className={"swiper-slide border-end-lg px-2"}>
              <div className={"text-center"}>
                <img src={"/assets/img/landing/digital-agency/icons/idea.svg"} width={48} alt={"Bulb icon"} className={"d-block mb-4 mx-auto"} />
                <h4 className={"mb-2 pb-1"}>Creative Solutions</h4>
                <p className={"mx-auto"} style={{ "maxWidth": "336px" }}>Sed morbi nulla pulvinar lectus tempor vel euismod accumsan.</p>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide border-end-lg px-2"}>
              <div className={"text-center"}>
                <img src={"/assets/img/landing/digital-agency/icons/award.svg"} width={48} alt={"Award icon"} className={"d-block mb-4 mx-auto"} />
                <h4 className={"mb-2 pb-1"}>Award Winning</h4>
                <p className={"mx-auto"} style={{ "maxWidth": "336px" }}>Sit facilisis dolor arcu, fermentum vestibulum arcu elementum imperdiet.</p>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide px-2"}>
              <div className={"text-center"}>
                <img src={"/assets/img/landing/digital-agency/icons/team.svg"} width={48} alt={"Team icon"} className={"d-block mb-4 mx-auto"} />
                <h4 className={"mb-2 pb-1"}>Team of Professionals</h4>
                <p className={"mx-auto"} style={{ "maxWidth": "336px" }}>Nam venenatis urna aenean quis feugiat et senectus turpis.</p>
              </div>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
        </div>
      </section>


      {/* Video showreel */}
      <section className={"container text-center pb-5 mt-n2 mt-md-0 mb-md-2 mb-lg-4"}>
        <div className={"position-relative rounded-3 overflow-hidden"}>
          <div className={"position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center zindex-5"}>
            <a href={"https://www.youtube.com/watch?v=zPo5ZaH6sW8"} className={"btn btn-video btn-icon btn-xl stretched-link bg-white"} data-bs-toggle={"video"} aria-label={"Play video"}>
              <i className={"bx bx-play"}></i>
            </a>
          </div>
          <span className={"position-absolute top-0 start-0 w-100 h-100 bg-black opacity-35"}></span>
          <img src={"/assets/img/landing/digital-agency/cover.jpg"} className={"d-block w-100"} alt={"Cover image"} />
        </div>
      </section>


      {/* Awards */}
      <section className={"container mb-5 pb-3 pb-md-4 pb-lg-5"}>
        <div className={"row gy-4 py-xl-2"}>
          <div className={"col-md-4"}>
            <h2 className={"mb-0 text-md-start text-center"}>Award-winning designs featured by</h2>
          </div>
          <div className={"col-lg-7 offset-lg-1 col-md-8"}>
            <div className={"row row-cols-sm-4 row-cols-2 gy-4"}>
              <div className={"col"}>
                <div className={"position-relative text-center"}>
                  <img src={"/assets/img/landing/digital-agency/awards/webby.svg"} width={100} alt={"Webby"} className={"d-block mx-auto mb-3"} />
                  <a href={"#"} className={"text-body justify-content-center fs-sm stretched-link text-decoration-none"}>4x mobile of the day</a>
                </div>
              </div>
              <div className={"col"}>
                <div className={"position-relative text-center"}>
                  <img src={"/assets/img/landing/digital-agency/awards/cssda.svg"} width={100} alt={"CSSDA"} className={"d-block mx-auto mb-3"} />
                  <a href={"#"} className={"text-body justify-content-center fs-sm stretched-link text-decoration-none"}>1x Kudos</a>
                </div>
              </div>
              <div className={"col"}>
                <div className={"position-relative text-center"}>
                  <img src={"/assets/img/landing/digital-agency/awards/awwwards.svg"} width={100} alt={"Awwwards"} className={"d-block mx-auto mb-3"} />
                  <a href={"#"} className={"text-body justify-content-center fs-sm stretched-link text-decoration-none"}>3x website of the day</a>
                </div>
              </div>
              <div className={"col"}>
                <div className={"position-relative text-center"}>
                  <img src={"/assets/img/landing/digital-agency/awards/fwa.svg"} width={100} alt={"FWA"} className={"d-block mx-auto mb-3"} />
                  <a href={"#"} className={"text-body justify-content-center fs-sm stretched-link text-decoration-none"}>2x best website</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      

      {/* Testimonials */}
      <section className={"container"}>
        <div className={"row"}>
          <div className={"col-md-5"}>
            <div className={"card h-100 border-0 overflow-hidden px-md-4"}>
              <span className={"bg-gradient-primary position-absolute top-0 start-0 w-100 h-100 opacity-10 d-none d-md-block"}></span>
              <div className={"card-body d-flex flex-column align-items-center justify-content-center position-relative zindex-2 p-0 pb-2 p-lg-4"}>
                <h2 className={"h1 text-center text-md-start p-lg-4"}>What Our Clients Say About Silicon Studio</h2>
              </div>
            </div>
          </div>
          <div className={"col-md-7"}>
            <div className={"card border-0 shadow-sm p-4 p-xxl-5"}>
              <div className={"d-flex justify-content-between pb-4 mb-2"}>
                <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none"}>
                  <i className={"bx bxs-quote-left"}></i>
                </span>
                <div className={"d-flex"}>
                  <button type={"button"} id={"testimonials-prev"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                    <i className={"bx bx-chevron-left"}></i>
                  </button>
                  <button type={"button"} id={"testimonials-next"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                    <i className={"bx bx-chevron-right"}></i>
                  </button>
                </div>
              </div>
              
              {/* Slider */}
              <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n                \"spaceBetween\": 24,\n                \"loop\": true,\n                \"pagination\": {\n                  \"el\": \".swiper-pagination\",\n                  \"clickable\": true\n                },\n                \"navigation\": {\n                  \"prevEl\": \"#testimonials-prev\",\n                  \"nextEl\": \"#testimonials-next\"\n                }\n              }"}>
                <div className={"swiper-wrapper"}>

                  {/* Item */}
                  <div className={"swiper-slide h-auto"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/14.jpg"} width={60} className={"rounded-circle"} alt={"Annette Black"} />
                        <div className={"ps-3"}>
                          <h6 className={"fw-semibold lh-base mb-0"}>Annette Black</h6>
                          <span className={"fs-sm text-muted"}>Strategic Advisor at Company LLC</span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Vestibulum nunc lectus auctor quis. Natoque lectus tortor lacus, eu. Nunc feugiat nisl maecenas nulla hac morbi. Vitae, donec facilisis sed nunc netus. Venenatis posuere faucibus enim est. Vel dignissim morbi blandit morbi tellus. Arcu ullamcorper quis enim.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/13.jpg"} width={60} className={"rounded-circle"} alt={"Ralph Edwards"} />
                        <div className={"ps-3"}>
                          <h6 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h6>
                          <span className={"fs-sm text-muted"}>Head of Marketing at Lorem Ltd. </span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/11.jpg"} width={60} className={"rounded-circle"} alt={"Darrell Steward"} />
                        <div className={"ps-3"}>
                          <h6 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h6>
                          <span className={"fs-sm text-muted"}>Project Manager at Ipsum Ltd.</span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>
                </div>

                {/* Pagination (bullets) */}
                <div className={"swiper-pagination position-relative mt-5"}></div>
              </div>        
            </div>
          </div>
        </div>
      </section>



      {/* Team */}
      <section className={"container py-5 my-md-3 my-lg-5"}>
        <h2 className={"h1 text-center pt-1 pb-3 mb-3 mb-lg-4"}>Our Leadership</h2>
        <div className={"row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4"}>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/01.jpg"} className={"rounded-3"} alt={"Jenny Wilson"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"}></span>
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
                <p className={"fs-sm mb-0"}>Co-Founder & CEO</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/02.jpg"} className={"rounded-3"} alt={"Ralph Edwards"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"}></span>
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
                <p className={"fs-sm mb-0"}>Co-Founder</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/03.jpg"} className={"rounded-3"} alt={"Cameron Williamson"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-dribbble btn-sm bg-white me-2"} aria-label={"Dribbble"}>
                      <i className={"bx bxl-dribbble"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Cameron Williamson</h3>
                <p className={"fs-sm mb-0"}>Creative Director</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/04.jpg"} className={"rounded-3"} alt={"Jerome Bell"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-sm bg-white me-2"} aria-label={"Twitter"}>
                      <i className={"bx bxl-twitter"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-sm bg-white"} aria-label={"LinkedIn"}>
                      <i className={"bx bxl-linkedin"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Jerome Bell</h3>
                <p className={"fs-sm mb-0"}>Marketing Director</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/05.jpg"} className={"rounded-3"} alt={"Marvin McKinney"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-behance btn-sm bg-white me-2"} aria-label={"Behance"}>
                      <i className={"bx bxl-behance"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-dribbble btn-sm bg-white"} aria-label={"Dribbble"}>
                      <i className={"bx bxl-dribbble"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Marvin McKinney</h3>
                <p className={"fs-sm mb-0"}>Lead Designer</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/06.jpg"} className={"rounded-3"} alt={"Esther Howard"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-dribbble btn-sm bg-white me-2"} aria-label={"Dribbble"}>
                      <i className={"bx bxl-dribbble"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-behance btn-sm bg-white"} aria-label={"Behance"}>
                      <i className={"bx bxl-behance"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Esther Howard</h3>
                <p className={"fs-sm mb-0"}>Motion Designer</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/07.jpg"} className={"rounded-3"} alt={"Darrell Steward"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"}></span>
                  <div className={"position-relative d-flex zindex-2"}>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2"} aria-label={"Facebook"}>
                      <i className={"bx bxl-facebook"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-stack-overflow btn-sm bg-white me-2"} aria-label={"Stack Overflow"}>
                      <i className={"bx bxl-stack-overflow"}></i>
                    </a>
                    <a href={"#"} className={"btn btn-icon btn-secondary btn-github btn-sm bg-white"} aria-label={"GitHub"}>
                      <i className={"bx bxl-github"}></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className={"card-body text-center p-3"}>
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Darrell Steward</h3>
                <p className={"fs-sm mb-0"}>Lead Developer</p>
              </div>
            </div>
          </div>

          {/* Item */}
          <div className={"col"}>
            <div className={"card card-hover border-0 bg-transparent"}>
              <div className={"position-relative"}>
                <img src={"/assets/img/team/08.jpg"} className={"rounded-3"} alt={"Jane Cooper"} />
                <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                  <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"}></span>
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
                <h3 className={"fs-lg fw-semibold pt-1 mb-2"}>Jane Cooper</h3>
                <p className={"fs-sm mb-0"}>Senior Project Manager</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Contact CTA */}
      <section className={"container mt-n2"}>
        <div className={"card border-0 bg-gradient-primary"}>
          <div className={"card-body p-md-5 p-4 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/landing/digital-agency/contact-bg.png)" }}>
            <div className={"py-md-5 py-4 text-center"}>
              <h3 className={"h4 fw-normal text-light opacity-75"}>Want to work with us? Let’s talk</h3>
              <a href={"mailto:email@example.com"} className={"display-6 text-light"}>email@example.com</a>
              <div className={"pt-md-5 pt-4 pb-md-2"}>
                <a href={"contacts-v1.html"} className={"btn btn-lg btn-light"}>Contact us</a>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Social networks (Carousel on narrow screens) */}
      <section className={"container text-center py-5 my-2 my-md-4 my-lg-5"}>
        <h2 className={"h1 mb-4"}>We Have Social Networks</h2>
        <p className={"fs-lg text-muted pb-2 mb-5"}>Follow us and keep up to date with the freshest news!</p>
        <div className={"swiper"} data-swiper-options={"{\n          \"slidesPerView\": 2,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 3\n            },\n            \"650\": {\n              \"slidesPerView\": 4\n            },\n            \"900\": {\n              \"slidesPerView\": 5\n            },\n            \"1100\": {\n              \"slidesPerView\": 6\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

            {/* Item */}
            <div className={"swiper-slide"}>
              <div className={"position-relative text-center border-end mx-n1"}>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook btn-lg stretched-link"} aria-label={"Facebook"}>
                  <i className={"bx bxl-facebook"}></i>
                </a>
                <div className={"pt-4"}>
                  <h6 className={"mb-1"}>Facebook</h6>
                  <p className={"fs-sm text-muted mb-0"}>silicon</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide"}>
              <div className={"position-relative text-center border-end mx-n1"}>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-instagram btn-lg stretched-link"} aria-label={"Instagram"}>
                  <i className={"bx bxl-instagram"}></i>
                </a>
                <div className={"pt-4"}>
                  <h6 className={"mb-1"}>Instagram</h6>
                  <p className={"fs-sm text-muted mb-0"}>@silicon</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide"}>
              <div className={"position-relative text-center border-end mx-n1"}>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter btn-lg stretched-link"} aria-label={"Twitter"}>
                  <i className={"bx bxl-twitter"}></i>
                </a>
                <div className={"pt-4"}>
                  <h6 className={"mb-1"}>Twitter</h6>
                  <p className={"fs-sm text-muted mb-0"}>@silicon</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide"}>
              <div className={"position-relative text-center border-end mx-n1"}>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin btn-lg stretched-link"} aria-label={"LinkedIn"}>
                  <i className={"bx bxl-linkedin"}></i>
                </a>
                <div className={"pt-4"}>
                  <h6 className={"mb-1"}>LinkedIn</h6>
                  <p className={"fs-sm text-muted mb-0"}>Silicon Inc.</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide"}>
              <div className={"position-relative text-center border-end mx-n1"}>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-youtube btn-lg stretched-link"} aria-label={"Twitter"}>
                  <i className={"bx bxl-youtube"}></i>
                </a>
                <div className={"pt-4"}>
                  <h6 className={"mb-1"}>YouTube</h6>
                  <p className={"fs-sm text-muted mb-0"}>Silicon</p>
                </div>
              </div>
            </div>

            {/* Item */}
            <div className={"swiper-slide"}>
              <div className={"position-relative text-center border-end mx-n1"}>
                <a href={"#"} className={"btn btn-icon btn-secondary btn-dribbble btn-lg stretched-link"} aria-label={"Dribbble"}>
                  <i className={"bx bxl-dribbble"}></i>
                </a>
                <div className={"pt-4"}>
                  <h6 className={"mb-1"}>Dribbble</h6>
                  <p className={"fs-sm text-muted mb-0"}>Silicon</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination (bullets) */}
          <div className={"swiper-pagination position-relative bottom-0 pt-3 mt-4"}></div>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Services</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Case Studies</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>About Us</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>News & Insights</a></li>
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
