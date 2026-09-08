import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/landing-software-dev-agency-v1.html. Original HTML was not modified. */
export default function LandingSoftwareDevAgencyV1Page(): JSX.Element {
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


      {/* Hero slider + BG parallax */}
      <section className={"jarallax bg-dark py-xxl-5"} data-jarallax={""} data-speed={"0.4"} data-bs-theme={"dark"}>
        <span className={"position-absolute top-0 start-0 w-100 h-100 bg-gradient-dark-translucent"}></span>
        <div className={"jarallax-img"} style={{ "backgroundImage": "url(/assets/img/landing/software-agency-1/hero-bg.jpg)" }}></div>
        <div className={"position-relative text-center zindex-5 overflow-hidden pt-4 py-md-5"}>

          {/* Slider controls (Prev / next) */}
          <button type={"button"} id={"hero-prev"} className={"btn btn-prev btn-icon btn-xl bg-transparent shadow-none position-absolute top-50 start-0 translate-middle-y d-none d-md-inline-flex ms-n3 ms-lg-2"} aria-label={"Previous"}>
            <i className={"bx bx-chevron-left fs-1"}></i>
          </button>
          <button type={"button"} id={"hero-next"} className={"btn btn-next btn-icon btn-xl bg-transparent shadow-none position-absolute top-50 end-0 translate-middle-y d-none d-md-inline-flex me-n3 me-lg-2"} aria-label={"Next"}>
            <i className={"bx bx-chevron-right fs-1"}></i>
          </button>

          {/* Slider */}
          <div className={"container text-center py-xl-5"}>
            <div className={"row justify-content-center pt-lg-5"}>
              <div className={"col-xl-8 col-lg-9 col-md-10 col-11"}>
                <div className={"swiper pt-5 pb-4 py-md-5"} data-swiper-options={"{\n                  \"effect\": \"fade\",\n                  \"speed\": 500,\n                  \"autoplay\": {\n                    \"delay\": 5500,\n                    \"disableOnInteraction\": false\n                  },\n                  \"pagination\": {\n                    \"el\": \".swiper-pagination\",\n                    \"clickable\": true\n                  },\n                  \"navigation\": {\n                    \"prevEl\": \"#hero-prev\",\n                    \"nextEl\": \"#hero-next\"\n                  }\n                }"}>
                  <div className={"swiper-wrapper"}>

                    {/* Item */}
                    <div className={"swiper-slide"}>
                      <h2 className={"display-2 from-start mb-lg-4"}>The Best IT Solutions for Your Business</h2>
                      <div className={"from-end"}>
                        <p className={"fs-xl text-light opacity-70 pb-2 mb-lg-5"}>We provide the wide range of high quality IT services and best practices solutions to our customers making their business better.</p>
                      </div>
                      <div className={"scale-up delay-1"}>
                        <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>Start your project</a>
                      </div>

                    </div>

                    {/* Item */}
                    <div className={"swiper-slide"}>
                      <h2 className={"display-2 from-start mb-lg-4"}>Award-Winning Software Development</h2>
                      <div className={"from-end"}>
                        <p className={"fs-xl text-light opacity-70 pb-2 mb-lg-5"}>We build complex web, desktop and mobile applications. With us you get quality software and perfect service every time.</p>
                      </div>
                      <div className={"scale-up delay-1"}>
                        <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>View case studies</a>
                      </div>
                    </div>

                    {/* Item */}
                    <div className={"swiper-slide"}>
                      <h2 className={"display-2 from-start mb-lg-4"}>24/7 Tech & Business Support</h2>
                      <div className={"from-end"}>
                        <p className={"fs-xl text-light opacity-70 pb-2 mb-lg-5"}>We ensure lifetime support of all applications we've built. Our support department is a team of professionals who will assist you 24/7.</p>
                      </div>
                      <div className={"scale-up delay-1"}>
                        <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>Work with us</a>
                      </div>
                    </div>
                  </div>

                  {/* Pagination (bullets) */}
                  <div className={"swiper-pagination position-relative d-md-none pt-2 mt-5"}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"container d-flex flex-column flex-sm-row align-items-center justify-content-between position-relative zindex-5 pb-5"}>
          <div className={"d-flex mb-4 mb-sm-0"}>
            <a href={"#"} className={"btn btn-icon btn-secondary btn-linkedin rounded-circle me-2"} aria-label={"LinkedIn"}>
              <i className={"bx bxl-linkedin"}></i>
            </a>
            <a href={"#"} className={"btn btn-icon btn-secondary btn-facebook rounded-circle me-2"} aria-label={"Facebook"}>
              <i className={"bx bxl-facebook"}></i>
            </a>
            <a href={"#"} className={"btn btn-icon btn-secondary btn-twitter rounded-circle me-2"} aria-label={"Twitter"}>
              <i className={"bx bxl-twitter"}></i>
            </a>
            <a href={"#"} className={"btn btn-icon btn-secondary btn-youtube rounded-circle me-2"} aria-label={"YouTube"}>
              <i className={"bx bxl-youtube"}></i>
            </a>
          </div>
          <a href={"#"} className={"nav-link px-0"}>
            Our case studies
            <i className={"bx bx-right-arrow-circle fs-4 ms-2"}></i>
          </a>
        </div>
      </section>


      {/* About */}
      <section className={"container pt-5 mt-2 mt-md-4 mt-lg-5"}>
        <div className={"row pt-xl-3"}>
          <div className={"col-md-5 text-center text-md-start pb-5"}>
            <h1 className={"mb-4"}>Award-Winning Software Company</h1>
            <p className={"fs-lg pb-lg-3 mb-4"}>We create diverse, complex, web and mobile solutions for any business need. With us you get quality software and perfect service every time.</p>
            <a href={"about-v2.html"} className={"btn btn-primary shadow-primary btn-lg"}>More About Us</a>
            <div className={"mt-3 mt-sm-0 pt-4 pt-sm-5 mt-xl-4"}>
              <h2 className={"h6 mb-4"}>Some of our awards:</h2>
              <img src={"/assets/img/landing/software-agency-1/awards.svg"} alt={"Awards"} />
            </div>
          </div>
          <div className={"col-xl-6 col-md-7 offset-xl-1 pb-4 pb-sm-3 pb-lg-0 mb-4 mb-sm-5 mb-lg-0"}>
            <img src={"/assets/img/landing/software-agency-1/about-img.jpg"} className={"rounded-3 shadow-sm"} alt={"Image"} />
          </div>
        </div>
      </section>


      {/* Services */}
      <section className={"bg-secondary pb-md-2 pb-lg-5"}>
        <div className={"d-none d-lg-block"} style={{ "marginTop": "-60px", "paddingTop": "60px" }}></div>
        <div className={"container pb-4 pt-5"}>
          <h2 className={"h1 text-center text-md-start mb-lg-4 pt-1 pt-md-4"}>Our Services</h2>
          <div className={"row align-items-center pb-5 mb-lg-2"}>
            <div className={"col-md-8 text-center text-md-start"}>
              <p className={"fs-lg text-muted mb-md-0"}>We are focused on helping brands grow through digital transformation services. We bring real solutions to each client’s problems through a deep understanding of their market, solution, and vision.</p>
            </div>
            <div className={"col-md-4 d-flex justify-content-center justify-content-md-end"}>
              <a href={"services-v1.html"} className={"btn btn-outline-primary btn-lg"}>See all services</a>
            </div>
          </div>
          <div className={"row row-cols-1 row-cols-md-2"}>

            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 me-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/cms.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Custom Software Development
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Nisi, dis sed cursus eget pellentesque mattis. Odio eu proin aliquam a. Semper bibendum tellus non tellus, facilisi dignissim in quam massa. Aliquam, feugiat ut cum tellus, sit. Quis consectetur gravida ac ac lectus cursus egestas.</p>
                </div>
              </a>
            </div>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/rocket.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Software Integration
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Id eget blandit sapien cras massa lectus lorem placerat. Quam dolor commodo fermentum bibendum dictumst. Risus pretium eget at viverra eget. Sit neque adipiscing malesuada blandit justo, quam.</p>
                </div>
              </a>
            </div>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/mobile-app.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Mobile App Development
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Nunc, justo, diam orci, dictum purus convallis risus. Suscipit hendrerit at egestas id id blandit interdum est. Integer fames placerat turpis pretium quis hac leo lacus. Orci, dictum nunc mus quis semper eu bibendum enim, morbi.</p>
                </div>
              </a>
            </div>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/analytics.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Business Analytics
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Gravida eget euismod tempus diam dignissim quam. Dignissim magnis blandit faucibus convallis augue nisl, etiam. Feugiat ut molestie non arcu senectus sed. Diam pellentesque sit mattis nec amet varius nunc a sed.</p>
                </div>
              </a>
            </div>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/web-search.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Software Testing
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Quis rhoncus quam venenatis facilisi. Risus dis libero nisl condimentum quis. Tincidunt ultricies vulputate ornare nunc rhoncus in. Ultrices dolor eu natoque volutpat praesent curabitur ultricies.</p>
                </div>
              </a>
            </div>
  
            {/* Item */}
            <div className={"col py-4 my-2 my-sm-3"}>
              <a href={"services-single-v1.html"} className={"card card-hover h-100 border-0 shadow-sm text-decoration-none pt-5 px-sm-3 px-md-0 px-lg-3 pb-sm-3 pb-md-0 pb-lg-3 ms-xl-2"}>
                <div className={"card-body pt-3"}>
                  <div className={"d-inline-block bg-primary shadow-primary rounded-3 position-absolute top-0 translate-middle-y p-3"}>
                    <img src={"/assets/img/services/icons/timer.svg"} className={"d-block m-1"} width={40} alt={"Icon"} />
                  </div>
                  <h2 className={"h4 d-inline-flex align-items-center"}>
                    Project Management
                    <i className={"bx bx-right-arrow-circle text-primary fs-3 ms-2"}></i>
                  </h2>
                  <p className={"fs-sm text-body mb-0"}>Massa dis morbi sagittis, tellus sit gravida. Id ut non ut in faucibus eu, ac. Tempus feugiat enim id pellentesque a sagittis vitae, convallis. Nunc, arcu enim orci ullamcorper aenean. Scelerisque eget a nibh bibendum commodo.</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* Case studies */}
      <section className={"bg-secondary pt-1"}>
        <div className={"container"}>
          <h2 className={"h1 text-center text-md-start mb-lg-4"}>Case Studies</h2>
          <div className={"row align-items-center pb-5"}>
            <div className={"col-md-8 col-lg-7 col-xl-6 text-center text-md-start"}>
              <p className={"fs-lg text-muted mb-md-0"}>We bring real solutions to each client’s problems through a deep understanding of their market, solution, and vision.</p>
            </div>
            <div className={"col-md-4 col-lg-5 col-xl-6 d-flex justify-content-center justify-content-md-end"}>
              <a href={"#"} className={"btn btn-outline-primary btn-lg"}>See all case studies</a>
            </div>
          </div>
        </div>

        <div className={"position-relative py-lg-4 py-xl-5"}>

          {/* Swiper tabs */}
          <div className={"swiper-tabs position-absolute top-0 start-0 w-100 h-100"}>
            <div id={"image-1"} className={"jarallax position-absolute top-0 start-0 w-100 h-100 swiper-tab active"} data-jarallax={""} data-speed={"0.4"}>
              <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-35"}></span>
              <div className={"jarallax-img"} style={{ "backgroundImage": "url(/assets/img/landing/software-agency-1/case-study01.jpg)" }}></div>
            </div>
            <div id={"image-2"} className={"jarallax position-absolute top-0 start-0 w-100 h-100 swiper-tab"} data-jarallax={""} data-speed={"0.4"}>
              <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-35"}></span>
              <div className={"jarallax-img"} style={{ "backgroundImage": "url(/assets/img/landing/software-agency-1/case-study02.jpg)" }}></div>
            </div>
          </div>

          {/* Swiper slider */}
          <div className={"container position-relative zindex-5 py-5"}>
            <div className={"row py-2 py-md-3"}>
              <div className={"col-xl-5 col-lg-7 col-md-9"}>

                {/* Slider controls (Prev / next) */}
                <div className={"d-flex justify-content-center justify-content-md-start pb-3 mb-3"}>
                  <button type={"button"} id={"case-study-prev"} className={"btn btn-prev btn-icon btn-sm bg-white me-2"} aria-label={"Previous"}>
                    <i className={"bx bx-chevron-left"}></i>
                  </button>
                  <button type={"button"} id={"case-study-next"} className={"btn btn-next btn-icon btn-sm bg-white ms-2"} aria-label={"Next"}>
                    <i className={"bx bx-chevron-right"}></i>
                  </button>
                </div>

                {/* Card */}
                <div className={"card bg-white shadow-sm p-3"}>
                  <div className={"card-body"}>
                    <div className={"swiper"} data-swiper-options={"{\n                      \"spaceBetween\": 30,\n                      \"loop\": true,\n                      \"tabs\": true,\n                      \"pagination\": {\n                        \"el\": \"#case-study-pagination\",\n                        \"clickable\": true\n                      },\n                      \"navigation\": {\n                        \"prevEl\": \"#case-study-prev\",\n                        \"nextEl\": \"#case-study-next\"\n                      }\n                    }"}>
                      <div className={"swiper-wrapper"}>

                        {/* Item */}
                        <div className={"swiper-slide"} data-swiper-tab={"#image-1"}>
                          <img src={"/assets/img/landing/software-agency-1/case-study-logo01.png"} className={"d-block mb-3"} width={72} alt={"Logo"} />
                          <h3 className={"mb-2"}>Cashless payment case study</h3>
                          <p className={"fs-sm text-muted border-bottom pb-3 mb-3"}>Payment Service Provider Company</p>
                          <p className={"pb-2 pb-lg-3 mb-3"}>Aenean dolor elit tempus tellus imperdiet. Elementum, ac convallis morbi sit est feugiat ultrices. Cras tortor maecenas pulvinar nec ac justo. Massa sem eget semper...</p>
                          <a href={"#"} className={"btn btn-primary"}>View case study</a>
                        </div>

                        {/* Item */}
                        <div className={"swiper-slide"} data-swiper-tab={"#image-2"}>
                          <img src={"/assets/img/landing/software-agency-1/case-study-logo02.png"} className={"d-block mb-3"} width={72} alt={"Logo"} />
                          <h3 className={"mb-2"}>Smart tech case study</h3>
                          <p className={"fs-sm text-muted border-bottom pb-3 mb-3"}>Data Analytics Company</p>
                          <p className={"pb-2 pb-lg-3 mb-3"}>Adipiscing quis a at ligula. Gravida gravida diam rhoncus cursus in. Turpis sagittis tempor gravida phasellus sapien. Faucibus donec consectetur sed id sit nisl.</p>
                          <a href={"#"} className={"btn btn-primary"}>View case study</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pagination (bullets) */}
                <div className={"pt-4 mt-3"} data-bs-theme={"dark"}>
                  <div id={"case-study-pagination"} className={"swiper-pagination position-relative bottom-0"}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Features */}
      <section className={"container py-5 my-2 my-md-4 my-lg-5"}>
        <h2 className={"h1 text-center pt-1 pt-xl-2 mb-4"}>Why Choose Us?</h2>
        <p className={"fs-lg text-muted text-center pb-4 mb-2 mb-lg-3"}>We personalize how we work to fit your project needs. Our approach helps augment innovation.</p>
        <div className={"row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 pb-xl-3"}>
          <div className={"col text-center border-end"}>
            <div className={"card d-table border-0 rounded-circle shadow-sm p-3 mx-auto mb-4"}>
              <img src={"/assets/img/landing/software-agency-1/features/01.svg"} width={32} alt={"Icon"} />
            </div>
            <h3 className={"h5 mb-2 mb-lg-0"}>Build a functional prototype in 24 hrs</h3>
          </div>
          <div className={"col text-center border-end"}>
            <div className={"card d-table border-0 rounded-circle shadow-sm p-3 mx-auto mb-4"}>
              <img src={"/assets/img/landing/software-agency-1/features/02.svg"} width={32} alt={"Icon"} />
            </div>
            <h3 className={"h5 mb-2 mb-lg-0"}>Create an MVP within two weeks</h3>
          </div>
          <div className={"col text-center border-end"}>
            <div className={"card d-table border-0 rounded-circle shadow-sm p-3 mx-auto mb-4"}>
              <img src={"/assets/img/landing/software-agency-1/features/03.svg"} width={32} alt={"Icon"} />
            </div>
            <h3 className={"h5 mb-2 mb-lg-0"}>Kickstart software development</h3>
          </div>
          <div className={"col text-center"}>
            <div className={"card d-table border-0 rounded-circle shadow-sm p-3 mx-auto mb-4"}>
              <img src={"/assets/img/landing/software-agency-1/features/04.svg"} width={32} alt={"Icon"} />
            </div>
            <h3 className={"h5 mb-2 mb-lg-0"}>Get 24/7 tech & business support</h3>
          </div>
        </div>
      </section>


      {/* Testimonials (Slider) */}
      <section className={"container pb-5 mb-md-2 mb-xl-4"}>
        <div className={"row pb-lg-2"}>
          <div className={"col-md-5 mb-4 mb-md-0"}>
            <div className={"card justify-content-center bg-dark h-100 p-4 p-lg-5"}>
              <div className={"p-2"}>
                <h3 className={"display-4 text-primary mb-1"}>200+</h3>
                <h2 className={"text-light pb-5 mb-2"}>Clients Already Served</h2>
                <a href={"#"} className={"d-inline-flex align-items-center rounded-3 text-decoration-none py-3 px-4"} style={{ "backgroundColor": "#3e4265" }}>
                  <div className={"pe-3"}>
                    <div className={"fs-xs text-light text-uppercase opaciy-70 mb-2"}>Reviewed on</div>
                    <img src={"/assets/img/about/clutch-logo.svg"} width={97} alt={"Clutch"} />
                  </div>
                  <div className={"ps-1"}>
                    <div className={"text-nowrap mb-2"}>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                      <i className={"bx bxs-star text-warning"}></i>
                    </div>
                    <div className={"text-light opacity-70"}>49 reviews</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className={"col-md-7"}>
            <div className={"card border-0 shadow-sm p-4 p-xxl-5"}>

              {/* Slider prev/next buttons + Quotation mark */}
              <div className={"d-flex justify-content-between pb-4 mb-2"}>
                <span className={"btn btn-icon btn-primary btn-lg shadow-primary pe-none"}>
                  <i className={"bx bxs-quote-left"}></i>
                </span>
                <div className={"d-flex"}>
                  <button type={"button"} id={"testimonial-prev"} className={"btn btn-prev btn-icon btn-sm me-2"} aria-label={"Previous"}>
                    <i className={"bx bx-chevron-left"}></i>
                  </button>
                  <button type={"button"} id={"testimonial-next"} className={"btn btn-next btn-icon btn-sm ms-2"} aria-label={"Next"}>
                    <i className={"bx bx-chevron-right"}></i>
                  </button>
                </div>
              </div>   
              
              {/* Slider */}
              <div className={"swiper mx-0 mb-md-n2 mb-xxl-n3"} data-swiper-options={"{\n                \"spaceBetween\": 24,\n                \"loop\": true,\n                \"pagination\": {\n                  \"el\": \".swiper-pagination\",\n                  \"clickable\": true\n                },\n                \"navigation\": {\n                  \"prevEl\": \"#testimonial-prev\",\n                  \"nextEl\": \"#testimonial-next\"\n                }\n              }"}>
                <div className={"swiper-wrapper"}>
        
                  {/* Item */}
                  <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-1"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Dolor, a eget elementum, integer nulla volutpat, nunc, sit. Quam iaculis varius mauris magna sem. Egestas sed sed suscipit dolor faucibus dui imperdiet at eget. Tincidunt imperdiet quis hendrerit aliquam feugiat neque cras sed. Dictum quam integer volutpat tellus, faucibus platea. Pulvinar turpis proin faucibus at mauris. Sagittis gravida vitae porta enim.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/05.jpg"} width={48} className={"rounded-circle"} alt={"Ralph Edwards"} />
                        <div className={"ps-3"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Ralph Edwards</h5>
                          <span className={"fs-sm text-muted"}>Head of Marketing at Lorem Company</span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>
        
                  {/* Item */}
                  <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-2"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Mi semper risus ultricies orci pulvinar in at enim orci. Quis facilisis nunc pellentesque in ullamcorper sit. Lorem blandit arcu sapien, senectus libero, amet dapibus cursus quam. Eget pellentesque eu purus volutpat adipiscing malesuada. Purus nisi, tortor vel lacus. Donec diam molestie ultrices vitae eget pulvinar fames. Velit lacus mi purus velit justo, amet.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/06.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                        <div className={"ps-3"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Annette Black</h5>
                          <span className={"fs-sm text-muted"}>Strategic Advisor at Ipsum Ltd.</span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>
        
                  {/* Item */}
                  <div className={"swiper-slide h-auto"} data-swiper-tab={"#author-3"}>
                    <figure className={"card h-100 position-relative border-0 bg-transparent"}>
                      <blockquote className={"card-body p-0 mb-0"}>
                        <p className={"fs-lg mb-0"}>Ac at sed sit senectus massa. Massa ante amet ultrices magna porta tempor. Aliquet diam in et magna ultricies mi at. Lectus enim, vel enim egestas nam pellentesque et leo. Elit mi faucibus laoreet aliquam pellentesque sed aliquet integer massa. Orci leo tortor ornare id mattis auctor aliquam volutpat aliquet. Odio lectus viverra eu blandit nunc malesuada vitae eleifend pulvinar.</p>
                      </blockquote>
                      <figcaption className={"card-footer border-0 d-flex align-items-center w-100 pb-2"}>
                        <img src={"/assets/img/avatar/01.jpg"} width={48} className={"rounded-circle"} alt={"Darrell Steward"} />
                        <div className={"ps-3"}>
                          <h5 className={"fw-semibold lh-base mb-0"}>Darrell Steward</h5>
                          <span className={"fs-sm text-muted"}>Project Manager at Company Ltd.</span>
                        </div>
                      </figcaption>
                    </figure>
                  </div>
                </div>
        
                {/* Pagination (bullets) */}
                <div className={"swiper-pagination position-relative pt-3 mt-4"}></div>
              </div>        
            </div>
          </div>
        </div>
      </section>


      {/* Brands (Carousel) */}
      <section className={"container pb-5 mb-lg-2 mb-xl-4"}>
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


      {/* News slider */}
      <section className={"bg-secondary border-bottom border-light py-5"}>
        <div className={"container py-md-3 py-lg-5"}>
          <h2 className={"h1 text-center pb-2"}>News & Insights</h2>
          <div className={"position-relative mx-md-2 px-md-5"}>

            {/* Slider controls (Prev / next) */}
            <button type={"button"} id={"news-prev"} className={"btn btn-prev btn-icon btn-sm position-absolute top-50 start-0 translate-middle-y mt-n4 d-none d-md-inline-flex"} aria-label={"Previous"}>
              <i className={"bx bx-chevron-left"}></i>
            </button>
            <button type={"button"} id={"news-next"} className={"btn btn-next btn-icon btn-sm position-absolute top-50 end-0 translate-middle-y mt-n4 d-none d-md-inline-flex"} aria-label={"Next"}>
              <i className={"bx bx-chevron-right"}></i>
            </button>

            {/* Swiper slider */}
            <div className={"swiper swiper-nav-onhover mx-n2"} data-swiper-options={"{\n              \"slidesPerView\": 1,\n              \"loop\": true,\n              \"spaceBetween\": 8,\n              \"pagination\": {\n                \"el\": \".swiper-pagination\",\n                \"clickable\": true\n              },\n              \"navigation\": {\n                \"prevEl\": \"#news-prev\",\n                \"nextEl\": \"#news-next\"\n              },\n              \"breakpoints\": {\n                \"0\": {\n                  \"slidesPerView\": 1\n                },\n                \"560\": {\n                  \"slidesPerView\": 2\n                },\n                \"992\": {\n                  \"slidesPerView\": 3\n                }\n              }\n            }"}>
              <div className={"swiper-wrapper"}>
    
                {/* Item */}
                <div className={"swiper-slide h-auto py-3"}>
                  <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                    <div className={"card-body pb-0"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Tech</a>
                        <span className={"fs-sm text-muted"}>1 day ago</span>
                      </div>
                      <h3 className={"h4"}>
                        <a href={"blog-single.html"} className={"stretched-link"}>How the Millennial Lifestyle Changes as Service Prices Rise</a>
                      </h3>
                      <p className={"mb-0"}>Sit facilisis dolor arcu, fermentum vestibulum arcu elementum imperdiet. Mauris duis eleifend faucibus amet sagittis.</p>
                    </div>
                    <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-like fs-lg me-1"}></i>
                        <span className={"fs-sm"}>2</span>
                      </div>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-comment fs-lg me-1"}></i>
                        <span className={"fs-sm"}>0</span>
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-share-alt fs-lg me-1"}></i>
                        <span className={"fs-sm"}>3</span>
                      </div>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto py-3"}>
                  <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                    <div className={"card-body pb-0"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Strategy</a>
                        <span className={"fs-sm text-muted"}>12 hours ago</span>
                      </div>
                      <h3 className={"h4"}>
                        <a href={"blog-single.html"} className={"stretched-link"}>Mobile App Generates Data for the Energy Management</a>
                      </h3>
                      <p className={"mb-0"}>Sociis sit risus id. Sit facilisis dolor arcu, fermentum vestibulum arcu ele. Pulvinar at maecenas maecenas pharetra, tincidunt sollicitudin in in. </p>
                    </div>
                    <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-like fs-lg me-1"}></i>
                        <span className={"fs-sm"}>8</span>
                      </div>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-comment fs-lg me-1"}></i>
                        <span className={"fs-sm"}>4</span>
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-share-alt fs-lg me-1"}></i>
                        <span className={"fs-sm"}>2</span>
                      </div>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto py-3"}>
                  <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                    <div className={"card-body pb-0"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Software</a>
                        <span className={"fs-sm text-muted"}>May 24, 2023</span>
                      </div>
                      <h3 className={"h4"}>
                        <a href={"blog-single.html"} className={"stretched-link"}>What the Software Stock Slump Means for the Market</a>
                      </h3>
                      <p className={"mb-0"}>Id mollis consectetur congue egestas egestas suspendisse blandit justo. Tellus augue commodo id quis tempus etiam pulvinar at maecenas.</p>
                    </div>
                    <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-like fs-lg me-1"}></i>
                        <span className={"fs-sm"}>6</span>
                      </div>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-comment fs-lg me-1"}></i>
                        <span className={"fs-sm"}>1</span>
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-share-alt fs-lg me-1"}></i>
                        <span className={"fs-sm"}>5</span>
                      </div>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto py-3"}>
                  <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                    <div className={"card-body pb-0"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Startups</a>
                        <span className={"fs-sm text-muted"}>Sep 3, 2023</span>
                      </div>
                      <h3 className={"h4"}>
                        <a href={"blog-single.html"} className={"stretched-link"}>5 Bad Landing Page Examples & How We Would Fix Them</a>
                      </h3>
                      <p className={"mb-0"}>Totam, soluta placeat hic adipisci reprehenderit iusto est nulla dolorum doloremque inventore suscipit consequuntur distinctio id.</p>
                    </div>
                    <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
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
                        <span className={"fs-sm"}>3</span>
                      </div>
                    </div>
                  </article>
                </div>
    
                {/* Item */}
                <div className={"swiper-slide h-auto py-3"}>
                  <article className={"card p-md-3 p-2 border-0 shadow-sm card-hover-primary h-100 mx-2"}>
                    <div className={"card-body pb-0"}>
                      <div className={"d-flex align-items-center justify-content-between mb-3"}>
                        <a href={"#"} className={"badge fs-sm text-nav bg-secondary text-decoration-none position-relative zindex-2"}>Technology</a>
                        <span className={"fs-sm text-muted"}>Aug 19, 2023</span>
                      </div>
                      <h3 className={"h4"}>
                        <a href={"blog-single.html"} className={"stretched-link"}>Why UX Design Matters and How it Affects Ranking</a>
                      </h3>
                      <p className={"mb-0"}>Quaerat quos assumenda numquam dolorem, repellendus est, itaque sint et odio perferendis laudantium laboriosam.</p>
                    </div>
                    <div className={"card-footer d-flex align-items-center py-4 text-muted border-top-0"}>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-like fs-lg me-1"}></i>
                        <span className={"fs-sm"}>5</span>
                      </div>
                      <div className={"d-flex align-items-center me-3"}>
                        <i className={"bx bx-comment fs-lg me-1"}></i>
                        <span className={"fs-sm"}>3</span>
                      </div>
                      <div className={"d-flex align-items-center"}>
                        <i className={"bx bx-share-alt fs-lg me-1"}></i>
                        <span className={"fs-sm"}>9</span>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
    
              {/* Pagination (bullets) */}
              <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className={"position-relative bg-dark py-5"}>
        <span className={"position-absolute top-0 start-0 w-100 h-100"} style={{ "backgroundColor": "rgba(255, 255, 255, .05)" }}></span>
        <div className={"container position-relative zindex-5 text-center my-xl-3 py-1 py-md-4 py-lg-5"}>
          <p className={"lead text-light opacity-70 mb-3"}>Ready to get started?</p>
          <h2 className={"h1 text-light pb-3 pb-lg-0 mb-lg-5"}>Launch Your Project with Us</h2>
          <a href={"#"} className={"btn btn-primary shadow-primary btn-lg"}>Work with us</a>
        </div>
      </section>
    </main>


    {/* Footer */}
    <footer className={"footer bg-dark pt-5 pb-4 pb-lg-5"} data-bs-theme={"dark"}>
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
