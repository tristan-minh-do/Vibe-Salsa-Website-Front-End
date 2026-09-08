import { useRef, type CSSProperties, type JSX } from 'react'
import { useThemeEffects } from '../hooks/useThemeEffects'

/** Converted from src/pages/portfolio-single-course.html. Original HTML was not modified. */
export default function PortfolioSingleCoursePage(): JSX.Element {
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
          <a href={"landing-online-courses.html"} className={"navbar-brand pe-3"}>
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
      <section className={"jarallax bg-dark pt-2 pt-lg-3 pb-lg-5"} data-jarallax={""} data-speed={"0.35"} data-bs-theme={"dark"}>
        <span className={"position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-70"}></span>
        <div className={"jarallax-img"} style={{ "backgroundImage": "url(/assets/img/portfolio/courses/single.jpg)" }}></div>
        <div className={"container position-relative zindex-5 pb-5"}>

          {/* Breadcrumb */}
          <nav className={"py-4"} aria-label={"breadcrumb"}>
            <ol className={"breadcrumb mb-0"}>
              <li className={"breadcrumb-item"}>
                <a href={"landing-online-courses.html"}><i className={"bx bx-home-alt fs-lg me-1"}></i>Home</a>
              </li>
              <li className={"breadcrumb-item"}>
                <a href={"portfolio-courses.html"}>Courses</a>
              </li>
              <li className={"breadcrumb-item active"} aria-current={"page"}>Fullstack Web Developer Course from Scratch</li>
            </ol>
          </nav>

          {/* Badges */}
          <div className={"d-flex pt-3 pb-4 py-sm-4 pt-lg-5"}>
            <span className={"badge bg-success fs-sm me-2"}>Best Seller</span>
            <a href={"#"} className={"badge bg-white text-nav fs-sm text-decoration-none"}>Web Development</a>
          </div>

          {/* Title */}
          <h1>Fullstack Web Developer Course from Scratch</h1>
          <p className={"fs-lg text-light opacity-70"}>Egestas feugiat lorem eu neque suspendisse ullamcorper scelerisque aliquam mauris.</p>

          {/* Stats */}
          <div className={"d-sm-flex py-3 py-md-4 py-xl-5"}>
            <div className={"d-flex border-sm-end pe-sm-3 me-sm-3 mb-2 mb-sm-0"}>
              <div className={"text-nowrap me-1"}>
                <i className={"bx bxs-star text-warning"}></i>
                <i className={"bx bxs-star text-warning"}></i>
                <i className={"bx bxs-star text-warning"}></i>
                <i className={"bx bxs-star text-warning"}></i>
                <i className={"bx bx-star text-muted opacity-75"}></i>
              </div>
              <span className={"text-light opacity-70"}>(1.2K reviews)</span>
            </div>
            <div className={"d-flex border-sm-end pe-sm-3 me-sm-3 mb-2 mb-sm-0"}>
              <i className={"bx bx-like fs-xl text-light opacity-70 me-1"}></i>
              <span className={"text-light opacity-70"}>4.2K likes</span>
            </div>
            <div className={"d-flex"}>
              <i className={"bx bx-time fs-xl text-light opacity-70 me-1"}></i>
              <span className={"text-light opacity-70"}>220 hours</span>
            </div>
          </div>

          {/* Author */}
          <div className={"d-flex align-items-center mt-xl-5 pt-2 pt-md-4 pt-lg-5"}>
            <img src={"/assets/img/avatar/17.jpg"} className={"rounded-circle"} width={60} alt={"Albert Flores"} />
            <div className={"ps-3"}>
              <div className={"text-light opacity-80 mb-1"}>Created by</div>
              <h6>Albert Flores</h6>
            </div>
          </div>
        </div>
      </section>


      {/* Course description */}
      <section className={"container pt-5 mt-2 mt-lg-4 mt-xl-5"}>
        <div className={"row"}>

          {/* Sidebar (Course summary) */}
          <aside className={"col-lg-4 col-md-5 offset-xl-1 order-md-2 mb-5"}>
            <div style={{ "marginTop": "-96px" }}></div>
            <div className={"position-sticky top-0 pt-5"}>
              <div className={"pt-5 mt-md-3"}>
                <div className={"card shadow-sm p-sm-3"}>
                  <div className={"card-body"}>
                    <h4 className={"mb-4"}>This course includes:</h4>
                    <ul className={"list-unstyled pb-3"}>
                      <li className={"d-flex align-items-center mb-2"}>
                        <i className={"bx bx-slideshow fs-xl text-muted me-2 pe-1"}></i>
                        220 hours on-demand video
                      </li>
                      <li className={"d-flex align-items-center mb-2"}>
                        <i className={"bx bx-file fs-xl text-muted me-2 pe-1"}></i>
                        18 articles
                      </li>
                      <li className={"d-flex align-items-center mb-2"}>
                        <i className={"bx bx-download fs-xl text-muted me-2 pe-1"}></i>
                        25 downloadable resources
                      </li>
                      <li className={"d-flex align-items-center mb-2"}>
                        <i className={"bx bx-infinite fs-xl text-muted me-2 pe-1"}></i>
                        Full lifetime access
                      </li>
                      <li className={"d-flex align-items-center mb-2"}>
                        <i className={"bx bx-trophy fs-xl text-muted me-2 pe-1"}></i>
                        Certificate of completion
                      </li>
                    </ul>
                    <div className={"h2 d-flex align-items-center mb-4"}>$28.99<del className={"text-muted fs-xl fw-normal ms-2"}>49.99</del></div>
                    <a href={"#"} className={"btn btn-primary btn-lg shadow-primary"}>Join the course</a>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className={"col-xl-7 col-lg-8 col-md-7 order-md-1 mb-5"}>
            <h2 className={"h1 pb-md-2 pb-lg-3"}>Course description</h2>
            <p className={"pb-4 mb-3"}>Suspendisse natoque sagittis, consequat turpis. Sed tristique tellus morbi magna. At vel senectus accumsan, arcu mattis id tempor. Tellus sagittis, euismod porttitor sed tortor est id. Feugiat velit velit, tortor ut. Ut libero cursus nibh lorem urna amet tristique leo. Viverra lorem arcu nam nunc at ipsum quam. A proin id sagittis dignissim mauris condimentum ornare. Tempus mauris sed dictum ultrices.</p>
            <h3 className={"mb-4"}>What you'll learn</h3>
            <ul className={"list-unstyled mb-5"}>
              <li className={"d-flex align-items-center mb-2"}>
                <i className={"bx bx-check-circle text-primary fs-xl me-2"}></i>
                Sed lectus donec amet eu turpis interdum.
              </li>
              <li className={"d-flex align-items-center mb-2"}>
                <i className={"bx bx-check-circle text-primary fs-xl me-2"}></i>
                Nulla at consectetur vitae dignissim porttitor.
              </li>
              <li className={"d-flex align-items-center mb-2"}>
                <i className={"bx bx-check-circle text-primary fs-xl me-2"}></i>
                Phasellus id vitae dui aliquet mi.
              </li>
              <li className={"d-flex align-items-center mb-2"}>
                <i className={"bx bx-check-circle text-primary fs-xl me-2"}></i>
                Integer cursus vitae, odio feugiat iaculis aliquet diam, et purus.
              </li>
              <li className={"d-flex align-items-center mb-2"}>
                <i className={"bx bx-check-circle text-primary fs-xl me-2"}></i>
                In aenean dolor diam tortor orci eu.
              </li>
            </ul>

            <h2 className={"h1 pt-md-2 pt-lg-4 pt-xl-5 pb-md-3 pb-lg-4 mb-md-4"}>Program details</h2>
            <div className={"steps steps-sm"}>
              <div className={"step"}>
                <div className={"step-number"}>
                  <div className={"step-number-inner"}>1</div>
                </div>
                <div className={"step-body"}>
                  <h4 className={"mb-2"}>Introduction. Getting started</h4>
                  <p className={"mb-0"}>Nulla faucibus mauris pellentesque blandit faucibus non. Sit ut et at suspendisse gravida hendrerit tempus placerat.</p>
                </div>
              </div>
              <div className={"step"}>
                <div className={"step-number"}>
                  <div className={"step-number-inner"}>2</div>
                </div>
                <div className={"step-body"}>
                  <h4 className={"mb-2"}>The ultimate HTML developer: advanced HTML</h4>
                  <p className={"mb-0"}>Lobortis diam elit id nibh ultrices sed penatibus donec. Nibh iaculis eu sit cras ultricies. Nam eu eget etiam egestas donec scelerisque ut ac enim. Vitae ac nisl, enim nec accumsan vitae est.</p>
                </div>
              </div>
              <div className={"step"}>
                <div className={"step-number"}>
                  <div className={"step-number-inner"}>3</div>
                </div>
                <div className={"step-body"}>
                  <h4 className={"mb-2"}>CSS & CSS3: basic</h4>
                  <p className={"mb-0"}>Duis euismod enim, facilisis risus tellus pharetra lectus diam neque. Nec ultrices mi faucibus est. Magna ullamcorper potenti elementum ultricies auctor.</p>
                </div>
              </div>
              <div className={"step"}>
                <div className={"step-number"}>
                  <div className={"step-number-inner"}>4</div>
                </div>
                <div className={"step-body"}>
                  <h4 className={"mb-2"}>JavaScript basics for beginners</h4>
                  <p className={"mb-0"}>Morbi porttitor risus imperdiet a, nisl mattis. Amet, faucibus eget in platea vitae, velit, erat eget velit. At lacus ut proin erat.</p>
                </div>
              </div>
              <div className={"step"}>
                <div className={"step-number"}>
                  <div className={"step-number-inner"}>5</div>
                </div>
                <div className={"step-body"}>
                  <h4 className={"mb-2"}>Understanding APIs</h4>
                  <p className={"mb-0"}>Risus morbi euismod in congue scelerisque fusce pellentesque diam consequat. Nisi mauris nibh sed est morbi amet arcu urna. Malesuada feugiat quisque consectetur elementum diam vitae. Dictumst facilisis odio eu quis maecenas risus odio fames bibendum ullamcorper.</p>
                </div>
              </div>
              <div className={"step"}>
                <div className={"step-number"}>
                  <div className={"step-number-inner"}>6</div>
                </div>
                <div className={"step-body"}>
                  <h4 className={"mb-2"}>Python from beginner to advanced</h4>
                  <p className={"mb-0"}>Quis risus quisque diam diam. Volutpat neque eget eu faucibus sed urna fermentum risus. Est, mauris morbi nibh massa.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Course author */}
      <section className={"container py-lg-4 py-xl-5 mt-3 mb-5"}>
        <div className={"row g-0 bg-dark bg-repeat-0 bg-position-center border rounded-3 overflow-hidden"} style={{ "backgroundImage": "url(/assets/img/portfolio/courses/author-pattern.svg)" }}>
          <div className={"col-md-5 bg-repeat-0 bg-position-top-center bg-size-cover"} style={{ "backgroundImage": "url(/assets/img/portfolio/courses/author.jpg)", "minHeight": "350px" }}></div>
          <div className={"col-md-7 py-xl-5 px-4"}>
            <div className={"py-5 mx-auto"} style={{ "maxWidth": "530px" }}>
              <div className={"fs-xl text-light opacity-50 mb-2"}>Learn from the best</div>
              <h2 className={"h1 text-light mb-4"}>Albert Flores</h2>
              <p className={"text-light opacity-70 pb-4"}>Dolor ipsum amet cursus quisque porta adipiscing. Lorem convallis malesuada sed maecenas. Ac dui at vitae mauris cursus in nullam porta sem. Quis pellentesque elementum ac bibendum. Nunc aliquam in tortor facilisis. Vulputate eget risus, metus phasellus. Pellentesque faucibus amet, eleifend diam quam condimentum convallis ultricies placerat. Duis habitasse placerat amet, odio pellentesque rhoncus, feugiat at. Eget pellentesque tristique felis magna fringilla.</p>
              <div className={"d-flex flex-column flex-sm-row"}>
                <a href={"#"} className={"btn btn-danger me-sm-4 mb-3 mb-sm-0"}>
                  <i className={"bx bxl-youtube fs-xl me-2"}></i>
                  240k subscribers
                </a>
                <a href={"#"} className={"btn btn-info"}>
                  <i className={"bx bxl-facebook-square fs-xl me-2"}></i>
                  180k followers
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Testimonials */}
      <section className={"pt-2 pb-lg-4 pb-xl-5 mb-5"}>
        <h2 className={"h1 text-center pb-3 pb-md-4 pb-xl-5"}>Why students love this course</h2>
        <div className={"px-2 px-sm-0"}>
          <div className={"swiper"} data-swiper-options={"{\n            \"slidesPerView\": 1,\n            \"centeredSlides\": true,\n            \"spaceBetween\": 8,\n            \"loop\": true,\n            \"pagination\": {\n              \"el\": \".swiper-pagination\",\n              \"clickable\": true\n            },\n            \"breakpoints\": {\n              \"500\": {\n                \"slidesPerView\": 2,\n                \"spaceBetween\": 24\n              },\n              \"1000\": {\n                \"slidesPerView\": 4,\n                \"spaceBetween\": 24\n              },\n              \"1500\": {\n                \"slidesPerView\": 6,\n                \"spaceBetween\": 24\n              }\n            }\n          }"}>
            <div className={"swiper-wrapper"}>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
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
                      <span className={"fs-xs text-muted"}>Designer</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                  <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                    <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body pb-3 mb-0"}>
                      <p className={"mb-0"}>Phasellus luctus nisi id orci condimentum, at cursus nisl vestibulum. Orci varius natoque penatibus et magnis dis parturient montes.</p>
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
                      <span className={"fs-xs text-muted"}>QA Engineer</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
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
                    <img src={"/assets/img/avatar/04.jpg"} width={48} className={"rounded-circle"} alt={"Annette Black"} />
                    <div className={"ps-3"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Annette Black</h6>
                      <span className={"fs-xs text-muted"}>Project Manager</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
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
                      <span className={"fs-xs text-muted"}>Developer</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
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
                      <span className={"fs-xs text-muted"}>PR Director</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                  <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                    <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body pb-3 mb-0"}>
                      <p className={"mb-0"}>Nulla volutpat consectetur congue egestas egestas uni suspendisse blandit parturient.</p>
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
                    <img src={"/assets/img/avatar/06.jpg"} width={48} className={"rounded-circle"} alt={"Jenny Wilson"} />
                    <div className={"ps-3"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Jenny Wilson</h6>
                      <span className={"fs-xs text-muted"}>Marketing</span>
                    </div>
                  </figcaption>
                </figure>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pt-4"}>
                <figure className={"d-flex flex-column h-100 px-2 px-sm-0 mb-0"}>
                  <div className={"card h-100 position-relative border-0 shadow-sm pt-4"}>
                    <span className={"btn btn-icon btn-primary shadow-primary pe-none position-absolute top-0 start-0 translate-middle-y ms-4"}>
                      <i className={"bx bxs-quote-left"}></i>
                    </span>
                    <blockquote className={"card-body pb-3 mb-0"}>
                      <p className={"mb-0"}>Vivamus iaculis facilisis pretium. Pellentesque vitae mi odio. Donec imperdiet pellentesque ipsum quis pharetra. Nullam dolor sem.</p>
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
                    <img src={"/assets/img/avatar/07.jpg"} width={48} className={"rounded-circle"} alt={"Cameron Williamson"} />
                    <div className={"ps-3"}>
                      <h6 className={"fs-sm fw-semibold mb-0"}>Cameron Williamson</h6>
                      <span className={"fs-xs text-muted"}>Illustrator</span>
                    </div>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Pagination (bullets) */}
            <div className={"swiper-pagination position-relative pt-1 pt-sm-3 mt-5"}></div>
          </div>
        </div>
      </section>


      {/* FAQ */}
      <section className={"container pb-5 mb-md-3 mb-lg-4 mb-xl-5"}>
        <div className={"row pb-3"}>
          <div className={"col-md-5 mb-4 mb-md-0"}>
            <div className={"card bg-dark h-100 p-lg-5"}>
              <div className={"card-body p-lg-2"}>
                <h2 className={"h1 text-light"}>Still Have Any Questions?</h2>
                <p className={"fs-xl text-light opacity-70 mb-0"}>Check out the FAQs.</p>
              </div>
              <div className={"card-footer border-0 w-100 pt-0 p-4 p-lg-2"}>
                <div className={"h2 d-flex align-items-center text-light mb-4"}>$28.99<del className={"fs-xl fw-normal opacity-70 ms-2"}>49.99</del></div>
                <a href={"#"} className={"btn btn-primary btn-lg shadow-primary"}>Join the course</a>
              </div>
            </div>
          </div>
          <div className={"col-md-7"}>
            <div className={"accordion"} id={"faq"}>

              {/* Item */}
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h3 className={"accordion-header"}>
                  <button className={"accordion-button shadow-none rounded-3"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-1"} aria-expanded={"true"} aria-controls={"q-1"}>YouTube is full of free tutorials, videos and courses. Why should I take courses here?</button>
                </h3>
                <div className={"accordion-collapse collapse show"} id={"q-1"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque.</p>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h3 className={"accordion-header"}>
                  <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-2"} aria-expanded={"false"} aria-controls={"q-2"}>What if I don't have any professional background?</button>
                </h3>
                <div className={"accordion-collapse collapse"} id={"q-2"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque.</p>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h3 className={"accordion-header"}>
                  <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-3"} aria-expanded={"false"} aria-controls={"q-3"}>How is this different from other courses on the market?</button>
                </h3>
                <div className={"accordion-collapse collapse"} id={"q-3"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque.</p>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"accordion-item border-0 rounded-3 shadow-sm mb-3"}>
                <h3 className={"accordion-header"}>
                  <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-4"} aria-expanded={"false"} aria-controls={"q-4"}>How much time does it take to do my homework per week? What if I don't like it?</button>
                </h3>
                <div className={"accordion-collapse collapse"} id={"q-4"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque.</p>
                  </div>
                </div>
              </div>

              {/* Item */}
              <div className={"accordion-item border-0 rounded-3 shadow-sm"}>
                <h3 className={"accordion-header"}>
                  <button className={"accordion-button shadow-none rounded-3 collapsed"} type={"button"} data-bs-toggle={"collapse"} data-bs-target={"#q-5"} aria-expanded={"false"} aria-controls={"q-5"}>Is there any kind of certificate of completion?</button>
                </h3>
                <div className={"accordion-collapse collapse"} id={"q-5"} data-bs-parent={"#faq"}>
                  <div className={"accordion-body fs-sm pt-0"}>
                    <p>Nunc duis id aenean gravida tincidunt eu, tempor ullamcorper. Viverra aliquam arcu, viverra et, cursus. Aliquet pretium cursus adipiscing gravida et consequat lobortis arcu velit. Nibh pharetra fermentum duis accumsan lectus non. Massa cursus molestie lorem scelerisque pellentesque.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Related courses (Carousel on narrow screens) */}
      <section className={"bg-secondary pt-5 pb-4 pb-lg-5"}>
        <div className={"container py-2 pt-lg-4 pb-lg-0"}>
          <h2 className={"h1 text-center pb-4"}>More courses like this</h2>
          <div className={"swiper mx-n2"} data-swiper-options={"{\n            \"slidesPerView\": 1,\n            \"spaceBetween\": 8,\n            \"pagination\": {\n              \"el\": \".swiper-pagination\",\n              \"clickable\": true\n            },\n            \"breakpoints\": {\n              \"560\": {\n                \"slidesPerView\": 2\n              },\n              \"1000\": {\n                \"slidesPerView\": 3\n              }\n            }\n          }"}>
            <div className={"swiper-wrapper"}>

              {/* Item */}
              <div className={"swiper-slide h-auto pb-3"}>
                <article className={"card h-100 border-0 shadow-sm mx-2"}>
                  <div className={"position-relative"}>
                    <a href={"#"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                    <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                      <i className={"bx bx-bookmark"}></i>
                    </a>
                    <img src={"/assets/img/portfolio/courses/02.jpg"} className={"card-img-top"} alt={"Image"} />
                  </div>
                  <div className={"card-body pb-3"}>
                    <h3 className={"h5 mb-2"}>
                      <a href={"#"}>HTML, CSS, JavaScript Web Developer</a>
                    </h3>
                    <p className={"fs-sm mb-2"}>By Jenny Wilson & Marvin McKinney</p>
                    <p className={"fs-lg fw-semibold text-primary mb-0"}>$15.99</p>
                  </div>
                  <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                    <div className={"d-flex align-items-center me-4"}>
                      <i className={"bx bx-time fs-xl me-1"}></i>
                      160 hours
                    </div>
                    <div className={"d-flex align-items-center"}>
                      <i className={"bx bx-like fs-xl me-1"}></i>
                      92% (3.1K)
                    </div>
                  </div>
                </article>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pb-3"}>
                <article className={"card h-100 border-0 shadow-sm mx-2"}>
                  <div className={"position-relative"}>
                    <a href={"#"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                    <span className={"badge bg-danger position-absolute top-0 start-0 zindex-2 mt-3 ms-3"}>Sale!</span>
                    <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                      <i className={"bx bx-bookmark"}></i>
                    </a>
                    <img src={"/assets/img/portfolio/courses/03.jpg"} className={"card-img-top"} alt={"Image"} />
                  </div>
                  <div className={"card-body pb-3"}>
                    <h3 className={"h5 mb-2"}>
                      <a href={"#"}>HTML, CSS, JavaScript Web Developer</a>
                    </h3>
                    <p className={"fs-sm mb-2"}>By Robert Fox</p>
                    <p className={"text-muted mb-0"}><span className={"fs-lg fw-semibold text-danger me-2"}>$9.99</span><del>$44.99</del></p>
                  </div>
                  <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                    <div className={"d-flex align-items-center me-4"}>
                      <i className={"bx bx-time fs-xl me-1"}></i>
                      210 hours
                    </div>
                    <div className={"d-flex align-items-center"}>
                      <i className={"bx bx-like fs-xl me-1"}></i>
                      98% (2.7K)
                    </div>
                  </div>
                </article>
              </div>

              {/* Item */}
              <div className={"swiper-slide h-auto pb-3"}>
                <article className={"card h-100 border-0 shadow-sm mx-2"}>
                  <div className={"position-relative"}>
                    <a href={"#"} className={"d-block position-absolute w-100 h-100 top-0 start-0"} aria-label={"Course link"}></a>
                    <a href={"#"} className={"btn btn-icon btn-light bg-white border-white btn-sm rounded-circle position-absolute top-0 end-0 zindex-2 me-3 mt-3"} data-bs-toggle={"tooltip"} data-bs-placement={"left"} title={"Save to Favorites"} aria-label={"Save to Favorites"}>
                      <i className={"bx bx-bookmark"}></i>
                    </a>
                    <img src={"/assets/img/portfolio/courses/09.jpg"} className={"card-img-top"} alt={"Image"} />
                  </div>
                  <div className={"card-body pb-3"}>
                    <h3 className={"h5 mb-2"}>
                      <a href={"#"}>Learn JMETER from Scratch on Live Apps-Performance Testing</a>
                    </h3>
                    <p className={"fs-sm mb-2"}>By Jenny Wilson</p>
                    <p className={"fs-lg fw-semibold text-primary mb-0"}>$14.50</p>
                  </div>
                  <div className={"card-footer d-flex align-items-center fs-sm text-muted py-4"}>
                    <div className={"d-flex align-items-center me-4"}>
                      <i className={"bx bx-time fs-xl me-1"}></i>
                      120 hours
                    </div>
                    <div className={"d-flex align-items-center"}>
                      <i className={"bx bx-like fs-xl me-1"}></i>
                      92% (3.8K)
                    </div>
                  </div>
                </article>
              </div>
            </div>

            {/* Pagination (bullets) */}
            <div className={"swiper-pagination position-relative pt-2 pt-sm-3 mt-4"}></div>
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
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>About</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Courses</a></li>
                    <li className={"nav-item"}><a href={"#"} className={"nav-link d-inline-block px-0 pt-1 pb-2"}>Careers</a></li>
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
