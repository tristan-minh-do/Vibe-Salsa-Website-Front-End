import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-digital-agency.html. Original HTML was not modified. */
export default function LandingDigitalAgencyPage(): JSX.Element {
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
      <section className={"jarallax position-relative d-flex align-items-center min-vh-100 bg-light mb-5 py-lg-5 pt-5"} style={{ "backgroundImage": "url(/assets/img/landing/digital-agency/hero-bg.svg)" }} data-jarallax={""} data-img-position={"0% 100%"} data-speed={"0.5"}>
        <div className={"container position-relative zindex-5 py-5"}>
          <div className={"row justify-content-md-start justify-content-center"}>
            <div className={"col-md-6 col-sm-8 order-md-1 order-2 d-flex flex-column justify-content-between mt-4 pt-2 text-md-start text-center"}>
              <div className={"mb-md-5 pb-xl-5 mb-4"}>

                {/* Video popup btn */}
                <div className={"d-inline-flex align-items-center position-relative mb-3"}>
                  <a href={"https://www.youtube.com/watch?v=zPo5ZaH6sW8"} className={"btn btn-video btn-icon btn-lg flex-shrink-0 me-3 stretched-link"} data-bs-toggle={"video"} aria-label={"Play video"}>
                    <i className={"bx bx-play"}></i>
                  </a>
                  <h4 className={"mb-0"}>Digital Agency Promo</h4>
                </div>

                {/* Text */}
                <h1 className={"display-2 mb-md-5 mb-3 pb-3"}>
                  We <span className={"text-gradient-primary"}>Transform</span> Your Ideas into Reality
                </h1>
                <div className={"d-md-flex align-items-md-start"}>
                  <a href={"contacts-v1.html"} className={"btn btn-lg btn-primary flex-shrink-0 me-md-4 mb-md-0 mb-sm-4 mb-3"}>Work with us</a>
                  <p className={"d-lg-block d-none mb-0 ps-md-3"}>Silicon is a leading full-service digital agency based in New York. We make mobile apps,websites & brands, that people appreciate all around the world.</p>
                </div>
              </div>

              {/* Scroll down btn */}
              <div className={"d-inline-flex align-items-center justify-content-center justify-content-md-start position-relative"}>
                <a href={"#benefits"} data-scroll={""} data-scroll-offset={"100"} className={"btn btn-video btn-icon rounded-circle shadow-sm flex-shrink-0 stretched-link me-3"} aria-label={"Scroll for more"}>
                  <i className={"bx bx-chevron-down"}></i>
                </a>
                <span className={"fs-sm"}>Discover more</span>
              </div>
            </div>

            {/* Animated gfx */}
            <div className={"col-sm-6 col-9 order-md-2 order-1"}>
              <lottie-player className={"mx-auto"} src={"/assets/json/animation-digital-agency.json"} background={"transparent"} speed={"1"} loop autoPlay></lottie-player>
            </div>
          </div>
        </div>
      </section>

      
      {/* Benefits (features) */}
      <section className={"container mb-5 pt-lg-5"} id={"benefits"}>
        <div className={"swiper pt-3"} data-swiper-options={"{\n          \"slidesPerView\": 1,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 2\n            },\n            \"991\": {\n              \"slidesPerView\": 3\n            }\n          }\n        }"}>
          <div className={"swiper-wrapper"}>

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


      {/* Featured Projects */}
      <section className={"container mb-5 pt-lg-2 pt-xl-4 pb-2 pb-md-3 pb-lg-5"}>
        <h2 className={"h1 mb-4 text-center"}>Featured Projects</h2>
        <p className={"mb-4 mx-auto pb-3 fs-lg text-center"} style={{ "maxWidth": "636px" }}>We create websites and mobile apps, marketing materials, branding, web design, UX/UI design and illustrations.</p>

        {/* Portfolio grid */}
        <div className={"masonry-grid row g-md-4 g-3 mb-4"}>

          {/* Item */}
          <div className={"masonry-grid-item col-md-4 col-sm-6 col-12"}>
            <a href={"portfolio-single-project.html"} className={"card card-portfolio card-hover bg-transparent border-0"}>
              <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50 rounded-3"}></span>
                <div className={"position-relative zindex-2"}>
                  <h3 className={"h5 text-light mb-2"}>Astronaut & Flashing Neon Lights</h3>
                  <span className={"fs-sm text-light opacity-70"}>3D Render / Graphic Design / Motion Design</span>
                </div>
              </div>
              <div className={"card-img"}>
                <img src={"/assets/img/portfolio/grid/07.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>
            </a>
          </div>

          {/* Item */}
          <div className={"masonry-grid-item col-md-4 col-sm-6 col-12"}>
            <a href={"portfolio-single-project.html"} className={"card card-portfolio card-hover bg-transparent border-0"}>
              <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50 rounded-3"}></span>
                <div className={"position-relative zindex-2"}>
                  <h3 className={"h5 text-light mb-2"}>Plaster Antique Sculpture in a Pop Art Style</h3>
                  <span className={"fs-sm text-light opacity-70"}>NFT / Graphic Design / Art / 3D</span>
                </div>
              </div>
              <div className={"card-img"}>
                <img src={"/assets/img/portfolio/grid/08.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>
            </a>
          </div>

          {/* Item */}
          <div className={"masonry-grid-item col-md-4 col-sm-6 col-12"}>
            <a href={"portfolio-single-project.html"} className={"card card-portfolio card-hover bg-transparent border-0"}>
              <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50 rounded-3"}></span>
                <div className={"position-relative zindex-2"}>
                  <h3 className={"h5 text-light mb-2"}>Big Blue Whale Shape</h3>
                  <span className={"fs-sm text-light opacity-70"}>3D Pollygonal Shape / Graphic Design / Art</span>
                </div>
              </div>
              <div className={"card-img"}>
                <img src={"/assets/img/portfolio/grid/09.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>
            </a>
          </div>

          {/* Item */}
          <div className={"masonry-grid-item col-md-8 col-12"}>
            <a href={"portfolio-single-project.html"} className={"card card-portfolio card-hover bg-transparent border-0"}>
              <div className={"card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3"}>
                <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50 rounded-3"}></span>
                <div className={"position-relative zindex-2"}>
                  <h3 className={"h5 text-light mb-2"}>3D Shape Illustration</h3>
                  <span className={"fs-sm text-light opacity-70"}>3D Design / Illustration / Art</span>
                </div>
              </div>
              <div className={"card-img"}>
                <img src={"/assets/img/portfolio/grid/10.jpg"} className={"rounded-3"} alt={"Image"} />
              </div>
            </a>
          </div>
        </div>

        <div className={"pt-md-3 pt-2 text-center"}>
          <a href={"portfolio-grid.html"} className={"btn btn-lg btn-primary w-sm-auto w-100"}>Explore all</a>
        </div>
      </section>


      {/* Services */}
      <section className={"container mb-5 pb-2 pb-md-4 pb-lg-5"}>
        <div className={"card border-0 bg-secondary p-md-5 px-sm-2 pt-4 pb-3"}>
          <div className={"card-body mx-auto"} style={{ "maxWidth": "860px" }}>
            <h2 className={"h1 mb-4 text-center"}>Our Competencies</h2>
            <p className={"mb-4 pb-3 fs-lg text-center text-muted"}>We fully understand your business. If you need to update something, we are more than happy to help you with the services we are providing.</p>

            {/* Accordion: Alternative style */}
            <div className={"accordion"} id={"accordion-services"}>

              {/* Item */}
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h3 className={"accordion-header"} id={"heading-1"}>
                  <button className={"accordion-button fs-xl shadow-none rounded-3"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#collapse-1"} aria-expanded={"true"} aria-controls={"collapse-1"}>Digital Marketing</button>
                </h3>
                <div className={"accordion-collapse collapse show"} id={"collapse-1"} aria-labelledby={"heading-1"} data-bs-parent={"#accordion-services"}>
                  <div className={"accordion-body pt-0"}>
                    <div className={"d-flex flex-md-row flex-column align-items-md-center"}>
                      <img src={"/assets/img/landing/digital-agency/services/01.png"} width={200} alt={"Digital Marketing"} className={"me-md-4 mb-md-0 mb-3"} />
                      <div className={"ps-md-3"}>
                        <p className={"mb-0"}>Nisi, sed accumsan tincidunt pulvinar sapien. Neque, adipiscing posuere amet eget cursus mattis egestas nec quam. Tellus in lectus volutpat tellus bibendum. Etiam id phasellus in proin tristique. Semper habitasse volutpat et urna dui sed in pellentesque purus. Convallis viverra faucibus lacus nunc venenatis.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h3 className={"accordion-header"} id={"heading-2"}>
                  <button className={"accordion-button fs-xl shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#collapse-2"} aria-expanded={"true"} aria-controls={"collapse-2"}>Web Development</button>
                </h3>
                <div className={"accordion-collapse collapse"} id={"collapse-2"} aria-labelledby={"heading-2"} data-bs-parent={"#accordion-services"}>
                  <div className={"accordion-body pt-0"}>
                    <div className={"d-flex flex-md-row flex-column align-items-md-center"}>
                      <img src={"/assets/img/landing/digital-agency/services/02.png"} width={200} alt={"Web Development"} className={"me-md-4 mb-md-0 mb-3"} />
                      <div className={"ps-md-3"}>
                        <p className={"mb-0"}>Vitae varius euismod egestas egestas lacus. Augue vitae arcu sollicitudin metus iaculis amet, eu at amet. Netus pulvinar tristique ridiculus sed. Viverra ut viverra aenean nisl. Tortor lorem cum congue a. Orci mattis massa tortor magna massa nisi, aliquet risus. Ornare cras aenean pellentesque quam pulvinar at. Libero mollis tortor erat sed. Adipiscing lectus nisi commodo vel. Id augue vitae, hendrerit iaculis.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h3 className={"accordion-header"} id={"heading-3"}>
                  <button className={"accordion-button fs-xl shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#collapse-3"} aria-expanded={"true"} aria-controls={"collapse-3"}>Application Development</button>
                </h3>
                <div className={"accordion-collapse collapse"} id={"collapse-3"} aria-labelledby={"heading-3"} data-bs-parent={"#accordion-services"}>
                  <div className={"accordion-body pt-0"}>
                    <div className={"d-flex flex-md-row flex-column align-items-md-center"}>
                      <img src={"/assets/img/landing/digital-agency/services/03.png"} width={200} alt={"Application Development"} className={"me-md-4 mb-md-0 mb-3"} />
                      <div className={"ps-md-3"}>
                        <p className={"mb-0"}>Morbi tristique justo, ut ac facilisi vel. Faucibus tortor libero commodo maecenas commodo sed. Sapien, vitae senectus turpis enim habitasse ipsum justo. Sagittis vel tortor velit dapibus dictum facilisis dictumst aliquam. Et, tempus euismod non semper vitae egestas semper eget turpis. Eros, pellentesque sed ut faucibus ac egestas leo metus.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h3 className={"accordion-header"} id={"heading-4"}>
                  <button className={"accordion-button fs-xl shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#collapse-4"} aria-expanded={"true"} aria-controls={"collapse-4"}>Strategy</button>
                </h3>
                <div className={"accordion-collapse collapse"} id={"collapse-4"} aria-labelledby={"heading-4"} data-bs-parent={"#accordion-services"}>
                  <div className={"accordion-body pt-0"}>
                    <div className={"d-flex flex-md-row flex-column align-items-md-center"}>
                      <img src={"/assets/img/landing/digital-agency/services/04.png"} width={200} alt={"Strategy"} className={"me-md-4 mb-md-0 mb-3"} />
                      <div className={"ps-md-3"}>
                        <p className={"mb-0"}>Non bibendum mauris velit at enim. Vel tellus nunc malesuada pellentesque feugiat nibh mauris blandit. Tempus, ut vulputate feugiat quis molestie sit eu blandit rhoncus. Iaculis eget magna sit eget eget massa. Diam nunc dolor tristique lectus imperdiet. Nunc, vitae etiam venenatis arcu turpis sollicitudin amet sit. Ac dapibus non erat sed. Auctor eleifend mattis scelerisque gravida felis nibh. Habitant nascetur turpis ullamcorper.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h3 className={"accordion-header"} id={"heading-5"}>
                  <button className={"accordion-button fs-xl shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#collapse-5"} aria-expanded={"true"} aria-controls={"collapse-5"}>Digital Advertising</button>
                </h3>
                <div className={"accordion-collapse collapse"} id={"collapse-5"} aria-labelledby={"heading-5"} data-bs-parent={"#accordion-services"}>
                  <div className={"accordion-body pt-0"}>
                    <div className={"d-flex flex-md-row flex-column align-items-md-center"}>
                      <img src={"/assets/img/landing/digital-agency/services/05.png"} width={200} alt={"Digital Advertising"} className={"me-md-4 mb-md-0 mb-3"} />
                      <div className={"ps-md-3"}>
                        <p className={"mb-0"}>Nulla odio diam, arcu dictum neque nec cursus. Vel, aliquam nisl ridiculus sed. Pulvinar lectus ac pellentesque sollicitudin tristique aliquet ullamcorper in eu. Tincidunt porta magna faucibus neque, nunc gravida sagittis. Ut tellus sed odio laoreet. Molestie sit viverra maecenas nisl felis consequat.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Brands (Carousel) */}
      <section className={"container pb-4 pb-lg-5 mb-3"}>
        <div className={"d-flex align-items-center justify-content-md-between justify-content-center mb-md-4 mb-3"}>
          <h2 className={"mb-0"}>Trusted by Awesome Clients</h2>

          {/* Slider prev/next buttons + Quotation mark */}
          <div className={"d-md-flex d-none ms-4"}>
            <button type={"button"} id={"prev-brand"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
              <i className={"bx bx-chevron-left"}></i>
            </button>
            <button type={"button"} id={"next-brand"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
              <i className={"bx bx-chevron-right"}></i>
            </button>
          </div>
        </div>
        <div className={"swiper mx-n2"} data-swiper-options={"{\n          \"slidesPerView\": 2,\n          \"navigation\": {\n            \"prevEl\": \"#prev-brand\",\n            \"nextEl\": \"#next-brand\"\n          },\n          \"loop\": true,\n          \"pagination\": {\n            \"el\": \".swiper-pagination\",\n            \"clickable\": true\n          },\n          \"breakpoints\": {\n            \"500\": {\n              \"slidesPerView\": 3,\n              \"spaceBetween\": 8\n            },\n            \"650\": {\n              \"slidesPerView\": 4,\n              \"spaceBetween\": 8\n            },\n            \"900\": {\n              \"slidesPerView\": 5,\n              \"spaceBetween\": 8\n            },\n            \"1100\": {\n              \"slidesPerView\": 6,\n              \"spaceBetween\": 8\n            }\n          }\n        }"}>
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
          <div className={"swiper-pagination position-relative pt-3 mt-4 d-md-none d-flex"}></div>
        </div>
      </section>


      {/* Testimonials slider */}
      <section className={"container mb-5 pt-2 pb-3 py-md-4 py-lg-5"}>
        <h2 className={"h1 pb-2 pb-lg-0 mb-4 mb-lg-5 text-center"}>What They Say About Us</h2>
        <div className={"row"}>
          <div className={"col-md-8"}>
            <div className={"card border-0 shadow-sm p-4 p-xxl-5 mb-4 me-xxl-4"}>

              {/* Quotation mark */}
              <div className={"pb-4 mb-2"}>
                <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none"}>
                  <i className={"bx bxs-quote-left"}></i>
                </span>
              </div>

              {/* Slider */}
              <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n                \"spaceBetween\": 24,\n                \"pager\": true,\n                \"loop\": true,\n                \"tabs\": true,\n                \"navigation\": {\n                  \"prevEl\": \".page-prev\",\n                  \"nextEl\": \".page-next\"\n                }\n              }"}>
                <div className={"swiper-wrapper"}>

                  {/* Item */}
                  <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-1"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim, nulla arcu fermentum massa. Tortor ullamcorper lacus. Pellentesque lectus adipiscing aenean volutpat tortor habitant.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-sm-flex d-md-none w-100 pb-2"}>
                        <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                          <img src={"/assets/img/avatar/01.jpg"} width={48} className={"rounded-circle"} alt={"Ralph Edwards"} />
                          <div className={"ps-3"}>
                            <h5 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h5>
                            <span className={"fs-sm text-muted"}>Head of Marketing</span>
                          </div>
                        </div>
                        <img src={"/assets/img/brands/01.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                      </figcaption>
                    </figure>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-2"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus. Donec diam molestie ultrices vitae eget pulvinar fames. Velit lacus mi purus velit justo, amet. Nascetur lobortis diam, duis orci.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-sm-flex d-md-none w-100 pb-2"}>
                        <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                          <img src={"/assets/img/avatar/06.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                          <div className={"ps-3"}>
                            <h5 className={"fw-semibold lh-base mb-0"}>Annette Black</h5>
                            <span className={"fs-sm text-muted"}>Strategic Advisor</span>
                          </div>
                        </div>
                        <img src={"/assets/img/brands/02.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                      </figcaption>
                    </figure>
                  </div>

                  {/* Item */}
                  <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-3"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare id mattis auctor aliquam volutpat aliquet. Odio lectus viverra eu blandit nunc malesuada vitae eleifend pulvinar. In ac fermentum sit in orci.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-sm-flex d-md-none w-100 pb-2"}>
                        <div className={"d-flex align-items-center border-end-sm pe-sm-4 me-sm-2"}>
                          <img src={"/assets/img/avatar/05.jpg"} width={48} className={"rounded-circle"} alt={"Darrell Steward"} />
                          <div className={"ps-3"}>
                            <h5 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h5>
                            <span className={"fs-sm text-muted"}>Project Manager</span>
                          </div>
                        </div>
                        <img src={"/assets/img/brands/04.svg"} width={160} className={"d-block mt-2 ms-5 mt-sm-0 ms-sm-0"} alt={"Company logo"} />
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </div>
            </div>

            {/* Pagination (Pager) */}
            <nav className={"pagination d-flex justify-content-center justify-content-md-start"}>
              <div className={"page-item me-2"}>
                <a className={"page-link page-prev btn-icon btn-sm"} href={"#"} aria-label={"Previous"}>
                  <i className={"bx bx-chevron-left"}></i>
                </a>
              </div>
              <ul className={"list-unstyled d-flex justify-content-center w-auto mb-0"}></ul>
              <div className={"page-item ms-2"}>
                <a className={"page-link page-next btn-icon btn-sm"} href={"#"} aria-label={"Next"}>
                  <i className={"bx bx-chevron-right"}></i>
                </a>
              </div>
            </nav>
          </div>
          <div className={"col-md-4 d-none d-md-block"}>

            {/* Swiper tabs (Author images) */}
            <div className={"swiper-tabs"}>

              {/* Author image 1 */}
              <div id={"author-1"} className={"card bg-transparent border-0 swiper-tab active"}>
                <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/01.jpg)" }}></div>
                <div className={"card-footer d-flex w-100 border-0 pb-0"}>
                  <img src={"/assets/img/brands/01.svg"} width={160} className={"d-none d-xl-block"} alt={"Company logo"} />
                  <div className={"border-start-xl ps-xl-4 ms-xl-2"}>
                    <h5 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h5>
                    <span className={"fs-sm text-muted"}>Head of Marketing <span className={"d-xl-none d-inline"}>at Lorem Ltd.</span></span>
                  </div>
                </div>
              </div>

              {/* Author image 2 */}
              <div id={"author-2"} className={"card bg-transparent border-0 swiper-tab"}>
                <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/02.jpg)" }}></div>
                <div className={"card-footer d-flex w-100 border-0 pb-0"}>
                  <img src={"/assets/img/brands/02.svg"} width={160} className={"d-none d-xl-block"} alt={"Company logo"} />
                  <div className={"border-start-xl ps-xl-4 ms-xl-2"}>
                    <h5 className={"fw-semibold lh-base mb-0"}>Annette Black</h5>
                    <span className={"fs-sm text-muted"}>Strategic Advisor <span className={"d-xl-none d-inline"}>at Company LLC</span></span>
                  </div>
                </div>
              </div>

              {/* Author image 3 */}
              <div id={"author-3"} className={"card bg-transparent border-0 swiper-tab"}>
                <div className={"card-body p-0 rounded-3 bg-size-cover bg-repeat-0 bg-position-top-center"} style={{ "backgroundImage": "url(/assets/img/testimonials/03.jpg)" }}></div>
                <div className={"card-footer d-flex w-100 border-0 pb-0"}>
                  <img src={"/assets/img/brands/04.svg"} width={160} className={"d-none d-xl-block"} alt={"Company logo"} />
                  <div className={"border-start-xl ps-xl-4 ms-xl-2"}>
                    <h5 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h5>
                    <span className={"fs-sm text-muted"}>Project Manager <span className={"d-xl-none d-inline"}>at Ipsum Ltd.</span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Our Creative Atmosphere */}
      <section className={"container mb-5 pb-lg-5 pt-2 pt-md-4"}>
        <h2 className={"h1 d-md-inline-block position-relative mb-md-5 mb-4 text-md-start text-center"}>
          Our Creative Atmosphere

          {/* Arrow shape */}
          <span className={"d-md-block d-none position-absolute top-0 start-100 text-primary ms-4"} style={{ "width": "84px" }}>
            <svg xmlns={"http://www.w3.org/2000/svg"} width={84} height={76} fill={"currentColor"}><path d={"M52.873 59.368c9.856-.312 19.56 1.721 29.317 1.568.935-.074 2.084-1.013 1.722-2.019-3.406-9.705-9.025-18.368-14.874-26.844-.621-.948-2.116-.34-1.754.666-2.829 2.54-2.639 9.432-2.154 13.403-5.592 2.345-10.045 5.522-13.544 10.524-.703 1.11.064 2.705 1.287 2.702zm15.683-12.501c-.656-3.524.486-6.908.824-10.248 3.96 6.725 7.79 13.479 10.542 20.883-7.915-.124-15.674-1.371-23.618-1.625 3.071-3.274 6.922-5.5 11.278-7.295.935-.074 1.149-.938.974-1.715zm-39.5 1.536l25.888-5.82c1.294-.291 1.622-1.86.871-2.779-5.053-6.751-10.236-13.472-15.089-20.54-.592-.819-1.598-.457-1.841.278-.563-.689-1.958-.24-1.725.796.73 4.459 1.908 9.09.451 13.497-1.486 4.278-6.874 7.529-10.379 10.084-.819.592-.615 1.498-.081 2.058-.414 1.181.352 2.776 1.906 2.427zm11.493-13.598c1.774-4.206.005-9.656-1.243-13.999 3.542 6.682 7.932 12.903 12.423 18.964l-19.804 4.453c3.534-2.426 6.952-5.37 8.625-9.418zM7.077 38.931c8.313-1.733 16.584-3.049 24.39-6.435 1.107-.521 1.175-2.032.453-2.822-5.021-5.398-9.712-11.143-15.093-16.324-.346-.33-.764-.372-1.152-.285-.463-.848-2.116-.34-1.754.666 1.028 2.76.992 5.624 1.086 8.459.122 2.964.064 2.705-2.075 4.682-2.369 2.165-5.699 5.497-7.159 8.681-1.537 1.025-.768 3.844 1.303 3.378zm10.806-11.813c.46-.375.602-.951.486-1.469-.711-2.559-.805-5.394-1.257-8.012 3.407 4.266 6.972 8.631 10.608 12.709-5.492 2.186-11.375 3.237-17.228 4.417.201-.317.531-.663.732-.98 1.864-2.595 4.075-4.86 6.66-6.665z"}></path></svg>
          </span>
        </h2>
        <img src={"/assets/img/landing/digital-agency/cover.jpg"} alt={"Team cover"} className={"rounded-3"} />
      </section>


      {/* Awards */}
      <section className={"container mb-5 pb-2 pb-md-4 pb-lg-5"}>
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


      {/* Blog + Contact cta */}
      <div className={"bg-secondary mb-5 pt-5"}>

        {/* Blog */}
        <section className={"container mb-5 py-lg-5"}>
          <h2 className={"h1 mb-4 pb-3 text-center"}>Latest From Our Blog</h2>
          <div className={"row"}>
            <div className={"col-lg-5 col-12 mb-lg-0 mb-4"}>

              {/* Article */}
              <article className={"card h-100 border-0 shadow-sm"}>
                <div className={"position-relative"}>
                  <a href={"blog-single.html"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                  <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                    <i className={"bx bx-bookmark"}></i>
                  </a>
                  <img src={"/assets/img/landing/digital-agency/blog/01.jpg"} className={"card-img-top"} alt={"Image"} />
                </div>
                <div className={"card-body pb-4"}>
                  <div className={"d-flex align-items-center justify-content-between mb-3"}>
                    <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Digital</a>
                    <span className={"fs-sm text-muted"}>12 hours ago</span>
                  </div>
                  <h3 className={"h5 mb-0"}>
                    <a href={"blog-single.html"}>A study on smartwatch design qualities and people’s preferences</a>
                  </h3>
                </div>
                <div className={"card-footer py-4"}>
                  <div className={"d-inline-flex align-items-center position-relative me-3"}>
                    <img src={"/assets/img/avatar/10.jpg"} className={"rounded-circle me-3"} width={48} alt={"Avatar"} />
                    <div>
                      <a href={"#"} className={"nav-link p-0 fw-bold text-decoration-none stretched-link"}>Jerome Bell</a>
                      <span className={"fs-sm text-muted"}>Marketing Specialist</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className={"col"}>

              {/* Article */}
              <article className={"card border-0 shadow-sm overflow-hidden mb-4"}>
                <div className={"row g-0"}>
                  <div className={"col-sm-5 position-relative bg-position-center bg-repeat-0 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/landing/digital-agency/blog/02.jpg)", "minHeight": "15rem" }}>
                    <a href={"blog-single.html"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                    <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                      <i className={"bx bx-bookmark"}></i>
                    </a>
                  </div>
                  <div className={"col-sm-7"}>
                    <div className={"card-body"}>
                      <div className={"d-flex align-items-center mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Design</a>
                        <span className={"fs-sm text-muted border-start ps-3 ms-3"}>1 day ago</span>
                      </div>
                      <h3 className={"h5"}>
                        <a href={"blog-single.html"}>Brand analysis: second step to the brand identity</a>
                      </h3>
                      <hr className={"my-4"} />
                      <div className={"d-flex flex-sm-nowrap flex-wrap align-items-center justify-content-between"}>
                        <div className={"d-flex align-items-center position-relative me-3"}>
                          <img src={"/assets/img/avatar/08.jpg"} className={"rounded-circle me-3"} width={48} alt={"Avatar"} />
                          <div>
                            <a href={"#"} className={"nav-link p-0 fw-bold text-decoration-none stretched-link"}>Annette Black</a>
                            <span className={"fs-sm text-muted"}>Product Manager</span>
                          </div>
                        </div>
                        <div className={"d-flex align-items-center mt-sm-0 mt-4 text-muted"}>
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
                  </div>
                </div>
              </article>

              {/* Article */}
              <article className={"card border-0 shadow-sm overflow-hidden"}>
                <div className={"row g-0"}>
                  <div className={"col-sm-5 position-relative bg-position-center bg-repeat-0 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/landing/digital-agency/blog/03.jpg)", "minHeight": "15rem" }}>
                    <a href={"blog-single.html"} className={"position-absolute top-0 start-0 w-100 h-100"} aria-label={"Read more"}></a>
                    <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-5 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Read later"} aria-label={"Read later"}>
                      <i className={"bx bx-bookmark"}></i>
                    </a>
                  </div>
                  <div className={"col-sm-7"}>
                    <div className={"card-body"}>
                      <div className={"d-flex align-items-center mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none"}>Tips & Advice</a>
                        <span className={"fs-sm text-muted border-start ps-3 ms-3"}>May 24, 2023</span>
                      </div>
                      <h3 className={"h5"}>
                        <a href={"blog-single.html"}>How to check the website before releasing it?</a>
                      </h3>
                      <hr className={"my-4"} />
                      <div className={"d-flex flex-sm-nowrap flex-wrap align-items-center justify-content-between"}>
                        <div className={"d-flex align-items-center position-relative me-3"}>
                          <img src={"/assets/img/avatar/09.jpg"} className={"rounded-circle me-3"} width={48} alt={"Avatar"} />
                          <div>
                            <a href={"#"} className={"nav-link p-0 fw-bold text-decoration-none stretched-link"}>Marvin McKinney</a>
                            <span className={"fs-sm text-muted"}>Senior UI/UX Designer</span>
                          </div>
                        </div>
                        <div className={"d-flex align-items-center mt-sm-0 mt-4 text-muted"}>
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
                  </div>
                </div>
              </article>
            </div>
            <div className={"col-12 mt-4 pt-lg-4 pt-3 text-center"}>
              <a href={"blog-grid-no-sidebar.html"} className={"btn btn-lg btn-outline-primary w-sm-auto w-100"}>More blog posts</a>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className={"container pt-3 pb-4 pb-md-5"} style={{ "marginTop": "-156px", "marginBottom": "120px", "transform": "translateY(156px)" }}>
          <div className={"card border-0 bg-gradient-primary"}>
            <div className={"card-body p-md-5 p-4 bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/landing/digital-agency/contact-bg.png)" }}>
              <div className={"py-md-5 py-4 text-center"}>
                <h3 className={"h4 fw-normal text-light opacity-75"}>Want to work with us? Let's talk</h3>
                <a href={"mailto:email@example.com"} className={"display-6 text-light"}>email@example.com</a>
                <div className={"pt-md-5 pt-4 pb-md-2"}>
                  <a href={"contacts-v1.html"} className={"btn btn-lg btn-light"}>Contact us</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>


    {/* Footer */}
    <footer className={"footer pt-5 pb-4 pb-lg-5 mt-2 mt-md-0"}>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Our Works</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>About</a></li>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Behance</a></li>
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
